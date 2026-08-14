"use client";

import { memo } from "react";
import DataCard from "./DataCard";

function DataGridBase({ visibleEntries = [], onSelectTicker }) {
  if (visibleEntries.length === 0) {
    return (
      <div style={{marginTop:"2rem"}} className="w-full py-24 flex flex-col items-center justify-center gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)]">
        <span className="text-4xl opacity-40">📭</span>
        <p className="text-sm text-[var(--text-secondary)]">No instruments match your filter.</p>
      </div>
    );
  }

  return (
    <section className="w-full" aria-label="Live financial data feed">
      <div
        role="grid"
        aria-label="Live market instruments"
        aria-rowcount={visibleEntries.length}
        className="grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4"
      >
        <div role="row" className="contents">
          {visibleEntries.map(([id, data]) => (
            <DataCard
              key={id}
              id={id}
              value={data.value}
              prevValue={data.prevValue}
              timestamp={data.timestamp}
              history={data.history}
              onSelect={onSelectTicker}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const DataGrid = memo(DataGridBase);
DataGrid.displayName = "DataGrid";

export default DataGrid;
