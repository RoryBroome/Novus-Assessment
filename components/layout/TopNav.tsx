"use client";

import { Search, Bell } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface TopNavProps {
  title?: string;
}

export function TopNav({ title }: TopNavProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/prospects?search=${encodeURIComponent(query.trim())}`);
    }
  }

  return (
    <header className="h-14 border-b border-slate-200 bg-white flex items-center px-6 gap-4 shrink-0">
      {title && (
        <h1 className="text-sm font-semibold text-slate-900 mr-2 hidden sm:block">{title}</h1>
      )}
      <form onSubmit={handleSearch} className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search prospects, companies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 text-sm rounded-lg border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-300 text-slate-800 placeholder:text-slate-400 transition"
          />
        </div>
      </form>
      <div className="flex items-center gap-2 ml-auto">
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 transition">
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-red-500" />
        </button>
        <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center text-white text-xs font-semibold">
          N
        </div>
      </div>
    </header>
  );
}
