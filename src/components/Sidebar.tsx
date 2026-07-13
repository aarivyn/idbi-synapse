"use client";
import React, { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Home, BarChart, Users, LayoutPanelTop, Settings, LogOut } from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ReactNode;
}

const items: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: <Home size={20} /> },
  { href: "/dashboard/customer-360", label: "Customer 360", icon: <Users size={20} /> },
  { href: "/dashboard/analytics", label: "Analytics", icon: <BarChart size={20} /> },
  { href: "/dashboard/ai-copilot", label: "AI Copilot", icon: <LayoutPanelTop size={20} /> },
];

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`bg-card-light dark:bg-card-dark transition-width duration-300 h-screen flex flex-col ${collapsed ? "w-16" : "w-64"}`}
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && <span className="text-lg font-bold">IDBI Synapse</span>}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded hover:bg-muted"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>
      <nav className="flex-1 py-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-muted transition-colors ${collapsed ? "justify-center" : ""}`}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-border">
        <Link
          href="/settings"
          className={`flex items-center gap-3 ${collapsed ? "justify-center" : ""}`}
        >
          <Settings size={20} />
          {!collapsed && <span>Settings</span>}
        </Link>
        <button
          className="w-full flex items-center gap-3 mt-2 p-2 rounded-lg hover:bg-muted"
          onClick={() => {/* placeholder logout */}}
        >
          <LogOut size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};
