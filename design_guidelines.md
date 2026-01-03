# Puerto Rico Risk Signals Dashboard - Design Guidelines

## Design Approach
**System-Based Design** using **Material Design** principles adapted for data-intensive monitoring. This dashboard prioritizes clarity, scannability, and rapid information processing over aesthetic experimentation. The design should feel authoritative and trustworthy for critical public safety information.

## Typography System
- **Primary Font**: Inter or Roboto (Google Fonts)
- **Headings**: 
  - Page title: 2xl/3xl, semibold
  - Section headers: xl, medium
  - Card titles: base/lg, medium
- **Body Text**: 
  - Primary content: sm, regular
  - Metadata/timestamps: xs, regular
  - Monospace for IDs/hashes: `font-mono text-xs`
- **Line Height**: Use `leading-relaxed` for readability in data-dense contexts

## Layout & Spacing System
**Spacing Units**: Consistently use Tailwind units of **2, 4, 6, and 8** (e.g., `p-4`, `gap-6`, `my-8`)

**Container Strategy**:
- Main container: `max-w-7xl mx-auto px-4 lg:px-8`
- Card grids: `grid gap-4 md:gap-6`
- Vertical rhythm: `space-y-6` between major sections

**Grid Layouts**:
- Source cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Item feed: Single column `max-w-4xl` for optimal reading
- Filters: Horizontal flex layout on desktop, stack on mobile

## Component Library

### Status Indicators
- **OK Status**: Small pill badge with solid treatment
- **Error Status**: Alert-style badge with icon
- **Change Counter**: Prominent badge showing numerical updates
- Use icon library (Heroicons) for status symbols: check-circle, exclamation-triangle, clock

### Source Cards
Structured data cards with:
- Header: Source label (semibold) + type badge
- Body: URL (truncated, monospace), last fetch timestamp
- Footer: Status badge + change count + refresh button
- Distinct visual treatment separating metadata from content
- Border treatment to define card boundaries clearly

### Item Feed Cards
Content-focused cards displaying:
- Title as prominent clickable link
- Source label + timestamp in muted smaller text
- Summary text with `line-clamp-3` for consistency
- Tag pills in horizontal scroll container
- Clear visual separation between items using borders/dividers

### Controls Section
Fixed header area containing:
- Dashboard title + explanatory subtitle
- "Refresh All (Force)" primary button (prominent)
- Filter controls in horizontal layout:
  - Source dropdown (full list + "All Sources")
  - Search input with search icon
  - Apply button (secondary style)
- Responsive: Stack controls vertically on mobile

### Buttons
- **Primary**: Solid treatment for main actions (Refresh All)
- **Secondary**: Outlined treatment for per-source actions
- **Icon Buttons**: Minimal style for inline actions
- Consistent padding: `px-4 py-2` for standard buttons

## Visual Hierarchy & Information Architecture

**Page Structure** (top to bottom):
1. Header bar with title + global refresh (sticky on scroll)
2. Filter controls panel (generous padding for touch targets)
3. Source overview section (grid of source status cards)
4. Active filters display (dismissible chips showing current filters)
5. Items feed (scrollable list, lazy load if needed)

**Emphasis Strategy**:
- Critical states (errors, new changes): Use high contrast
- Timestamps/metadata: Muted treatment
- Interactive elements: Clear affordances with hover states
- Data hierarchy: Bold for labels, regular for values

## Data Presentation Patterns

**Timestamps**: Always display in readable format (e.g., "2 minutes ago" or "Jan 3, 2:45 PM")

**URLs**: Truncate long URLs with ellipsis, show on hover/focus

**Status Communication**:
- Green accent for healthy/ok states
- Red/amber for errors/warnings
- Blue for neutral information
- Gray for inactive/metadata

**Change Indicators**: Numerical badges with clear labeling ("12 changes since last fetch")

## Spacing & Density
- **Generous padding** in interactive areas (min `p-4` for cards)
- **Compact spacing** for metadata rows (`gap-2`)
- **Clear separation** between distinct data sections (`border-b` or `my-6`)
- **Touch-friendly**: Minimum 44px tap targets for buttons

## Accessibility Standards
- High contrast text (minimum 4.5:1 ratio)
- Semantic HTML with proper heading hierarchy
- ARIA labels for status indicators and icon buttons
- Focus indicators on all interactive elements
- Screen reader friendly timestamp formatting

## Critical Design Constraints
- **No hero images** - This is a utility dashboard, not marketing
- **Minimal animations** - Only subtle transitions on state changes
- **Maximum information density** while maintaining scannability
- **Mobile-responsive** - Cards stack, filters collapse
- **Print-friendly** - Data should be readable if printed

This design prioritizes **rapid information consumption** and **reliable status monitoring** over visual flourishes, appropriate for a public safety monitoring tool.