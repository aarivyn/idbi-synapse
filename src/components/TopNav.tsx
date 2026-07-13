"use client";
import React from "react";
import { Search, Bell, Bot, Settings, User } from "lucide-react";

export const TopNav: React.FC = () => {
  return (
    <header className="flex items-center justify-between bg-card dark:bg-card-dark px-4 py-2 border-b border-border shadow-soft">
      <div className="flex items-center space-x-2">
        <button className="p-1 rounded hover:bg-muted">
          <Search size={20} />
        </button>
        <input
          type="text"
          placeholder="Search…"
          className="ml-2 rounded border border-border bg-background dark:bg-background-dark text-foreground px-2 py-1 focus:outline-none"
        />
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-1 rounded hover:bg-muted">
          <Bell size={20} />
        </button>
        <button className="p-1 rounded hover:bg-muted">
          <Bot size={20} />
        </button>
        <button className="p-1 rounded hover:bg-muted">
          <Settings size={20} />
        </button>
        <div className="flex items-center space-x-2">
          <User size={20} />
          <span className="text-sm font-medium">Admin</span>
        </div>
      </div>
    </header>
  );
};
