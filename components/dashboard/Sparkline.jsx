"use client";

import { memo } from "react";

function SparklineBase({ history = [], width = 80, height = 30, isUp = true }) {
  if (!history || history.length < 2) {
    return (
      <svg width={width} height={height} role="img" aria-label="Sparkline loading">
        <line x1="0" y1={height / 2} x2={width} y2={height / 2} stroke="var(--border)" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    );
  }

  const min = Math.min(...history);
  const max = Math.max(...history);
  const range = max - min === 0 ? 1 : max - min;
  const pad = 3;
  const uh = height - pad * 2;

  const pts = history.map((v, i) => {
    const x = (i / (history.length - 1)) * width;
    const y = height - pad - ((v - min) / range) * uh;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });

  const stroke = isUp ? "var(--flash-up)" : "var(--flash-down)";
  const fill   = isUp ? "rgba(63,185,80,0.1)" : "rgba(248,81,73,0.1)";

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      role="img"
      aria-label={`${isUp ? "Upward" : "Downward"} price trend`}
    >
      <polygon points={`0,${height} ${pts.join(" ")} ${width},${height}`} fill={fill} />
      <polyline points={pts.join(" ")} fill="none" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const Sparkline = memo(SparklineBase);
Sparkline.displayName = "Sparkline";

export default Sparkline;
