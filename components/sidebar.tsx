'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Receipt,
  Truck,
  PackagePlus,
  Boxes,
  Users,
  BarChart3,
  Bell,
  Settings,
  ChevronLeft,
} from 'lucide-react';

const navItems = [
  { label: 'Overview', href: '/', icon: LayoutDashboard },
  { label: 'Transaksi', href: '/transaksi', icon: Receipt },
  { label: 'Tracking Barang', href: '/tracking', icon: Truck },
  { label: 'Request Barang', href: '/request', icon: PackagePlus },
  { label: 'Inventory', href: '/inventory', icon: Boxes },
  { label: 'User Management', href: '/users', icon: Users },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Notifications', href: '/notifications', icon: Bell },
  { label: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className={`flex h-full flex-col border-r border-zinc-800 bg-zinc-900 transition-all duration-300 ${
        expanded ? 'w-56' : 'w-16'
      }`}
    >
      <div className="flex h-14 items-center justify-between border-b border-zinc-800 px-3">
        {expanded && <span className="text-sm font-bold text-zinc-100">Admin</span>}
        <button
          onClick={() => setExpanded(!expanded)}
          className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
        >
          <ChevronLeft className={`h-4 w-4 transition-transform ${expanded ? '' : 'rotate-180'}`} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-600/20 text-blue-500'
                  : 'text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100'
              }`}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {expanded && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
