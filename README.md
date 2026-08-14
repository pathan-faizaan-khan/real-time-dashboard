# Real-Time Data Streaming Dashboard



## About the Project

This dashboard solves a critical problem: static dashboards that require manual refreshes cause analysts to act on stale data, leading to costly financial miscalculations. This project provides a persistent WebSocket-powered interface that reflects live numerical data in real time.


## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router) |
| UI Library | [React 19](https://react.dev/) |
| Real-Time | WebSocket |
| Styling | Tailwind CSS v4 |
| Linting | ESLint 9 + eslint-config-next |

---




## How It Works

1. **On mount**, `LiveDashboardEngine` opens a WebSocket to the public echo server.
2. A `setInterval` fires every 100ms, sending a mock JSON payload with randomized value changes to itself (simulating a live data feed blasting 10 updates/sec).
3. Incoming messages update only the specific data node that changed using the functional state p
4. Each `DataCard` is wrapped in `React.memo` — unchanged cards skip re-render entirely.
5. On `ws.onclose`, a sticky banner alerts the user that data may be stale.
6. On component unmount, `ws.close()` and `clearInterval()` are called to prevent memory leaks.

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` | Build the production bundle |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint across the project |

---


