#!/usr/bin/env python3
"""Save the text of each proposal's public documents under sources/.

    python3 scripts/fetch-sources.py               # fetch whatever is missing
    python3 scripts/fetch-sources.py ca-ab1 ...    # only these proposals
    python3 scripts/fetch-sources.py --refresh     # fetch again, to pick up amended text

Reads the `text` and `official` links in data/proposals.ts, including those on revisions.
This repo is public, so where a document goes depends on who published it:

    sources/<slug>/         government documents, committed
    sources/local/<slug>/   company, campaign and advocacy documents, gitignored (copyrighted)

`reporting` links and magazine articles are never saved. Text that carries a restricted-draft
marking is not saved either: check it by hand. Needs PyMuPDF, and node_modules for TypeScript.
sources/INDEX.md lists every link and what happened to it.
"""
import argparse
import datetime
import hashlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import threading
import zipfile
from concurrent.futures import Future
from html.parser import HTMLParser
from urllib.parse import urlparse

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "sources")
AGENT = "ai-policy-landscape-source-archiver (+https://github.com/jbennygold/ai-policy-landscape)"
SITES_AT_ONCE = 12
LINK_ONLY = {"www.thenation.com"}
# Published by government or public domain despite the host name.
PUBLIC_HOSTS = {"legislation.nysenate.gov", "en.wikisource.org", "zh.wikisource.org"}
RESTRICTED = re.compile(
    r"not\s+for\s+(?:public\s+)?(?:distribution|circulation|release)|do\s+not\s+(?:distribute|circulate|share)"
    r"|embargoed|confidential\s+(?:draft|discussion|and\s+privileged)|privileged\s+and\s+confidential"
    r"|close\s+hold", re.I)

LOAD = r"""
const fs = require("node:fs"), ts = require("typescript"), m = { exports: {} };
const js = ts.transpileModule(fs.readFileSync("data/proposals.ts", "utf8"), { compilerOptions: { module: 1, target: 9 } }).outputText;
new Function("module", "exports", "require", js)(m, m.exports, () => ({}));
console.log(JSON.stringify(m.exports.proposals));
"""

SKIP = {"script", "style", "noscript", "nav", "header", "footer", "aside", "form", "svg", "button", "iframe", "select", "caml:authors"}
STRUCK = {"del", "strike", "s"}  # repealed or amended-out text
BLOCK = {"p", "div", "br", "li", "h1", "h2", "h3", "h4", "h5", "h6", "tr", "section", "article", "table", "ul", "ol", "blockquote", "pre"}
VOID = {"br", "img", "hr", "input", "meta", "link", "source", "wbr", "area", "col", "embed", "track", "base"}


class Text(HTMLParser):
    """Collects visible text, preferring <main>, <article> or a bill-text container."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.all, self.main = [], [], []

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag not in VOID:
            main = tag in ("main", "article") or a.get("role") == "main" or a.get("id") in ("bill_all", "mw-content-text")
            self.stack.append((tag, tag in SKIP, main, tag == "pre"))
        if tag in BLOCK or tag.startswith("caml:"):
            self._add("\n- " if tag == "li" else "\n")
        if tag in STRUCK:
            self._add("[struck: ")

    def handle_endtag(self, tag):
        if tag in STRUCK:
            self._add("]")
        if tag in BLOCK:
            self._add("\n")
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                del self.stack[i:]
                break

    def handle_data(self, data):
        if not any(s[3] for s in self.stack):
            data = re.sub(r"\s+", " ", data)
        self._add(data)

    def _add(self, s):
        if any(x[1] for x in self.stack):
            return
        self.all.append(s)
        if any(x[2] for x in self.stack):
            self.main.append(s)


def html_text(raw):
    p = Text()
    p.feed(raw.decode("utf-8", "replace"))
    main, everything = "".join(p.main), "".join(p.all)
    return main if len(main.strip()) > 500 else everything


def drop_line_numbers(lines):
    """Bills number every line, up to about 25 or 56; drop that run so sentences can be searched."""
    # Some drafts mix numbers on their own line with numbers in front of the text.
    mixed, hits, alone, want = r"\s*(\d{1,2})(?:\s*$|\s+(?=\S))", set(), 0, 1
    for i, x in enumerate(lines):
        m = re.match(mixed, x)
        if not m or int(m.group(1)) != want:
            continue
        after = re.match(mixed, lines[i + 1]) if i + 1 < len(lines) else None
        if after and int(after.group(1)) == want:
            continue  # the text above starts with this number ("7 days"); the marker is next
        hits.add(i)
        alone += x.strip() == m.group(1)
        want += 1
    if len(hits) >= 10 and alone >= 3:
        lines = [re.sub(mixed, "", x, count=1) if i in hits else x for i, x in enumerate(lines)]
        return [x for i, x in enumerate(lines) if x.strip() or i not in hits]
    for pattern in (r"\s*(\d{1,2})\s*$", r"\s{0,5}(\d{1,2})(?=\s{2,}\S)"):
        hits, want = set(), 1
        for i, x in enumerate(lines):
            m = re.match(pattern, x)
            if m and int(m.group(1)) == want:
                hits.add(i)
                want += 1
        if len(hits) >= 4:
            lines = [re.sub(pattern, "", x, count=1) if i in hits else x for i, x in enumerate(lines)]
            return [x for i, x in enumerate(lines) if x.strip() or i not in hits]
    return lines


def pdf_text(raw):
    import fitz
    pages = []
    with fitz.open(stream=raw, filetype="pdf") as doc:
        for i, page in enumerate(doc, 1):
            pages.append((i, "\n".join(drop_line_numbers(page.get_text().splitlines())).strip()))
    if sum(len(t) for _, t in pages) < 100 * len(pages):
        raise ValueError("scanned PDF with no readable text")
    blank = "[almost no readable text on this page: check the PDF]"
    return "\n\n".join(f"[page {i}]\n{t}" + ("" if len(t) >= 40 else f"\n{blank}") for i, t in pages)


def fetch(url):
    """Returns the document's bytes, and a line to print about it or None."""
    # These two bill sites block scripts, but publish the same text for download elsewhere.
    ca = re.search(r"leginfo\.legislature\.ca\.gov/.*bill_id=((\d{4})\w+)", url)
    if ca:
        return california_bill(ca.group(1), ca.group(2))
    ny = re.search(r"nysenate\.gov/legislation/bills/(\d{4})/(\w+)(?:/amendment/(\w))?$", url)
    if ny:
        url = f"https://legislation.nysenate.gov/pdf/bills/{ny.group(1)}/{ny.group(2)}{ny.group(3) or ''}"
    with tempfile.TemporaryDirectory() as tmp:
        body = os.path.join(tmp, "body")
        r = subprocess.run(["curl", "-sSL", "--proto", "=https", "--proto-redir", "=https", "--compressed", "--max-time", "90",
                            "--retry", "2", "-A", AGENT, "-o", body, "-w", "%{http_code}", "--", url], capture_output=True, text=True)
        if r.returncode:
            raise ValueError(f"download failed: {r.stderr.strip()[:120]}")
        if r.stdout != "200":
            raise ValueError(f"HTTP {r.stdout}")
        with open(body, "rb") as f:
            return f.read(), None


def fetch_all(urls):
    """Downloads in the background, different sites at once but one request at a time to each.

    Returns {url: Future of fetch(url)}. Parsing stays with the caller: PyMuPDF isn't thread-safe.
    """
    futures, sites = {url: Future() for url in urls}, {}
    for url in futures:
        # Group www.ilga.gov with ilga.gov, and www.nysenate.gov with legislation.nysenate.gov.
        host = urlparse(url).hostname or ""
        sites.setdefault(host.split(".", 1)[1] if host.count(".") > 1 else host, []).append(url)
    slots = threading.Semaphore(SITES_AT_ONCE)

    def run(group):
        for url in group:
            with slots:
                try:
                    futures[url].set_result(fetch(url))
                except Exception as e:
                    futures[url].set_exception(e)

    # Daemon threads, so Ctrl-C stops the script at once. Sites with the most documents go first.
    for group in sorted(sites.values(), key=len, reverse=True):
        threading.Thread(target=run, args=(group,), daemon=True).start()
    return futures


class RemoteFile(io.RawIOBase):
    """Reads parts of a large file over HTTP, so one bill doesn't need a gigabyte download."""

    def __init__(self, url):
        self.url, self.pos = url, 0
        head = subprocess.run(["curl", "-sSfI", "-A", AGENT, "--", url], capture_output=True, text=True, check=True).stdout
        self.size = int(re.search(r"(?im)^content-length:\s*(\d+)", head).group(1))

    def seekable(self):
        return True

    def readable(self):
        return True

    def tell(self):
        return self.pos

    def seek(self, offset, whence=0):
        self.pos = offset + (0, self.pos, self.size)[whence]
        return self.pos

    def readinto(self, buf):
        end = min(self.pos + len(buf), self.size)
        if end <= self.pos:
            return 0
        out = subprocess.run(["curl", "-sSf", "--max-time", "120", "--max-filesize", str(end - self.pos), "-A", AGENT,
                              "-r", f"{self.pos}-{end - 1}", "--", self.url], capture_output=True, check=True).stdout
        buf[:len(out)] = out
        self.pos += len(out)
        return len(out)


def california_bill(bill_id, year):
    """Newest version of a bill, from the Legislature's bulk downloads."""
    url = f"https://downloads.leginfo.legislature.ca.gov/pubinfo_{year}.zip"
    with zipfile.ZipFile(io.BufferedReader(RemoteFile(url), 1 << 20)) as z:
        rows = z.read("BILL_VERSION_TBL.dat").decode("utf-8", "replace").splitlines()
        rows = [[c.strip("`") for c in x.split("\t")] for x in rows]
        versions = [x for x in rows if len(x) > 4 and x[1] == bill_id]
        if not versions:
            raise ValueError(f"{bill_id} is not in the bulk download yet")
        # Version numbers count down from 99, so the lowest is the newest.
        newest = min(versions, key=lambda x: int(x[2]))
        xml = z.read(next(c for c in newest if c.endswith(".lob")))
    return b"<main>" + xml + b"</main>", f"  {bill_id}: version {newest[0]}, {newest[3][:10]}, {newest[4]}"


def tidy(text):
    text = text.replace("\r", "").replace(chr(0xA0), " ").replace(chr(0xAD), "")
    text = re.sub(r"\bl{2,}\b", "____", text)  # blanks in draft bills
    text = "\n".join(x.rstrip() for x in text.split("\n"))
    return re.sub(r"\n\s*\n\s*\n+", "\n\n", text).strip() + "\n"


def slugify(label):
    label = re.sub(r"['\u2019]|,? ?\bpdf\b", "", label.lower())
    return re.sub(r"[^a-z0-9]+", "-", label).strip("-")[:70].strip("-")


def is_public(url):
    host = urlparse(url).hostname or ""
    return host.endswith(".gov") or host in PUBLIC_HOSTS


def links(p):
    seen = set()
    groups = [p.get("sources", [])] + [r.get("sources", []) for r in p.get("revisions") or []]
    for s in (s for g in groups for s in g):
        if s["url"] not in seen:
            seen.add(s["url"])
            yield s


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("slugs", nargs="*")
    ap.add_argument("--refresh", action="store_true")
    args = ap.parse_args()
    out = subprocess.run(["node", "-e", LOAD], cwd=ROOT, capture_output=True, text=True, check=True).stdout
    proposals = json.loads(out)
    unknown = set(args.slugs) - {p["slug"] for p in proposals}
    if unknown:
        sys.exit(f"unknown proposal: {', '.join(sorted(unknown))}")

    status_path = os.path.join(OUT, "status.json")
    status = json.load(open(status_path)) if os.path.exists(status_path) else {}
    today = datetime.date.today().isoformat()
    live, wanted = set(), []
    for p in proposals:
        for s in links(p):
            url, key = s["url"], f"{p['slug']} {s['url']}"
            live.add(key)
            if s["kind"] == "reporting" or urlparse(url).hostname in LINK_ONLY:
                status[key] = {"result": "link only"}
                continue
            if args.slugs and p["slug"] not in args.slugs:
                continue
            public = is_public(url)
            rel = os.path.join(*([] if public else ["local"]), p["slug"], slugify(s["label"]) + ".txt")
            path = os.path.join(OUT, rel)
            old = status.get(key, {})
            if os.path.exists(path) and old.get("file") == rel and not args.refresh:
                continue
            wanted.append((p, s, key, rel))

    futures = fetch_all(s["url"] for _, s, _, _ in wanted)
    for p, s, key, rel in wanted:
        url, public, path, old = s["url"], is_public(s["url"]), os.path.join(OUT, rel), status.get(key, {})
        try:
            raw, note = futures[url].result()
            if note:
                print(note)
            text = tidy(pdf_text(raw) if raw[:1024].lstrip().startswith(b"%PDF") else html_text(raw))
            if len(text) < 600:
                raise ValueError("page has almost no text (needs JavaScript or is blocked)")
            mark = RESTRICTED.search(text)
            if mark:
                raise ValueError(f"check by hand: contains \"{' '.join(mark.group(0).split())}\"")
        except Exception as e:
            print(f"! {p['slug']}: {s['label']}: {e}")
            if not os.path.exists(path):
                status[key] = {"result": f"not saved: {e}"}
            continue
        digest = hashlib.sha256(text.encode()).hexdigest()[:16]
        if old.get("sha") == digest and os.path.exists(path):
            continue
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w") as f:
            f.write(f"Proposal: {p['slug']}\nDocument: {s['label']}\nKind: {s['kind']}\nSource: {url}\nRetrieved: {today}\n\n---\n\n{text}")
        status[key] = {"result": "saved" if public else "saved locally", "file": rel, "sha": digest, "retrieved": today}
        print(f"+ {rel} ({len(text):,} characters)")

    status = {k: status[k] for k in sorted(status) if k in live}
    os.makedirs(OUT, exist_ok=True)
    with open(status_path, "w") as f:
        json.dump(status, f, indent=1)
        f.write("\n")
    write_index(proposals, status)


def write_index(proposals, status):
    lines = ["# Source documents", "", "Written by `scripts/fetch-sources.py`; don't edit by hand. Files marked local are on the owner's",
             "machine only, because the documents are copyrighted.", ""]
    for p in proposals:
        lines += [f"## {p['slug']}: {p.get('name') or p.get('title')}", ""]
        for s in links(p):
            st = status.get(f"{p['slug']} {s['url']}", {"result": "not fetched yet"})
            where = f"`{st['file']}` ({st['result']} {st['retrieved']})" if "file" in st else st["result"]
            lines.append(f"- {s['kind']}: [{s['label']}]({s['url']}): {where}")
        lines.append("")
    with open(os.path.join(OUT, "INDEX.md"), "w") as f:
        f.write("\n".join(lines))


if __name__ == "__main__":
    main()
