"use client";

import { memo, useEffect, useRef, useState } from "react";
import Sparkline from "./Sparkline";

function DataCardBase({ id, value, prevValue, timestamp, history = [], onSelect }) {
  const [flashDir, setFlashDir] = useState("neutral");
  const [flashKey, setFlashKey] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (prevValue === undefined || value === prevValue) return;
    setFlashDir(value > prevValue ? "up" : "down");
    setFlashKey((k) => k + 1);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setFlashDir("neutral"), 550);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [value, prevValue]);

  const delta = value - (prevValue ?? value);
  const deltaDisplay = delta > 0 ? `+${delta.toFixed(2)}` : delta < 0 ? delta.toFixed(2) : "—";

  const formattedTime = timestamp
    ? new Date(timestamp).toLocaleTimeString("en-US", {
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
      })
    : "—";

  const arrowIcon   = delta > 0 ? "↑" : delta < 0 ? "↓" : "•";
  const arrowColor  = delta > 0 ? "text-[var(--flash-up)]" : delta < 0 ? "text-[var(--flash-down)]" : "text-[var(--text-muted)]";
  const deltaStyle  = delta > 0
    ? "text-[var(--flash-up)] bg-[var(--flash-up-bg)]"
    : delta < 0
    ? "text-[var(--flash-down)] bg-[var(--flash-down-bg)]"
    : "text-[var(--text-muted)]";

  const flashAnim =
    flashDir === "up"   ? "animate-[flash-up_500ms_ease_forwards]" :
    flashDir === "down" ? "animate-[flash-down_500ms_ease_forwards]" : "";

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect?.(id); }
  };

  return (
    <article
      role="gridcell"
      tabIndex={0}
      onClick={() => onSelect?.(id)}
      onKeyDown={handleKeyDown}
      aria-label={`${id} price ${value.toFixed(2)}`}
      className="group flex flex-col gap-3 p-5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] cursor-pointer transition-all duration-200 hover:border-[var(--accent-blue)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-card-hover)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)]"
      style={{ animation: "fadeIn 0.3s ease forwards", padding: "1.5rem", marginTop:"2rem" }}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-[0.7rem] font-bold text-[var(--text-muted)] uppercase tracking-[0.12em]">
          {id}
        </h2>
        <span className={`text-xs font-bold ${arrowColor}`} aria-hidden="true">
          {arrowIcon}
        </span>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <span
            key={flashKey}
            className={`text-[1.85rem] font-extrabold text-[var(--text-primary)] tabular-nums tracking-tight leading-none ${flashAnim}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {value.toFixed(2)}
          </span>
          <span className={`text-xs font-semibold tabular-nums px-1.5 py-0.5 rounded w-fit ${deltaStyle}`}>
            {deltaDisplay}
          </span>
        </div>

        <div className="shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
          <Sparkline history={history} width={80} height={30} isUp={delta >= 0} />
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5">
        <time
          className="text-[0.65rem] text-[var(--text-muted)] font-mono tabular-nums"
          dateTime={timestamp ? new Date(timestamp).toISOString() : ""}
        >
          {formattedTime}
        </time>
        <span className="text-[0.65rem] text-[var(--accent-blue)] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          Details →
        </span>
      </div>
    </article>
  );
}

const DataCard = memo(DataCardBase);
DataCard.displayName = "DataCard";

export default DataCard;
