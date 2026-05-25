import React from 'react';
import { Search, Bell, HelpCircle, ChevronDown, Building2, ShieldCheck } from 'lucide-react';

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-6 flex-1">
        <div className="flex items-center gap-2 group cursor-pointer hover:bg-slate-50 p-1 rounded-lg transition-colors">
          <Building2 size={18} className="text-primary" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-none">Company</span>
            <span className="text-xs font-semibold flex items-center gap-1">Global Tech Inc. <ChevronDown size={12} /></span>
          </div>
        </div>
        <div className="h-8 w-px bg-slate-100"></div>
        <div className="flex items-center gap-2 group cursor-pointer hover:bg-slate-50 p-1 rounded-lg transition-colors">
          <ShieldCheck size={18} className="text-primary" />
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold leading-none">Policy</span>
            <span className="text-xs font-semibold flex items-center gap-1">Comprehensive Health Plan 2024 <ChevronDown size={12} /></span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden lg:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            className="pl-10 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400" 
            placeholder="Global Search..." 
            type="text"
          />
        </div>
        <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-50 relative text-slate-500">
          <Bell size={18} />
          <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-50 text-slate-500">
          <HelpCircle size={18} />
        </button>
      </div>
    </header>
  );
}
