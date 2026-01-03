# Puerto Rico Risk Signals Dashboard

## Overview

This is a real-time monitoring dashboard for public safety indicators in Puerto Rico and USVI. The application aggregates data from multiple official sources including FAA airspace restrictions (TFRs), NWS weather alerts, US State Department travel advisories, and international travel advisories from UK and Canada. The dashboard provides a low-noise, scannable interface that highlights "what changed" since previous data fetches using hash-based change detection.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state caching and synchronization
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming (light/dark mode support)
- **Build Tool**: Vite with React plugin and path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Pattern**: REST JSON APIs served under /api routes
- **Static File Serving**: Built frontend assets served from dist/public in production
- **Development**: Vite dev server with HMR integration via middleware

### Data Fetching Strategy
- **Server-Side Fetching**: All external source fetching happens server-side to avoid CORS issues
- **Source Types**: Supports JSON APIs, RSS feeds, and HTML page watching
- **Change Detection**: SHA-256 hash-based diffing to track content changes between fetches
- **Polling**: Configurable poll intervals per source (5-60 minutes)
- **Caching**: File-based JSON cache stored in data/cache.json

### Data Sources Configuration
Sources are defined in server/sources.json with the following structure:
- FAA TFR JSON feed (15-minute polling)
- NWS Alerts for Puerto Rico and Virgin Islands (5-minute polling)
- US State Department travel RSS feed (30-minute polling)
- UK FCDO and Canada travel pages as HTML-watch sources (60-minute polling)

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema**: Defined in shared/schema.ts using Zod for validation
- **Migrations**: Managed via drizzle-kit with migrations stored in /migrations folder
- **Current Usage**: The application primarily uses file-based caching (data/cache.json) for source data, with database schema supporting user authentication

### Build Process
- **Development**: `npm run dev` runs tsx for server with Vite middleware
- **Production Build**: Custom build script using esbuild for server bundling and Vite for client
- **Output**: Server bundle as dist/index.cjs, client assets in dist/public

## External Dependencies

### Data Source APIs
- **FAA TFR**: https://tfr.faa.gov/tfr3/export/json (JSON)
- **NWS Alerts API**: https://api.weather.gov/alerts/active (JSON with area parameters)
- **State Department RSS**: https://travel.state.gov/_res/rss/TAsTWs.xml
- **UK FCDO**: https://www.gov.uk/foreign-travel-advice/usa (HTML scraping)
- **Canada Travel**: https://travel.gc.ca/destinations/puerto-rico (HTML scraping)

### Database
- PostgreSQL via DATABASE_URL environment variable
- connect-pg-simple for session storage capability

### Key NPM Packages
- **rss-parser**: For parsing RSS/Atom feeds from State Department
- **date-fns**: Date formatting and relative time display
- **zod**: Runtime type validation for API requests and responses
- **drizzle-orm/drizzle-zod**: Database ORM and schema-to-Zod integration