# Get US Alerts

A real-time public safety monitoring dashboard for the United States, Puerto Rico, and US Virgin Islands. This web application aggregates alerts from official government sources and presents them in a unified, searchable interface with AI-powered explanations.

**Live Site:** [www.getusalerts.com](https://www.getusalerts.com)

---

## Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI framework |
| Vite | Build tool and dev server |
| TypeScript | Type-safe JavaScript |
| TanStack Query | Server state management |
| Wouter | Lightweight routing |
| Tailwind CSS | Utility-first styling |
| Shadcn UI | Component library |
| react-simple-maps | Interactive SVG US map |
| react-hook-form | Form handling |
| Lucide React | Icon library |
| React Icons | Additional icons |
| Framer Motion | Animations |
| ReactMarkdown | Markdown rendering |
| date-fns | Date formatting |

### Backend
| Technology | Purpose |
|------------|---------|
| Express.js | Node.js web server |
| TypeScript | Type-safe code |
| OpenAI API | AI chatbot integration |
| Custom Fetchers | RSS, JSON, HTML-watch data fetching |
| File-based Cache | Data persistence |

---

## Data Sources

| Source | Type | Poll Interval |
|--------|------|---------------|
| FAA Temporary Flight Restrictions | JSON | 15 min |
| NWS Alerts - United States | JSON | 5 min |
| NWS Alerts - Puerto Rico | JSON | 5 min |
| NWS Alerts - Virgin Islands | JSON | 5 min |
| US State Department Travel Alerts | RSS | 30 min |
| UK FCDO - USA Travel Advice | HTML-watch | 60 min |
| Canada - USA Travel Advice | HTML-watch | 60 min |
| Canada - Puerto Rico Travel Advice | HTML-watch | 60 min |

---

## Features

### Dashboard & Filtering
- Interactive US map with state/territory selection
- Alert category color indicators on map states
- Hover tooltips showing alert details
- Quick filter buttons (TFRs, Weather, Puerto Rico, Virgin Islands, Travel)
- Source filtering dropdown
- Date range filtering (24h, 7d, 30d, 90d, all time)
- Text search across alerts
- Display limit controls (5, 10, 20, 50, show all)
- Active filter chips with removal
- "Show More" pagination
- "Remember my filters" option to save preferences across sessions

### Alert Cards
- Title with external link to source
- Source label and timestamp
- Summary text
- Tags/badges
- Share dropdown (X/Twitter, Facebook, LinkedIn, Copy Link)
- "Ask AI" button for instant explanation

### AI Chatbot
- Fixed "Help / Explain Alerts" button
- Explain specific alerts via "Ask AI" button
- Suggested prompts for common questions
- Markdown-formatted responses
- OpenAI-powered intelligent responses

### Map Features
- Zoomable and pannable US map
- State hover effects with color feedback
- Puerto Rico and Virgin Islands territory buttons
- Alert count badges per region
- Category color legend
- Quick share: screenshot map with copy to clipboard, download, or native share
- Click-to-scroll: clicking a region scrolls to the filtered alerts

### Pages
- Home/Dashboard
- Preparedness Tools
- SMS Alerts (enrollment information)
- About
- FAQs
- Terms of Use
- Privacy Policy
- Disclaimer

### SEO & AI Search Optimization
- Schema.org structured data (Organization, WebSite, CollectionPage, FAQPage)
- Open Graph meta tags
- Twitter Card meta tags
- Canonical URL

### UI/UX
- Dark/light theme toggle
- Skeleton loading states
- Fully responsive design
- Hero section with background image
- Sticky header navigation
- Footer with legal disclaimer

---

## External Integrations

| Service | Purpose |
|---------|---------|
| OpenAI | AI chat functionality |
| FAA | Flight restriction data |
| NWS (NOAA) | Weather alerts |
| US State Department | Travel advisories |
| UK FCDO | Foreign travel advice |
| Government of Canada | Travel advisories |

---

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/sources` | GET | Returns all sources with status |
| `/api/items` | GET | Returns normalized items (filterable by source and search) |
| `/api/refresh` | POST | Refresh sources (accepts sourceId and force options) |
| `/api/ai/chat` | POST | AI chatbot endpoint |

---

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

---

## Project Structure

```
├── client/src/
│   ├── pages/              # Page components
│   ├── components/         # Reusable components
│   ├── contexts/           # React contexts
│   ├── hooks/              # Custom hooks
│   └── lib/                # Utilities
├── server/
│   ├── routes.ts           # API endpoints
│   ├── fetchers.ts         # Data fetchers
│   ├── cache.ts            # Cache management
│   ├── aiChat.ts           # AI chat logic
│   └── sources.json        # Source configuration
├── shared/
│   └── schema.ts           # Shared types and schemas
└── data/
    └── cache.json          # Cached source data
```

---

## Disclaimer

Get US Alerts is an independent informational website and is not affiliated with or endorsed by any U.S. government agency. All alerts and advisories displayed on this site are sourced from official public government feeds and are provided for informational purposes only. For official instructions or emergency actions, always follow guidance from local, state, or federal authorities.

---

## Author

**Alva Cardona**

- Email: [aecardonac@gmail.com](mailto:aecardonac@gmail.com)
- LinkedIn: [linkedin.com/in/alvacardona](https://www.linkedin.com/in/alvacardona)
- Website: [alvacardona.com](https://www.alvacardona.com)

---

## License

All rights reserved.
