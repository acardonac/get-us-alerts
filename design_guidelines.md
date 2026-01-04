# Get US Alerts - Design Guidelines

## Design Approach
**System-Based Design** using modern, clean principles adapted for data-intensive public safety monitoring. This dashboard prioritizes clarity, scannability, and rapid information processing while maintaining a professional, trustworthy appearance. The design balances utility with visual appeal for critical public safety information.

## Brand Identity
- **Name**: Get US Alerts
- **Purpose**: Real-time public safety monitoring for the United States, Puerto Rico, and USVI
- **Tone**: Authoritative, informative, accessible
- **Logo**: Custom wordmark logo displayed in header

## Color System

### Semantic Colors
- **Primary**: Brand color for main actions and highlights
- **Destructive**: Red tones for errors and critical alerts
- **Muted**: Subdued backgrounds for secondary information
- **Accent**: Highlight color for interactive states

### Alert Category Colors
- **Airspace (TFRs)**: Blue (`text-blue-600 dark:text-blue-400`)
- **Weather**: Amber (`text-amber-600 dark:text-amber-400`)
- **Travel**: Green (`text-green-600 dark:text-green-400`)
- **Public Safety**: Red (`text-red-600 dark:text-red-400`)
- **Critical**: Purple (`text-purple-600 dark:text-purple-400`)
- **Infrastructure**: Orange (`text-orange-600 dark:text-orange-400`)

### Status Colors
- **OK/Success**: Green accent
- **Error/Warning**: Red/amber
- **Information**: Blue
- **Inactive/Metadata**: Muted gray

## Typography System
- **Primary Font**: System fonts with Google Fonts fallbacks
- **Headings**: 
  - Hero title: 3xl/4xl, bold
  - Section headers: xl/2xl, semibold
  - Card titles: base/lg, medium
- **Body Text**: 
  - Primary content: sm/base, regular
  - Metadata/timestamps: xs, regular, muted
- **Line Height**: Use `leading-relaxed` for readability

## Layout & Spacing System

### Spacing Units
Consistently use Tailwind units: **2, 3, 4, 6, 8** (e.g., `p-4`, `gap-6`, `my-8`)

### Container Strategy
- Main container: `max-w-7xl mx-auto px-4 lg:px-8`
- Card grids: `grid gap-4 md:gap-6`
- Vertical rhythm: `space-y-6` between major sections

### Grid Layouts
- Source cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Category cards: `grid-cols-2 md:grid-cols-3 lg:grid-cols-6`
- Item feed: Single column for optimal reading
- Filters: Horizontal flex layout on desktop, stack on mobile

## Component Library

### Header
- Sticky positioning with backdrop blur
- Hamburger menu for navigation
- Logo (h-16) as home link
- Last refreshed timestamp
- Theme toggle button

### Hero Section
- Full-width background image with dark overlay
- Shield icon for brand identity
- Headline and descriptive subtitle
- Light text over dark wash for readability

### Interactive Map
- SVG US map using react-simple-maps
- State hover effects with color feedback
- Alert category indicators (colored dots) on states
- Territory buttons for PR and VI with alert badges
- Tooltips showing state name and active alert categories
- Zoom and pan controls
- Category color legend

### Source Cards
- Header: Source label + status badge (OK/Error)
- Body: Description, type badge, last fetch timestamp
- Footer: Change count badge + refresh button
- Distinct visual treatment with Card component

### Item Feed Cards
- Title as prominent clickable link with external link icon
- Source label + formatted timestamp
- Summary text with `line-clamp-3`
- Tags as secondary badges
- Share dropdown (X, Facebook, LinkedIn, Copy)
- "Ask AI" button for explanations
- Hover elevation effect

### Filter Controls
- Source dropdown select
- Category dropdown select
- Date range dropdown (24h, 7d, 30d, 90d, all)
- Search input with icon
- Display limit controls (5, 10, 20, 50, all)
- Active filter chips with removal
- Quick filter buttons with icons

### AI Chat Drawer
- Fixed button at bottom-right (no bottom margin, flat bottom edge)
- Sheet/drawer slide-in from right
- Message bubbles with user/assistant styling
- Markdown rendering for assistant messages
- Suggested prompts as clickable badges
- Informational disclaimer banner

### Buttons
- **Primary**: Solid treatment for main actions
- **Secondary**: Outlined treatment for secondary actions
- **Ghost**: Minimal style for inline/icon actions
- **Icon Buttons**: Use `size="icon"` variant
- Built-in hover/active elevation states

### Badges
- **Default**: Primary colored for key information
- **Secondary**: Muted for tags and metadata
- **Destructive**: Red for alerts and counts
- **Outline**: Bordered style for filters

## Visual Hierarchy & Information Architecture

### Page Structure (top to bottom)
1. Sticky header with navigation, logo, theme toggle
2. Hero section with title and description
3. Alert category cards (clickable quick filters)
4. Interactive US map with filters
5. Data sources grid (status overview)
6. Filter controls and active filters
7. Items feed with pagination
8. Footer with links and disclaimer

### Emphasis Strategy
- Critical states (errors, alerts): High contrast, destructive colors
- Timestamps/metadata: Muted treatment
- Interactive elements: Clear affordances with hover states
- Data hierarchy: Bold for labels, regular for values

## Data Presentation Patterns

### Timestamps
- Relative format for recent: "2 minutes ago"
- Absolute format with time: "Jan 3, 2025 at 2:45 PM"
- Muted styling for timestamps

### Status Communication
- Green for healthy/OK states
- Red/amber for errors/warnings
- Blue for information
- Gray for inactive/metadata

### Alert Counts
- Destructive badges with count numbers
- "99+" for counts over 99
- Positioned as overlay badges on map elements

## Interactive States

### Hover Effects
- Use `hover-elevate` utility class for subtle elevation
- Color feedback on map states
- Opacity transitions on links

### Active/Selected States
- Primary background for selected items
- Toggle states using `toggle-elevate` / `toggle-elevated`

### Loading States
- Skeleton components for loading content
- Spinner icons for refresh actions
- Disabled state on buttons during loading

## Accessibility Standards
- High contrast text (minimum 4.5:1 ratio)
- Semantic HTML with proper heading hierarchy
- ARIA labels for status indicators and icon buttons
- Focus indicators on all interactive elements
- Keyboard navigation support
- Screen reader friendly content

## Dark Mode Support
- Full dark mode via class toggle
- All colors adapt using CSS variables
- `dark:` variants for custom colors
- Prose styling with `prose-invert` for markdown

## Responsive Design
- Mobile-first approach
- Cards stack vertically on small screens
- Navigation collapses to hamburger menu
- Touch-friendly tap targets (minimum 44px)
- Map maintains aspect ratio on resize

## Footer
- Border-top separator
- Navigation links centered
- Legal disclaimer text
- Extra bottom padding to clear fixed chat button

## Critical Design Constraints
- **No emojis** - Use icons from Lucide or React Icons
- **Minimal animations** - Only subtle transitions
- **Maximum information density** while maintaining scannability
- **Mobile-responsive** - All features work on mobile
- **Consistent spacing** - Use defined spacing units
- **Built-in component interactions** - Don't override Button/Badge hover states

This design prioritizes **rapid information consumption**, **reliable status monitoring**, and **accessibility** while maintaining a professional, trustworthy appearance appropriate for a public safety monitoring tool.
