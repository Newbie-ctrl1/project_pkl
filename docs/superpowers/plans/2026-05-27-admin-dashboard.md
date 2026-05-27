# Admin Analytics Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a dark-mode analytics dashboard with sidebar, stat cards, charts, and data table using 21st.dev magic-generated components.

**Architecture:** Single-page dashboard in Next.js App Router. Sidebar + top-bar layout shell wrapping stat cards, two charts, and a data table. All components generated via 21st.dev magic tool, adapted for dark theme. Mock data in a shared module.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, TypeScript, Lucide icons, 21st.dev magic

---

## File Map

| File | Role |
|------|------|
| `lib/mock-data.ts` | Static data for all dashboard components |
| `components/sidebar.tsx` | Collapsible nav sidebar (client component) |
| `components/top-bar.tsx` | Header bar with search and user info |
| `components/stat-card.tsx` | KPI card with value, delta, trend |
| `components/chart-line.tsx` | Line/area chart (client component) |
| `components/chart-bar.tsx` | Bar chart (client component) |
| `components/data-table.tsx` | Recent transactions table |
| `app/layout.tsx` | Root layout with sidebar + top-bar shell |
| `app/page.tsx` | Dashboard home page composing all components |
| `app/globals.css` | Dark theme CSS variables |

---

### Task 1: Install Dependencies

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Install lucide-react**

```bash
npm install lucide-react
```

- [ ] **Step 2: Verify installation**

```bash
npm ls lucide-react
```

Expected: lucide-react listed with version

- [ ] **Step 3: Commit**

```bash
git add package.json package-lock.json
git commit -m "deps: add lucide-react for dashboard icons"
```

---

### Task 2: Create Mock Data

**Files:**
- Create: `lib/mock-data.ts`

- [ ] **Step 1: Create mock data file**

```typescript
// lib/mock-data.ts

export const stats = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    delta: "+20.1%",
    positive: true,
  },
  {
    title: "Subscriptions",
    value: "+2,350",
    delta: "+180.1%",
    positive: true,
  },
  {
    title: "Sales",
    value: "+12,234",
    delta: "+19%",
    positive: true,
  },
  {
    title: "Active Now",
    value: "+573",
    delta: "-2.5%",
    positive: false,
  },
];

export const lineChartData = [
  { label: "Jan", value: 4000 },
  { label: "Feb", value: 3000 },
  { label: "Mar", value: 5000 },
  { label: "Apr", value: 4500 },
  { label: "May", value: 6000 },
  { label: "Jun", value: 5500 },
  { label: "Jul", value: 7000 },
  { label: "Aug", value: 6500 },
  { label: "Sep", value: 8000 },
  { label: "Oct", value: 7500 },
  { label: "Nov", value: 9000 },
  { label: "Dec", value: 8500 },
];

export const barChartData = [
  { label: "Electronics", value: 4500 },
  { label: "Clothing", value: 3200 },
  { label: "Home", value: 2800 },
  { label: "Books", value: 1900 },
  { label: "Sports", value: 2400 },
  { label: "Food", value: 3100 },
];

export const transactions = [
  { id: "TXN-001", customer: "Alice Johnson", amount: "$250.00", status: "completed", date: "2026-05-27" },
  { id: "TXN-002", customer: "Bob Smith", amount: "$120.50", status: "pending", date: "2026-05-26" },
  { id: "TXN-003", customer: "Carol White", amount: "$89.99", status: "completed", date: "2026-05-26" },
  { id: "TXN-004", customer: "David Brown", amount: "$340.00", status: "failed", date: "2026-05-25" },
  { id: "TXN-005", customer: "Eve Davis", amount: "$199.99", status: "completed", date: "2026-05-25" },
  { id: "TXN-006", customer: "Frank Miller", amount: "$75.00", status: "pending", date: "2026-05-24" },
  { id: "TXN-007", customer: "Grace Wilson", amount: "$420.00", status: "completed", date: "2026-05-24" },
  { id: "TXN-008", customer: "Henry Moore", amount: "$150.00", status: "completed", date: "2026-05-23" },
  { id: "TXN-009", customer: "Ivy Taylor", amount: "$95.50", status: "failed", date: "2026-05-23" },
  { id: "TXN-010", customer: "Jack Anderson", amount: "$280.00", status: "pending", date: "2026-05-22" },
];
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit lib/mock-data.ts
```

Expected: No errors

- [ ] **Step 3: Commit**

```bash
git add lib/mock-data.ts
git commit -m "feat: add mock data for dashboard components"
```

---

### Task 3: Generate Sidebar Component

**Files:**
- Create: `components/sidebar.tsx`

- [ ] **Step 1: Generate sidebar via magic tool**

Call the 21st.dev magic component builder with query: "dark sidebar navigation with icons, collapsible, hover expand"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/sidebar.tsx`. Ensure it has:
- `'use client'` directive at top
- Imports from `lucide-react` for nav icons (LayoutDashboard, BarChart3, FileText, Settings)
- Collapsible behavior (icon-only by default, expands on hover)
- Active state styling
- Dark theme colors (zinc-900 bg, zinc-100 text, blue-500 active)

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/sidebar.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/sidebar.tsx
git commit -m "feat: add collapsible sidebar navigation"
```

---

### Task 4: Generate Top Bar Component

**Files:**
- Create: `components/top-bar.tsx`

- [ ] **Step 1: Generate top bar via magic tool**

Call the 21st.dev magic component builder with query: "dark top bar header with search input and user avatar"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/top-bar.tsx`. Ensure it has:
- Logo/title on left ("Dashboard")
- Search input (decorative)
- User avatar circle + name on right
- Dark theme (zinc-900 bg, zinc-100 text)

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/top-bar.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/top-bar.tsx
git commit -m "feat: add top bar with search and user info"
```

---

### Task 5: Generate Stat Card Component

**Files:**
- Create: `components/stat-card.tsx`

- [ ] **Step 1: Generate stat card via magic tool**

Call the 21st.dev magic component builder with query: "dark stat card KPI with value delta trend indicator"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/stat-card.tsx`. Ensure it has:
- Props: `title`, `value`, `delta`, `positive` (boolean)
- Displays value prominently, delta with green/red color based on `positive`
- Trend arrow icon (ArrowUp/ArrowDown from lucide-react)
- Dark card style (zinc-800 bg, zinc-100 text, subtle border)

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/stat-card.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/stat-card.tsx
git commit -m "feat: add stat card component with trend indicators"
```

---

### Task 6: Generate Line Chart Component

**Files:**
- Create: `components/chart-line.tsx`

- [ ] **Step 1: Generate line chart via magic tool**

Call the 21st.dev magic component builder with query: "dark area chart line gradient monthly data"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/chart-line.tsx`. Ensure it has:
- `'use client'` directive
- Props: `data` array of `{ label: string, value: number }`
- SVG-based line/area chart with gradient fill
- Dark card container (zinc-800 bg)
- X-axis labels, smooth curves

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/chart-line.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/chart-line.tsx
git commit -m "feat: add line/area chart component"
```

---

### Task 7: Generate Bar Chart Component

**Files:**
- Create: `components/chart-bar.tsx`

- [ ] **Step 1: Generate bar chart via magic tool**

Call the 21st.dev magic component builder with query: "dark bar chart category breakdown vertical bars"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/chart-bar.tsx`. Ensure it has:
- `'use client'` directive
- Props: `data` array of `{ label: string, value: number }`
- SVG-based vertical bar chart
- Dark card container (zinc-800 bg)
- X-axis labels, hover states

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/chart-bar.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/chart-bar.tsx
git commit -m "feat: add bar chart component"
```

---

### Task 8: Generate Data Table Component

**Files:**
- Create: `components/data-table.tsx`

- [ ] **Step 1: Generate data table via magic tool**

Call the 21st.dev magic component builder with query: "dark data table transactions status badges"

- [ ] **Step 2: Write the generated component to file**

Write the magic-generated code to `components/data-table.tsx`. Ensure it has:
- Props: `data` array of `{ id, customer, amount, status, date }`
- Columns: ID, Customer, Amount, Status, Date
- Status badges: completed (emerald), pending (amber), failed (rose)
- Dark table style (zinc-800 rows, zinc-900 header)

- [ ] **Step 3: Verify TypeScript compiles**

```bash
npx tsc --noEmit components/data-table.tsx
```

Expected: No errors

- [ ] **Step 4: Commit**

```bash
git add components/data-table.tsx
git commit -m "feat: add data table with status badges"
```

---

### Task 9: Update Layout with Dashboard Shell

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Update globals.css for dark theme**

Replace `app/globals.css` content:

```css
@import "tailwindcss";

:root {
  --background: #09090b;
  --foreground: #fafafa;
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}

body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans), Arial, Helvetica, sans-serif;
}
```

- [ ] **Step 2: Update layout.tsx with dashboard shell**

Replace `app/layout.tsx` content:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Analytics dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full bg-zinc-950 text-zinc-100">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto p-6">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify build compiles**

```bash
npm run build
```

Expected: Build succeeds (or only warnings, no errors)

- [ ] **Step 4: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: add dashboard layout shell with dark theme"
```

---

### Task 10: Wire Up Dashboard Page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Create dashboard page**

Replace `app/page.tsx` content:

```tsx
import { StatCard } from "@/components/stat-card";
import { LineChart } from "@/components/chart-line";
import { BarChart } from "@/components/chart-bar";
import { DataTable } from "@/components/data-table";
import { stats, lineChartData, barChartData, transactions } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>

      {/* Data Table */}
      <DataTable data={transactions} />
    </div>
  );
}
```

- [ ] **Step 2: Adjust component imports/exports if needed**

Check each component file exports match the imports in `page.tsx`. Magic-generated components may use default exports — rename to named exports if needed:
- `export default function Sidebar` → `export function Sidebar`
- Same for all other components

- [ ] **Step 3: Verify build compiles**

```bash
npm run build
```

Expected: Build succeeds

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: wire up dashboard page with all components"
```

---

### Task 11: Verify and Polish

**Files:**
- Any component files that need fixes

- [ ] **Step 1: Start dev server and check in browser**

```bash
npm run dev
```

Open http://localhost:3000 in browser. Verify:
- Sidebar visible and collapsible
- Top bar with search and avatar
- 4 stat cards rendering with data
- Line chart and bar chart visible
- Data table with 10 rows and status badges
- Dark theme throughout

- [ ] **Step 2: Fix any rendering issues**

If any component fails to render, check browser console for errors and fix imports/props as needed.

- [ ] **Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete admin analytics dashboard"
```
