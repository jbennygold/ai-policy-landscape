# AI Policy Landscape

Static Next.js site comparing AI policy proposals. All content is typed data in `data/`; pages in `app/` render it. No database, API routes or environment variables.

## Sourcing rules

These override any request to add or update content quickly.

- **Figures from drafts marked not for distribution never go on the site.** That covers any marking to that effect ("confidential", "do not circulate", "embargoed"), and paraphrased, rounded or charted versions of the figures. Keep them out of `data/`, comments, commit messages and PR text too: the repo is not a safe place for them. If the same figure appears in a public source, use it from there and cite that source.
- **Every claim cites a public source.** A reader must be able to open it without a login we gave them or a file we hold. If you can't find one, leave the claim out and say so.
- A proposal's citations go in its `sources` array in `data/proposals.ts`: `text` for legislative or full text, `official` for the sponsor's own pages, `reporting` for press. Prefer them in that order.
- Claims in other data files (`rsi.ts`, `verification.ts`, `compare.ts`, `open-weights.ts` and so on) must be supported by a source listed on that proposal. Add the source if it's missing.
- Open the source and check the number, date and bill status against it. Don't fill these in from memory.
- If only press reports describe a proposal, say so in the entry. Don't present reported details as confirmed text.

## Analysis

- Be even-handed. Hold proposals from every party, company and group to the same standard, with real strengths and weaknesses for each.
- Keep three things distinct: what the text says, what its sponsors claim, and our own analysis.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
```

## Verify

There is no test suite. Before calling a change done:

1. `npm run build`. It type-checks, prerenders every page, and runs `assertTrendData` (`data/trends.ts`), which fails on bad or future dates, missing or non-https sources, and mismatched themes and oversight levels.
2. Open each page you affected in `npm run dev`, at desktop and phone width.
3. For content changes, finish with a table of each new or changed claim, the source URL that supports it, and whether you opened that source. List anything you couldn't verify below it. The build only checks that a proposal has a source, not that the source backs the claim.

Quick type check only: `npx tsc --noEmit`

## Source documents

`sources/` holds the text of each proposal's `text` and `official` links. `sources/INDEX.md` lists every link and its file, including the ones that are link only.

- To answer a question about a proposal, read its files in `sources/<slug>/` first. Quote the passage and give the file, plus the `[page N]` or section. If the text doesn't answer it, say so; don't fill the gap from memory or from our summary in `data/`.
- Files are copies from the date in their header. Before calling text current, run the script with `--refresh` or check the link.
- `sources/local/` holds copyrighted company, campaign and advocacy documents. It is gitignored because this repo is public, so it is missing from cloud sessions and fresh clones. Never commit it or copy long passages from it.
- Never save press articles, or anything covered by the not-for-distribution rule above.

```bash
python3 scripts/fetch-sources.py <slug>    # save what's missing; add --refresh to replace
```

## Adding a proposal

1. Add its slug to `ProposalSlug` in `lib/types.ts`, then its entry in `data/proposals.ts`.
2. Grade it in `compareCells` (`data/compare.ts`). The build fails until you do.
3. Consider the files the compiler won't remind you about: `comparison-table.ts`, `families.ts`, `verification.ts`, `rsi.ts`, `open-weights.ts`, `datacenters.ts`, `gaps.ts`.
4. Run `python3 scripts/fetch-sources.py <slug>` and commit the saved text with the entry. Do the same when adding a revision.
5. Check prose that states counts or "the first" / "the only", which goes stale when a proposal is added.

When a newer version of a proposal appears, add to its `revisions`; don't rewrite the record of what was introduced.

## Deploy

Commits on `main` deploy to production on Vercel. Treat a push to `main` as publishing.
