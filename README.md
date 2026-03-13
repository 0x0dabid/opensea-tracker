# OpenSea XP Wallet Tracker

A modern crypto analytics dashboard for tracking OpenSea wallet activity, XP points, and treasure chest rewards.

## Features

- **Wallet Search** — Paste any Ethereum address to fetch OpenSea activity
- **Stats Dashboard** — View transactions, trading volume (ETH/USD), NFTs bought/sold, and listings
- **XP Tracker** — Total XP, wave progress, per-activity XP breakdown (listing, bid, trade, streak)
- **Treasure Chests** — Chest level, reward tier, claimed/unclaimed rewards, progress visualization
- **Activity Charts** — Interactive charts for volume, trades, and listings over time
- **Leaderboard** — Top XP wallets ranked
- **Bookmarks** — Save wallets locally for quick access
- **Shareable Pages** — Direct link to any wallet's analytics
- **Export** — Download wallet stats as JSON

## Tech Stack

- **Frontend:** Next.js 14 + React 18 + TailwindCSS
- **Charts:** Recharts
- **Backend:** Next.js API Routes
- **API:** OpenSea API v2
- **Caching:** In-memory server cache (5-minute TTL)

## Getting Started

### Prerequisites

- Node.js 18+
- An OpenSea API key ([request one here](https://docs.opensea.io/reference/api-keys))

### Installation

```bash
# Install dependencies
npm install

# Copy environment file and add your API key
cp .env.example .env.local
# Edit .env.local and set OPENSEA_API_KEY

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Environment Variables

| Variable | Description |
|---|---|
| `OPENSEA_API_KEY` | Your OpenSea API v2 key |

> **Note:** The app works without an API key using mock data, so you can explore the UI immediately.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── wallet/[address]/route.ts   # Wallet data endpoint
│   │   ├── leaderboard/route.ts        # XP leaderboard
│   │   └── export/[address]/route.ts   # JSON export
│   ├── wallet/[address]/page.tsx       # Shareable wallet page
│   ├── leaderboard/page.tsx            # Leaderboard page
│   ├── bookmarks/page.tsx              # Saved wallets
│   ├── layout.tsx                      # Root layout with nav
│   ├── page.tsx                        # Home / search page
│   └── globals.css                     # Global styles + glass cards
├── components/
│   ├── WalletSearch.tsx                # Search bar with validation
│   ├── StatsCard.tsx                   # Metric card component
│   ├── XPSection.tsx                   # XP breakdown + wave progress
│   ├── TreasureSection.tsx             # Chest visualization
│   ├── ActivityChart.tsx               # Charts + activity table
│   └── LoadingSkeleton.tsx             # Loading state
├── lib/
│   ├── opensea.ts                      # OpenSea API client + data computation
│   ├── ethereum.ts                     # Address validation + helpers
│   └── cache.ts                        # In-memory TTL cache
└── types/
    └── index.ts                        # TypeScript interfaces
```

## API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/wallet/[address]` | GET | Fetch wallet stats, XP, treasure, activity |
| `/api/leaderboard` | GET | Get top XP wallets |
| `/api/export/[address]` | GET | Download wallet data as JSON file |

### Example API Call

```bash
curl http://localhost:3000/api/wallet/0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045
```

## Deployment

### Vercel

```bash
npm i -g vercel
vercel
```

Set `OPENSEA_API_KEY` in Vercel environment variables.

### Other Node Hosting

Build and start:

```bash
npm run build
npm start
```

Ensure the `OPENSEA_API_KEY` environment variable is set.
