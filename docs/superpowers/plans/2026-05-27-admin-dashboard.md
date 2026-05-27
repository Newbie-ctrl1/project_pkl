# Admin Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a multi-page dark-mode admin dashboard with sidebar navigation, stat cards, charts, data tables, and 9 route pages.

**Architecture:** Next.js App Router with nested routes. Sidebar + top-bar layout shell in root layout. Each page is a separate route under `app/`. All components generated via 21st.dev magic tool. Mock data in shared module.

**Tech Stack:** Next.js 16, React 19, Tailwind CSS v4, TypeScript, Lucide icons, 21st.dev magic

---

## Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Overview | Dashboard home with KPIs, charts, recent activity |
| `/transaksi` | Transaksi | Transaction list with filters |
| `/tracking` | Tracking Barang | Item tracking with status timeline |
| `/request` | Request Barang | Item request form + list |
| `/inventory` | Inventory | Stock levels, item grid |
| `/users` | User Management | User list, roles |
| `/reports` | Reports | Report generation, charts |
| `/notifications` | Notifications | Notification center |
| `/settings` | Settings | App settings form |

---

## File Map

| File | Role |
|------|------|
| `lib/mock-data.ts` | Static data for all pages |
| `components/sidebar.tsx` | Collapsible nav sidebar (client) |
| `components/top-bar.tsx` | Header bar with search + user |
| `components/stat-card.tsx` | KPI card with trend |
| `components/chart-line.tsx` | Line/area chart (client) |
| `components/chart-bar.tsx` | Bar chart (client) |
| `components/data-table.tsx` | Reusable data table |
| `app/layout.tsx` | Root layout with sidebar + top-bar |
| `app/page.tsx` | Overview dashboard |
| `app/transaksi/page.tsx` | Transactions page |
| `app/tracking/page.tsx` | Tracking page |
| `app/request/page.tsx` | Request page |
| `app/inventory/page.tsx` | Inventory page |
| `app/users/page.tsx` | User management page |
| `app/reports/page.tsx` | Reports page |
| `app/notifications/page.tsx` | Notifications page |
| `app/settings/page.tsx` | Settings page |
| `app/globals.css` | Dark theme CSS |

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
  { title: "Total Revenue", value: "$45,231.89", delta: "+20.1%", positive: true },
  { title: "Subscriptions", value: "+2,350", delta: "+180.1%", positive: true },
  { title: "Sales", value: "+12,234", delta: "+19%", positive: true },
  { title: "Active Now", value: "+573", delta: "-2.5%", positive: false },
];

export const lineChartData = [
  { label: "Jan", value: 4000 }, { label: "Feb", value: 3000 },
  { label: "Mar", value: 5000 }, { label: "Apr", value: 4500 },
  { label: "May", value: 6000 }, { label: "Jun", value: 5500 },
  { label: "Jul", value: 7000 }, { label: "Aug", value: 6500 },
  { label: "Sep", value: 8000 }, { label: "Oct", value: 7500 },
  { label: "Nov", value: 9000 }, { label: "Dec", value: 8500 },
];

export const barChartData = [
  { label: "Electronics", value: 4500 }, { label: "Clothing", value: 3200 },
  { label: "Home", value: 2800 }, { label: "Books", value: 1900 },
  { label: "Sports", value: 2400 }, { label: "Food", value: 3100 },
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

export const trackingItems = [
  { id: "TRK-001", item: "Laptop Dell XPS 15", from: "Gudang A", to: "Kantor Pusat", status: "in_transit", updatedAt: "2026-05-27 10:30" },
  { id: "TRK-002", item: "Printer HP LaserJet", from: "Supplier", to: "Gudang B", status: "delivered", updatedAt: "2026-05-26 14:00" },
  { id: "TRK-003", item: "Monitor LG 27\"", from: "Gudang A", to: "Cabang Surabaya", status: "pending", updatedAt: "2026-05-26 09:15" },
  { id: "TRK-004", item: "Keyboard Logitech", from: "Supplier", to: "Gudang A", status: "in_transit", updatedAt: "2026-05-25 16:45" },
  { id: "TRK-005", item: "Mouse Razer", from: "Gudang B", to: "Kantor Pusat", status: "delivered", updatedAt: "2026-05-25 11:20" },
];

export const requestItems = [
  { id: "REQ-001", requester: "Andi Pratama", item: "Laptop ASUS VivoBook", qty: 2, status: "approved", date: "2026-05-27" },
  { id: "REQ-002", requester: "Sari Dewi", item: "Printer Canon", qty: 1, status: "pending", date: "2026-05-26" },
  { id: "REQ-003", requester: "Budi Santoso", item: "Monitor Samsung 24\"", qty: 3, status: "rejected", date: "2026-05-25" },
  { id: "REQ-004", requester: "Maya Putri", item: "Keyboard Mechanical", qty: 5, status: "approved", date: "2026-05-24" },
  { id: "REQ-005", requester: "Rizki Ramadhan", item: "Mouse Wireless", qty: 10, status: "pending", date: "2026-05-23" },
];

export const inventoryItems = [
  { id: "INV-001", name: "Laptop Dell XPS 15", category: "Electronics", stock: 24, minStock: 10, status: "in_stock" },
  { id: "INV-002", name: "Printer HP LaserJet", category: "Electronics", stock: 8, minStock: 5, status: "in_stock" },
  { id: "INV-003", name: "Monitor LG 27\"", category: "Electronics", stock: 3, minStock: 5, status: "low_stock" },
  { id: "INV-004", name: "Keyboard Logitech K380", category: "Accessories", stock: 0, minStock: 15, status: "out_of_stock" },
  { id: "INV-005", name: "Mouse Razer DeathAdder", category: "Accessories", stock: 45, minStock: 20, status: "in_stock" },
  { id: "INV-006", name: "Webcam Logitech C920", category: "Electronics", stock: 12, minStock: 8, status: "in_stock" },
];

export const users = [
  { id: "USR-001", name: "Andi Pratama", email: "andi@example.com", role: "Admin", status: "active" },
  { id: "USR-002", name: "Sari Dewi", email: "sari@example.com", role: "Staff", status: "active" },
  { id: "USR-003", name: "Budi Santoso", email: "budi@example.com", role: "Staff", status: "inactive" },
  { id: "USR-004", name: "Maya Putri", email: "maya@example.com", role: "Manager", status: "active" },
  { id: "USR-005", name: "Rizki Ramadhan", email: "rizki@example.com", role: "Staff", status: "active" },
];

export const notifications = [
  { id: 1, title: "Stok menipis", message: "Monitor LG 27\" tersisa 3 unit", type: "warning", time: "5 menit lalu" },
  { id: 2, title: "Request disetujui", message: "Request REQ-001 telah disetujui", type: "success", time: "1 jam lalu" },
  { id: 3, title: "Barang tiba", message: "Printer HP LaserJet telah sampai di Gudang B", type: "info", time: "2 jam lalu" },
  { id: 4, title: "Stok habis", message: "Keyboard Logitech K380 stok habis", type: "error", time: "3 jam lalu" },
  { id: 5, title: "User baru", message: "Rizki Ramadhan telah terdaftar", type: "info", time: "5 jam lalu" },
];
```

- [ ] **Step 2: Commit**

```bash
git add lib/mock-data.ts
git commit -m "feat: add mock data for all dashboard pages"
```

---

### Task 3: Generate Sidebar Component

**Files:**
- Create: `components/sidebar.tsx`

- [ ] **Step 1: Generate sidebar via magic tool**

Call 21st.dev magic with: "dark sidebar navigation with icons, collapsible, hover expand, 9 menu items"

- [ ] **Step 2: Write generated code to `components/sidebar.tsx`**

Ensure:
- `'use client'` directive
- Nav items: Overview, Transaksi, Tracking Barang, Request Barang, Inventory, User Management, Reports, Notifications, Settings
- Icons: LayoutDashboard, Receipt, Truck, PackagePlus, Boxes, Users, BarChart3, Bell, Settings
- Uses `usePathname` from `next/navigation` for active state
- Collapsible: icon-only default, expand on hover
- Dark theme: zinc-900 bg, blue-500 active highlight

- [ ] **Step 3: Commit**

```bash
git add components/sidebar.tsx
git commit -m "feat: add collapsible sidebar with 9 nav items"
```

---

### Task 4: Generate Top Bar Component

**Files:**
- Create: `components/top-bar.tsx`

- [ ] **Step 1: Generate top bar via magic tool**

Call 21st.dev magic with: "dark top bar header with search input and user avatar"

- [ ] **Step 2: Write generated code to `components/top-bar.tsx`**

Ensure:
- Logo/title "Admin Panel" on left
- Search input (decorative)
- Notification bell icon + user avatar on right
- Dark theme: zinc-900 bg

- [ ] **Step 3: Commit**

```bash
git add components/top-bar.tsx
git commit -m "feat: add top bar with search and user info"
```

---

### Task 5: Generate Shared UI Components

**Files:**
- Create: `components/stat-card.tsx`
- Create: `components/chart-line.tsx`
- Create: `components/chart-bar.tsx`
- Create: `components/data-table.tsx`

- [ ] **Step 1: Generate stat card**

Call magic: "dark stat card KPI with value delta trend indicator"
Write to `components/stat-card.tsx`. Props: `title`, `value`, `delta`, `positive`.

- [ ] **Step 2: Generate line chart**

Call magic: "dark area chart line gradient monthly data"
Write to `components/chart-line.tsx`. `'use client'`. Props: `data: {label, value}[]`.

- [ ] **Step 3: Generate bar chart**

Call magic: "dark bar chart category breakdown vertical bars"
Write to `components/chart-bar.tsx`. `'use client'`. Props: `data: {label, value}[]`.

- [ ] **Step 4: Generate data table**

Call magic: "dark data table with status badges"
Write to `components/data-table.tsx`. Props: `columns`, `data`.

- [ ] **Step 5: Commit**

```bash
git add components/stat-card.tsx components/chart-line.tsx components/chart-bar.tsx components/data-table.tsx
git commit -m "feat: add shared UI components (stat card, charts, table)"
```

---

### Task 6: Update Layout and CSS

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`

- [ ] **Step 1: Update globals.css**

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

- [ ] **Step 2: Update layout.tsx**

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { TopBar } from "@/components/top-bar";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Dashboard administrasi",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="min-h-full bg-zinc-950 text-zinc-100">
        <div className="flex h-screen">
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <TopBar />
            <main className="flex-1 overflow-y-auto p-6">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add app/layout.tsx app/globals.css
git commit -m "feat: add dashboard layout shell with dark theme"
```

---

### Task 7: Overview Page

**Files:**
- Modify: `app/page.tsx`

- [ ] **Step 1: Wire up overview page**

```tsx
import { StatCard } from "@/components/stat-card";
import { LineChart } from "@/components/chart-line";
import { BarChart } from "@/components/chart-bar";
import { DataTable } from "@/components/data-table";
import { stats, lineChartData, barChartData, transactions } from "@/lib/mock-data";

const transactionColumns = [
  { key: "id", label: "ID" },
  { key: "customer", label: "Customer" },
  { key: "amount", label: "Amount" },
  { key: "status", label: "Status" },
  { key: "date", label: "Date" },
];

export default function OverviewPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>
      <DataTable columns={transactionColumns} data={transactions} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/page.tsx
git commit -m "feat: wire up overview dashboard page"
```

---

### Task 8: Transaksi Page

**Files:**
- Create: `app/transaksi/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { DataTable } from "@/components/data-table";
import { transactions } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID Transaksi" },
  { key: "customer", label: "Pelanggan" },
  { key: "amount", label: "Jumlah" },
  { key: "status", label: "Status" },
  { key: "date", label: "Tanggal" },
];

export default function TransaksiPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Transaksi</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Transaksi Baru
        </button>
      </div>
      <DataTable columns={columns} data={transactions} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/transaksi/page.tsx
git commit -m "feat: add transaksi page"
```

---

### Task 9: Tracking Barang Page

**Files:**
- Create: `app/tracking/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { DataTable } from "@/components/data-table";
import { trackingItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID" },
  { key: "item", label: "Barang" },
  { key: "from", label: "Dari" },
  { key: "to", label: "Tujuan" },
  { key: "status", label: "Status" },
  { key: "updatedAt", label: "Update Terakhir" },
];

export default function TrackingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Tracking Barang</h1>
      <DataTable columns={columns} data={trackingItems} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/tracking/page.tsx
git commit -m "feat: add tracking barang page"
```

---

### Task 10: Request Barang Page

**Files:**
- Create: `app/request/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { DataTable } from "@/components/data-table";
import { requestItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID Request" },
  { key: "requester", label: "Pemohon" },
  { key: "item", label: "Barang" },
  { key: "qty", label: "Jumlah" },
  { key: "status", label: "Status" },
  { key: "date", label: "Tanggal" },
];

export default function RequestPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Request Barang</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Buat Request
        </button>
      </div>
      <DataTable columns={columns} data={requestItems} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/request/page.tsx
git commit -m "feat: add request barang page"
```

---

### Task 11: Inventory Page

**Files:**
- Create: `app/inventory/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { StatCard } from "@/components/stat-card";
import { DataTable } from "@/components/data-table";
import { inventoryItems } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Nama Barang" },
  { key: "category", label: "Kategori" },
  { key: "stock", label: "Stok" },
  { key: "minStock", label: "Min Stok" },
  { key: "status", label: "Status" },
];

const inventoryStats = [
  { title: "Total Items", value: "6", delta: "+2", positive: true },
  { title: "In Stock", value: "4", delta: "", positive: true },
  { title: "Low Stock", value: "1", delta: "+1", positive: false },
  { title: "Out of Stock", value: "1", delta: "+1", positive: false },
];

export default function InventoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventory</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Tambah Barang
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {inventoryStats.map((stat) => <StatCard key={stat.title} {...stat} />)}
      </div>
      <DataTable columns={columns} data={inventoryItems} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/inventory/page.tsx
git commit -m "feat: add inventory page"
```

---

### Task 12: User Management Page

**Files:**
- Create: `app/users/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { DataTable } from "@/components/data-table";
import { users } from "@/lib/mock-data";

const columns = [
  { key: "id", label: "ID" },
  { key: "name", label: "Nama" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role" },
  { key: "status", label: "Status" },
];

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">User Management</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          + Tambah User
        </button>
      </div>
      <DataTable columns={columns} data={users} />
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/users/page.tsx
git commit -m "feat: add user management page"
```

---

### Task 13: Reports Page

**Files:**
- Create: `app/reports/page.tsx`

- [ ] **Step 1: Create page**

```tsx
import { LineChart } from "@/components/chart-line";
import { BarChart } from "@/components/chart-bar";
import { lineChartData, barChartData } from "@/lib/mock-data";

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Reports</h1>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium hover:bg-blue-700">
          Export PDF
        </button>
      </div>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <LineChart data={lineChartData} />
        <BarChart data={barChartData} />
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add app/reports/page.tsx
git commit -m "feat: add reports page"
```

---

### Task 14: Notifications Page

**Files:**
- Create: `app/notifications/page.tsx`

- [ ] **Step 1: Generate notification list via magic tool**

Call magic: "dark notification list with icons and type badges"

- [ ] **Step 2: Write to `app/notifications/page.tsx`**

```tsx
import { notifications } from "@/lib/mock-data";
import { AlertTriangle, CheckCircle, Info, XCircle } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  warning: <AlertTriangle className="h-5 w-5 text-amber-500" />,
  success: <CheckCircle className="h-5 w-5 text-emerald-500" />,
  info: <Info className="h-5 w-5 text-blue-500" />,
  error: <XCircle className="h-5 w-5 text-rose-500" />,
};

export default function NotificationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Notifications</h1>
      <div className="space-y-3">
        {notifications.map((n) => (
          <div key={n.id} className="flex items-start gap-4 rounded-lg border border-zinc-800 bg-zinc-900 p-4">
            {iconMap[n.type]}
            <div className="flex-1">
              <p className="font-medium text-zinc-100">{n.title}</p>
              <p className="text-sm text-zinc-400">{n.message}</p>
            </div>
            <span className="text-xs text-zinc-500">{n.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add app/notifications/page.tsx
git commit -m "feat: add notifications page"
```

---

### Task 15: Settings Page

**Files:**
- Create: `app/settings/page.tsx`

- [ ] **Step 1: Generate settings form via magic tool**

Call magic: "dark settings form with inputs toggles and save button"

- [ ] **Step 2: Write to `app/settings/page.tsx`**

```tsx
export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>
      <div className="max-w-2xl space-y-6">
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-semibold">Profile</h2>
          <div className="space-y-2">
            <label className="block text-sm text-zinc-400">Nama</label>
            <input type="text" defaultValue="Admin User" className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-100 focus:border-blue-500 focus:outline-none" />
          </div>
          <div className="space-y-2">
            <label className="block text-sm text-zinc-400">Email</label>
            <input type="email" defaultValue="admin@example.com" className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-zinc-100 focus:border-blue-500 focus:outline-none" />
          </div>
        </div>
        <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 space-y-4">
          <h2 className="text-lg font-semibold">Notifications</h2>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Email notifications</span>
            <button className="h-6 w-11 rounded-full bg-blue-600 relative"><span className="absolute left-6 top-0.5 h-5 w-5 rounded-full bg-white" /></button>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-zinc-300">Push notifications</span>
            <button className="h-6 w-11 rounded-full bg-zinc-700 relative"><span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white" /></button>
          </div>
        </div>
        <button className="rounded-lg bg-blue-600 px-6 py-2 text-sm font-medium hover:bg-blue-700">
          Simpan Perubahan
        </button>
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add app/settings/page.tsx
git commit -m "feat: add settings page"
```

---

### Task 16: Fix Component Exports and Build

**Files:**
- Any component files needing export fixes

- [ ] **Step 1: Ensure all components use named exports**

Check each file uses `export function ComponentName` not `export default`. Fix if needed.

- [ ] **Step 2: Run build**

```bash
npm run build
```

Expected: Build succeeds

- [ ] **Step 3: Fix any errors**

If build fails, fix import/export mismatches or TypeScript errors.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete multi-page admin dashboard"
```
