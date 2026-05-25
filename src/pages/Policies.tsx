import React from 'react';
import { 
  ShieldCheck, 
  Calendar, 
  Download, 
  ChevronRight, 
  Info,
  ExternalLink,
  CheckCircle2,
  Clock,
  AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const policies = [
  { 
    id: 'POL-GHS-2024-001', 
    name: 'Group Hospitalization & Surgical', 
    carrier: 'AIA Insurance', 
    status: 'ACTIVE', 
    effective: 'Jan 01, 2024', 
    expiry: 'Dec 31, 2024',
    members: 1240,
    premium: 'RM 28,500.00/mo'
  },
  { 
    id: 'POL-GPA-2024-005', 
    name: 'Group Personal Accident', 
    carrier: 'Allianz General', 
    status: 'ACTIVE', 
    effective: 'Jan 01, 2024', 
    expiry: 'Dec 31, 2024',
    members: 1240,
    premium: 'RM 8,200.00/mo'
  },
  { 
    id: 'POL-GTL-2024-012', 
    name: 'Group Term Life', 
    carrier: 'Great Eastern', 
    status: 'RENEWAL PENDING', 
    effective: 'Feb 01, 2024', 
    expiry: 'Jan 31, 2025',
    members: 1180,
    premium: 'RM 12,400.00/mo'
  },
];

export default function Policies() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Policies Overview</h1>
        <p className="text-slate-500 text-sm">Manage and review your organization's active insurance policies.</p>
      </div>

      {/* Policy Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {policies.map((policy) => (
          <div key={policy.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-shadow">
            <div className="p-6 bg-slate-50 border-b border-slate-100">
              <div className="flex justify-between items-start mb-4">
                <div className="bg-white p-2.5 rounded-xl shadow-sm border border-slate-100">
                  <ShieldCheck className="text-primary" size={24} />
                </div>
                <span className={cn(
                  "px-2.5 py-1 text-[9px] font-black rounded-full uppercase tracking-wider",
                  policy.status === 'ACTIVE' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                )}>
                  {policy.status}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900 leading-tight">{policy.name}</h3>
              <p className="text-xs text-slate-500 mt-1">{policy.carrier}</p>
            </div>
            <div className="p-6 flex-1 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <PolicyDetail label="Policy Number" value={policy.id} />
                <PolicyDetail label="Monthly Premium" value={policy.premium} />
                <PolicyDetail label="Effective Date" value={policy.effective} />
                <PolicyDetail label="Expiry Date" value={policy.expiry} />
              </div>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="size-6 rounded-full border-2 border-white bg-slate-200"></div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500">{policy.members} Members</span>
                </div>
                <button className="text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                  View Details <ChevronRight size={14} />
                </button>
              </div>
            </div>
            <div className="p-4 bg-slate-50/50 border-t border-slate-100 grid grid-cols-2 gap-2">
              <button className="flex items-center justify-center gap-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                <Download size={14} /> Schedule
              </button>
              <button className="flex items-center justify-center gap-2 py-2 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors">
                <ExternalLink size={14} /> Carrier Portal
              </button>
            </div>
          </div>
        ))}
        
        {/* Add New Policy Placeholder */}
        <button className="bg-white rounded-2xl border-2 border-dashed border-slate-200 p-8 flex flex-col items-center justify-center text-center group hover:border-primary/30 hover:bg-primary/5 transition-all">
          <div className="size-16 rounded-full bg-slate-50 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <ShieldCheck size={32} className="text-slate-300 group-hover:text-primary/40" />
          </div>
          <h3 className="font-bold text-slate-900 mb-2">Add New Policy</h3>
          <p className="text-xs text-slate-400 max-w-[200px]">Expand your coverage by adding a new insurance plan.</p>
        </button>
      </div>

      {/* Renewal Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
        <h3 className="text-xl font-black text-slate-900 mb-8">Renewal Roadmap</h3>
        <div className="relative">
          <div className="absolute left-4 top-0 bottom-0 w-1 bg-slate-100 rounded-full"></div>
          <div className="space-y-12">
            <TimelineItem 
              icon={Info} 
              iconBg="bg-blue-500" 
              title="Renewal Strategy Meeting" 
              date="Sep 15, 2024" 
              desc="Discuss utilization reports and coverage adjustments for the upcoming year."
              status="Upcoming"
            />
            <TimelineItem 
              icon={Clock} 
              iconBg="bg-amber-500" 
              title="Market Quotation Phase" 
              date="Oct 01, 2024" 
              desc="Requesting quotes from multiple carriers to ensure competitive pricing."
              status="Scheduled"
            />
            <TimelineItem 
              icon={CheckCircle2} 
              iconBg="bg-slate-300" 
              title="Policy Finalization" 
              date="Nov 15, 2024" 
              desc="Final selection of carrier and plan structure for 2025."
              status="Pending"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PolicyDetail({ label, value }: any) {
  return (
    <div>
      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-xs font-bold text-slate-800 mt-0.5">{value}</p>
    </div>
  );
}

function TimelineItem({ icon: Icon, iconBg, title, date, desc, status }: any) {
  return (
    <div className="relative pl-12">
      <div className={cn("absolute left-0 top-0 size-9 rounded-full flex items-center justify-center text-white shadow-lg", iconBg)}>
        <Icon size={18} />
      </div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
        <h4 className="font-bold text-slate-900">{title}</h4>
        <div className="flex items-center gap-3">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
            <Calendar size={14} /> {date}
          </span>
          <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-black uppercase tracking-wider">{status}</span>
        </div>
      </div>
      <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">{desc}</p>
    </div>
  );
}
