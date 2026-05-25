import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldPlus, MoreVertical } from 'lucide-react';
import { NAV_ITEMS, SECONDARY_NAV_ITEMS } from '../constants';
import { cn } from '../lib/utils';

export function Sidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="bg-primary size-10 rounded-lg flex items-center justify-center text-white">
          <ShieldPlus size={24} />
        </div>
        <div className="flex flex-col">
          <h1 className="text-lg font-bold leading-none text-primary">EB Portal</h1>
          <p className="text-[10px] text-primary/60 font-bold uppercase tracking-wider">HR/Admin Console</p>
        </div>
      </div>

      <nav className="flex-1 px-4 space-y-1 overflow-y-auto py-4">
        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors text-slate-600 hover:bg-slate-50",
                isActive && "bg-primary/10 text-primary border-r-4 border-primary rounded-r-none"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-primary" : "text-slate-400")} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 mt-4 border-t border-slate-100">
          {SECONDARY_NAV_ITEMS.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-colors text-slate-600 hover:bg-slate-50",
                  isActive && "bg-primary/10 text-primary border-r-4 border-primary rounded-r-none"
                )}
              >
                <item.icon size={20} className={cn(isActive ? "text-primary" : "text-slate-400")} />
                <span className="text-sm">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 p-2 bg-slate-50 rounded-xl">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcEyYT46Ui0oXvAsk39fQkAbaJBg9B9A3lK9vn2NmIVdaq8BKy8ZmGivgNFKKnMK7LonL0UnVlQB2vomEdtuuhqefVxKlkKRSImsL1J4AuTt_5j2C8wGat2z0SpBpPj_O1py9cXfrn2wRPGGUWcKCnVeLQIiRry7ade3-C6NNtKeKZwHdPoBzi9ffXNbjus_u1a9ReaWqQpzCvdcr8Z6wyzMFvmTJC_tvbT8RQZ3zrwfdPesdNVtsYWjCR5VE5RXelw6eKC8pNEw" 
            alt="Alex Johnson"
            className="size-8 rounded-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 overflow-hidden">
            <p className="text-xs font-bold truncate">Alex Johnson</p>
            <p className="text-[10px] text-slate-500 truncate">Senior HR Manager</p>
          </div>
          <button className="text-slate-400 hover:text-slate-600">
            <MoreVertical size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
