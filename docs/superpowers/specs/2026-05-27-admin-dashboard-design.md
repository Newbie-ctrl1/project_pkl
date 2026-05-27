
# Admin Analytics Dashboard — Design Spec

## Overview

Modern dark-mode analytics dashboard built with Next.js 16, React 19, Tailwind v4. All components generated via 21st.dev magic tool. Static mock data, no API integration.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS v4
- TypeScript
- Lucide icons (via magic components)
- 21st.dev magic tool for component generation

## Layout

```
┌──────────────────────────────────────────────┐
│  Top Bar (logo, search input, user avatar)   │
├──────────┬───────────────────────────────────┤
│          │  Stat Cards Row (4 KPIs)          │
│ Sidebar  ├───────────────────────────────────┤
│ (nav)    │  Main Content Area                │
│          │  ┌─────────────┬─────────────┐    │
│          │  │ Line Chart  │ Bar Chart   │    │
│          │  ├─────────────┴─────────────┤    │
│          │  │ Data Table (recent txns)  │    │
│          │  └─────────────────────────────┘   │
└──────────┴───────────────────────────────────┘
```

## File Structure

```
app/
  layout.tsx          — root layout (dark bg, font)
  page.tsx            — dashboard home
  globals.css         — Tailwind + dark theme vars
components/
  sidebar.tsx         — nav sidebar (client component)
  top-bar.tsx         — header bar
  stat-card.tsx       — KPI card
  chart-line.tsx      — line/area chart
  chart-bar.tsx       — bar chart
  data-table.tsx      — table component
lib/
  mock-data.ts        — static data for all components
```

## Components

### Sidebar
- Collapsible, icon-only by default, expands on hover
- Nav items: Dashboard, Analytics, Reports, Settings
- Active state highlight
- Client component (needs hover state)

### Top Bar
- Logo/title on left
- Search input (decorative, no function)
- User avatar + name on right

### Stat Cards (x4)
- Revenue, Users, Orders, Conversion Rate
- Each shows: value, delta %, trend indicator (up/down arrow)
- Magic-generated with dark theme styling

### Line Chart
- Revenue or traffic over time
- Area fill, gradient, smooth lines
- Static monthly data

### Bar Chart
- Category breakdown (e.g., by product or region)
- Grouped or stacked bars
- Static data

### Data Table
- Recent transactions/activity
- Columns: ID, Customer, Amount, Status, Date
- Status badges (completed, pending, failed)
- Static 10-row dataset

## Server vs Client Components

- `layout.tsx`, `page.tsx` — Server Components (default)
- `sidebar.tsx` — Client Component (hover interactions)
- `stat-card.tsx` — Server Component (static data)
- Charts — Client Component (need canvas/SVG rendering)
- `data-table.tsx` — Server Component (static data)

## Data

All mock data lives in `lib/mock-data.ts`. Pure static objects, no async fetching. Charts use arrays of `{ label, value }` objects. Table uses array of transaction objects.

## Dark Theme

- Background: `zinc-950` / `zinc-900`
- Cards: `zinc-800` with subtle border
- Text: `zinc-100` (primary), `zinc-400` (secondary)
- Accents: blue-500, emerald-500, rose-500 for status
- Gradient accents on stat cards

## Implementation Order

1. Install dependencies (lucide-react)
2. Generate sidebar component via magic
3. Generate top-bar component via magic
4. Generate stat-card component via magic
5. Generate chart-line component via magic
6. Generate chart-bar component via magic
7. Generate data-table component via magic
8. Create mock data file
9. Wire up layout and page
10. Test and iterate

## Out of Scope

- Real API/data integration
- Authentication
- Responsive mobile layout (desktop-first)
- Additional pages/routes
- Database connection
