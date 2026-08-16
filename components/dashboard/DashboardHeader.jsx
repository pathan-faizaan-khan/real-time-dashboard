"use client";

import { memo } from "react";
import Link from "next/link";

function DashboardHeaderBase({ connectionStatus, entityCount, msgPerSec }) {
  const statusLabel =
    connectionStatus === "connected"   ? "Connected"    :
    connectionStatus === "connecting"  ? "Connecting…"  : "Disconnected";

  const dotColor =
    connectionStatus === "connected"   ? "var(--status-connected)"    :
    connectionStatus === "connecting"  ? "var(--status-connecting)"   : "var(--status-disconnected)";

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-[var(--bg-surface)] border-b border-[var(--border)] backdrop-blur-md"
      role="banner"
      style={{padding:"0.5rem"}}
    >
      <Link href="/" aria-label="Real Time Dashboard home">
        <h1 className="max-sm:text-sm text-lg font-bold text-[var(--text-primary)] tracking-tight cursor-pointer select-none">
          Real Time <span className="text-[var(--accent-blue)]">Dashboard</span>
        </h1>
      </Link>

      <div className="flex items-center gap-8" role="group" aria-label="Dashboard status metrics">
        <div className="flex flex-col items-end gap-0.5" aria-label={`Tracking ${entityCount} connections`}>
          <span className="max-sm:text-[0.5rem] text-[0.6rem] font-semibold text-[var(--text-muted)] uppercase tracking-widest">
            Connections
          </span>
          <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
            {entityCount}
          </span>
        </div>

        <div className="flex flex-col items-end gap-0.5" aria-label={`${msgPerSec} messages per second`}>
          <span className="max-sm:text-[0.5rem] text-[0.6rem] font-semibold text-[var(--text-muted)] uppercase tracking-widest">
            Msg/sec
          </span>
          <span className="text-base font-bold text-[var(--text-primary)] tabular-nums">
            {msgPerSec}
          </span>
        </div>

        <div
          className="flex items-center gap-2"
          role="status"
          aria-live="polite"
          aria-label={`WebSocket status: ${statusLabel}`}
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: dotColor }}
            aria-hidden="true"
          />
          <span className="max-sm:text-[0.7rem] text-sm font-semibold text-[var(--text-primary)]">
            {statusLabel}
          </span>
        </div>
      </div>
    </header>
  );
}

const DashboardHeader = memo(DashboardHeaderBase);
DashboardHeader.displayName = "DashboardHeader";

export default DashboardHeader;
