# Get US Alerts

## Overview
A view-only monitoring dashboard that displays "high-signal" public safety and security indicators for the United States, Puerto Rico, and USVI. The app fetches data from multiple official sources server-side (avoiding CORS issues) and presents them in a unified, searchable interface.

## Architecture
- **Frontend**: React with TanStack Query, Shadcn UI components, Tailwind CSS
- **Backend**: Express.js with source fetchers for RSS, JSON, and HTML-watch types
- **Storage**: File-based cache (data/cache.json) for persistence

## Data Sources
| Source | Type | Poll Interval |
|--------|------|---------------|
| FAA TFR (Temporary Flight Restrictions) | JSON | 15 min |
| NWS Alerts - United States (All) | JSON | 5 min |
| NWS Alerts - Puerto Rico | JSON | 5 min |
| NWS Alerts - Virgin Islands | JSON | 5 min |
| US State Dept Travel Alerts | RSS | 30 min |
| UK FCDO - USA Travel Advice | HTML-watch | 60 min |
| Canada - USA Travel Advice | HTML-watch | 60 min |
| Canada - Puerto Rico Travel Advice | HTML-watch | 60 min |

## API Endpoints
- `GET /api/sources` - Returns all sources with status (lastFetchedAt, ok, error, changeCount)
- `GET /api/items?sourceId=&q=` - Returns normalized items, filterable by source and search query
- `POST /api/refresh` - Refresh sources (accepts { sourceId?: string, force?: boolean })

## Key Features
- Real-time source status monitoring with OK/Error badges
- Change detection with count badges
- Search and filter by source
- Active filter chips for easy filter management
- Periodic auto-refresh (60 seconds for due sources)
- Skeleton loading states
- Hero section explaining the dashboard purpose
- Alert category cards with React Icons
- "Remember my filters" option to persist filter preferences in localStorage
- Map quick share: screenshot and share via clipboard, download, or native share
- AI-powered alert explanations with "Ask AI" button on each alert card
- Interactive map with click-to-scroll to filtered alerts

## Project Structure
```
├── client/src/
│   ├── pages/dashboard.tsx   # Main dashboard UI
│   ├── App.tsx               # React router setup
│   └── components/ui/        # Shadcn components
├── server/
│   ├── routes.ts             # API endpoints
│   ├── fetchers.ts           # RSS/JSON/HTML-watch fetchers
│   ├── cache.ts              # Cache management
│   └── sources.json          # Source configuration
├── shared/
│   └── schema.ts             # Zod schemas and types
└── data/
    └── cache.json            # Cached source data
```

## Running the Application
```bash
npm run dev
```

## Known Behaviors
- FAA TFR endpoint sometimes returns HTML instead of JSON, which will show as an error
- HTML-watch sources track page changes via content hashing
- NWS national alerts can have a large number of items during severe weather
