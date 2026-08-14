"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ConnectionStatusBanner from "./ConnectionStatusBanner";
import DashboardHeader from "./DashboardHeader";
import DataGrid from "./DataGrid";
import SkeletonLoader from "./SkeletonLoader";

const ENTITY_MOCK = [
  "AAPL", "GOOG", "MSFT", "AMZN",
  "TSLA", "META", "NVDA", "NFLX",
  "AMD",  "INTC", "PYPL", "SPOT",
];

const WS_URL = "wss://echo.websocket.events";
const INTERVAL_MS = 800;
const WS_CONNECT_TIMEOUT_MS = 4000;
const MAX_HISTORY = 30;

function sanitize(str) {
  return String(str).replace(/[<>&"'`]/g, "");
}

function buildSeed() {
  const map = {};
  ENTITY_MOCK.forEach((id) => {
    const v = Math.round(100 + Math.random() * 400);
    map[id] = { value: v, prevValue: v, timestamp: Date.now(), history: [v] };
  });
  return map;
}

export default function LiveDashboardEngine() {
  const [dataMap, setDataMap] = useState(buildSeed);
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [isWaiting, setIsWaiting] = useState(true);
  const [msgPerSec, setMsgPerSec] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const msgCountRef = useRef(0);

  useEffect(() => {
    let active = true;
    let mainInterval = null;
    let rateInterval = null;
    let connectTimeout = null;
    let usingFallback = false;
    let ws = null;

    const processPayload = (raw) => {
      if (!active) return;
      try {
        if (typeof raw.id !== "string" || !raw.id.trim()) throw new Error("Invalid id");
        const delta = Number(raw.value);
        if (isNaN(delta)) throw new Error("Non-numeric value");
        const safeId = sanitize(raw.id);

        setDataMap((prev) => {
          const current = prev[safeId];
          if (!current) return prev;
          const newValue = parseFloat(Math.max(1, current.value + delta).toFixed(2));
          const history = [...(current.history ?? []), newValue].slice(-MAX_HISTORY);
          return {
            ...prev,
            [safeId]: {
              value: newValue,
              prevValue: current.value,
              timestamp: raw.timestamp ?? Date.now(),
              history,
            },
          };
        });

        setIsWaiting(false);
        msgCountRef.current += 1;
      } catch (err) {
        console.error("Malformed payload dropped:", err.message);
      }
    };

    const startFallback = () => {
      if (usingFallback || !active) return;
      usingFallback = true;
      setConnectionStatus("connected");
      console.log("[Analytics] Dashboard session started");
      mainInterval = setInterval(() => {
        if (!active) return;
        const id = ENTITY_MOCK[Math.floor(Math.random() * ENTITY_MOCK.length)];
        processPayload({ id, value: parseFloat((Math.random() * 20 - 10).toFixed(2)), timestamp: Date.now() });
      }, INTERVAL_MS);
    };

    rateInterval = setInterval(() => {
      if (!active) return;
      setMsgPerSec(msgCountRef.current);
      msgCountRef.current = 0;
    }, 1000);

    try {
      ws = new WebSocket(WS_URL);
    } catch {
      startFallback();
    }

    if (ws) {
      connectTimeout = setTimeout(() => {
        if (!active) return;
        if (ws.readyState !== WebSocket.OPEN) {
          ws.close();
          startFallback();
        }
      }, WS_CONNECT_TIMEOUT_MS);

      ws.onopen = () => {
        if (!active) return;
        clearTimeout(connectTimeout);
        setConnectionStatus("connected");
        console.log("[Analytics] Dashboard session started");
        mainInterval = setInterval(() => {
          if (!active || ws.readyState !== WebSocket.OPEN) return;
          const id = ENTITY_MOCK[Math.floor(Math.random() * ENTITY_MOCK.length)];
          ws.send(JSON.stringify({ id, value: (Math.random() * 20 - 10).toFixed(2), timestamp: Date.now() }));
        }, INTERVAL_MS);
      };

      ws.onmessage = (e) => {
        try { processPayload(JSON.parse(e.data)); }
        catch (err) { console.error("Bad JSON:", err.message); }
      };

      ws.onclose = () => {
        clearTimeout(connectTimeout);
        if (active && !usingFallback) setConnectionStatus("disconnected");
      };

      ws.onerror = () => {
        clearTimeout(connectTimeout);
        if (!usingFallback) { ws.close(); startFallback(); }
      };
    }

    return () => {
      active = false;
      clearTimeout(connectTimeout);
      clearInterval(mainInterval);
      clearInterval(rateInterval);
      ws?.close();
    };
  }, []);

  const rawEntries = useMemo(() => Object.entries(dataMap), [dataMap]);

  const visibleEntries = useMemo(() => {
    let list = rawEntries;
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(([id]) => id.toLowerCase().includes(q));
    }
    if (filterCategory === "gainers") {
      list = list.filter(([, d]) => d.value > d.prevValue);
    } else if (filterCategory === "losers") {
      list = list.filter(([, d]) => d.value < d.prevValue);
    }
    return list;
  }, [rawEntries, searchQuery, filterCategory]);

  const entityCount = rawEntries.length;

  const filters = [
    { key: "all",     label: "All" },
    { key: "gainers", label: "↑ Gainers" },
    { key: "losers",  label: "↓ Losers" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg-base)]">
      {connectionStatus === "disconnected" && <ConnectionStatusBanner />}

      <DashboardHeader
        connectionStatus={connectionStatus}
        entityCount={entityCount}
        msgPerSec={msgPerSec}
      />

      <main
        className="flex-1 w-full max-w-[1440px] mx-auto px-8 py-8"
        id="main-content"
        role="main"
      >
        <div className="flex flex-wrap gap-3  mb-6 justify-center" style={{marginTop:"1rem"}}>
          <div className="relative w-[220px]">
            <label htmlFor="search-input" className="sr-only">Search instruments</label>
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search...."
              style={{padding: "6px 10px"}}
              className="w-full pl-3 pr-8 py-2 text-sm rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] border border-[var(--border)] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-blue)] transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] hover:text-[var(--text-primary)] text-xs leading-none"
              >
                ✕
              </button>
            )}
          </div>

          <div
            className="flex items-center gap-1 p-1 rounded-[var(--radius-sm)] bg-[var(--bg-elevated)] border border-[var(--border)]"
            role="radiogroup"
            aria-label="Filter by performance"
          >
            {filters.map(({ key, label }) => {
              const isActive = filterCategory === key;
              const activeClass =
                key === "gainers" ? "bg-[var(--flash-up)] text-black" :
                key === "losers"  ? "bg-[var(--flash-down)] text-white" :
                                    "bg-[var(--bg-hover)] text-[var(--text-primary)]";
              return (
                <button
                  key={key}
                  role="radio"
                  aria-checked={isActive}
                  style={{"padding": "5px"}}
                  onClick={() => setFilterCategory(key)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-[4px] transition-all ${
                    isActive ? activeClass : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <span style={{marginTop:"10px"}} className="text-xs  text-[var(--text-muted)] ml-auto">
            {visibleEntries.length} of {entityCount}
          </span>
        </div>

        {isWaiting ? (
          <SkeletonLoader />
        ) : (
          <DataGrid visibleEntries={visibleEntries} />
        )}
      </main>

      <footer
        className="mt-auto px-8 py-5 border-t border-[var(--border)] bg-[var(--bg-surface)] text-center text-xs text-[var(--text-muted)]"
        role="contentinfo"
      >
        Real-Time Data Streaming Dashboard — Sub-second WebSocket Stream
      </footer>
    </div>
  );
}
