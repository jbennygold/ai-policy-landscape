import { Suspense } from "react";
import { ChartExplorer, ChartExplorerView } from "@/components/chart-explorer";

export default function ExplorerPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <Suspense fallback={<ChartExplorerView slug={null} />}>
        <ChartExplorer />
      </Suspense>
    </div>
  );
}
