"use client";

export default function ConnectionStatusBanner() {
  return (
    <div
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      className="flex items-center gap-[var(--spacing-sm)] px-[var(--spacing-lg)] py-[12px] bg-[linear-gradient(90deg,rgba(248,81,73,0.2)_0%,rgba(248,81,73,0.1)_100%)] border-b-2 border-[var(--flash-down)] sticky top-0 z-[100] animate-[banner-pulse_2s_ease-in-out_infinite]"
    >
      <span className="text-[1.1rem] shrink-0" aria-hidden="true"></span>
      <span className="text-[0.875rem] text-[var(--text-primary)] flex-1">
        <strong className="text-[var(--flash-down)] font-bold">Connection Lost.</strong> Data may be stale. Attempting to reconnect…
      </span>
      <span className="w-[10px] h-[10px] rounded-full bg-[var(--flash-down)] animate-[pulse-dot_1s_ease-in-out_infinite] shrink-0" aria-hidden="true" />
    </div>
  );
}
