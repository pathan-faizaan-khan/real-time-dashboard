"use client";

const SKELETON_COUNT = 12;

const shimmer = "rounded-[var(--radius-sm)] bg-[linear-gradient(90deg,var(--bg-elevated)_25%,var(--bg-hover)_50%,var(--bg-elevated)_75%)] bg-[length:800px_100%] animate-[shimmer_1.5s_infinite_linear]";

export default function SkeletonLoader() {
  return (
    <section
      className="w-full"
      aria-busy="true"
      aria-label="Waiting for data stream..."
    >
      <div style={{marginTop:"2rem"}}
        className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6"
        role="status"
      >
        {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
          <div
            key={i}
            style={{ padding: "2.5rem 1rem" }}
            className="flex flex-col gap-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)]"
            aria-hidden="true"
          >
            <div className="flex items-center justify-between">
              <div className={`${shimmer} h-[12px] w-[30%]`} />
              <div className={`${shimmer} h-[12px] w-[10%]`} />
            </div>

            <div className={`${shimmer} h-[40px] w-[75%] mt-1`} />

            <div className={`${shimmer} h-[24px] w-[40%] rounded-full`} />

            <div className="mt-2 pt-3 border-t border-[var(--border-subtle)]">
              <div className={`${shimmer} h-[10px] w-[50%]`} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
