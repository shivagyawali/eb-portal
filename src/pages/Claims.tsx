import React from 'react';
import { 
  Activity, 
  Clock, 
  ThumbsUp, 
  AlertCircle, 
  Search, 
  Filter, 
  ChevronDown,
  ArrowUpRight,
  CheckCircle2
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip as RechartsTooltip,
  Legend
} from 'recharts';
import { cn } from '../lib/utils';

const pieData = [
  { name: 'Approved', value: 65, color: '#007f80' },
  { name: 'Pending', value: 20, color: '#007f8066' },
  { name: 'Rejected', value: 10, color: '#f43f5e' },
  { name: 'In Review', value: 5, color: '#f59e0b' },
];

const recentClaims = [
  { id: 'CLM-9921', member: 'Johnathan Doe', type: 'Outpatient', amount: 'RM 120.00', date: 'Sep 12, 2023', status: 'Approved' },
  { id: 'CLM-9925', member: 'Sarah Chen', type: 'Inpatient', amount: 'RM 4,500.00', date: 'Oct 01, 2023', status: 'Pending' },
  { id: 'CLM-9882', member: 'Michael Tan', type: 'Dental', amount: 'RM 250.00', date: 'Aug 15, 2023', status: 'Approved' },
  { id: 'CLM-9854', member: 'Lisa Wong', type: 'Vision', amount: 'RM 180.00', date: 'Jul 12, 2023', status: 'Approved' },
];

export default function Claims() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Claims & Experience</h1>
        <p className="text-slate-500 text-sm">Monitor claim trends, service levels, and employee satisfaction.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ServiceKpiCard 
          label="Avg. Claim TAT" 
          value="2.4 Days" 
          sub="Industry Avg: 4.5 Days" 
          icon={Clock} 
          color="text-emerald-600" 
          bg="bg-emerald-50"
        />
        <ServiceKpiCard 
          label="Satisfaction Score" 
          value="4.8/5.0" 
          sub="Based on 450 reviews" 
          icon={ThumbsUp} 
          color="text-blue-600" 
          bg="bg-blue-50"
        />
        <ServiceKpiCard 
          label="Claim Rejection Rate" 
          value="3.2%" 
          sub="Down 1.5% from Q3" 
          icon={AlertCircle} 
          color="text-rose-600" 
          bg="bg-rose-50"
        />
        <ServiceKpiCard 
          label="Total Claims MTD" 
          value="142" 
          sub="RM 24,500 total value" 
          icon={Activity} 
          color="text-primary" 
          bg="bg-primary/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Claims Distribution */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h3 className="font-bold text-slate-900 mb-6">Claims Status Distribution</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip />
                <Legend verticalAlign="bottom" height={36} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-900">SLA Compliance</span>
              <span className="text-xs font-black text-emerald-600">98.5%</span>
            </div>
            <div className="w-full bg-white h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full w-[98.5%]"></div>
            </div>
          </div>
        </div>

        {/* Recent Claims Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Recent Claims Activity</h3>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                <input 
                  className="pl-9 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-xs w-48 focus:ring-2 focus:ring-primary/20" 
                  placeholder="Search claim ID..." 
                  type="text"
                />
              </div>
              <button className="p-1.5 bg-slate-50 text-slate-500 rounded-lg border border-slate-200 hover:bg-slate-100">
                <Filter size={14} />
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Claim ID</th>
                  <th className="px-6 py-4">Member</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Amount</th>
                  <th className="px-6 py-4">Date</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {recentClaims.map((claim) => (
                  <tr key={claim.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-semibold text-primary">{claim.id}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-700">{claim.member}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{claim.type}</td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{claim.amount}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">{claim.date}</td>
                    <td className="px-6 py-4">
                      <span className={cn(
                        "px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-wider",
                        claim.status === 'Approved' ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
                      )}>
                        {claim.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                        <ArrowUpRight size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center">
            <button className="text-xs font-bold text-primary hover:underline">View All Claims History</button>
          </div>
        </div>
      </div>

      {/* Service Experience Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-black mb-4">SLA Tracker</h3>
            <div className="space-y-6">
              <SlaProgress label="Outpatient Claims (24h)" percent={99} />
              <SlaProgress label="Inpatient Guarantee Letters (2h)" percent={95} />
              <SlaProgress label="Endorsement Processing (48h)" percent={88} />
            </div>
          </div>
          <CheckCircle2 className="absolute right-[-20px] bottom-[-20px] opacity-10 size-48" />
        </div>
        <div className="bg-primary rounded-2xl p-8 text-white shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-xl font-black mb-2">Service Experience</h3>
            <p className="text-sm text-white/70 mb-6">How are your employees feeling about their benefits?</p>
            <div className="flex items-center gap-4 mb-8">
              <div className="text-5xl font-black">4.8</div>
              <div className="flex flex-col">
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map(i => <Activity key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-xs font-bold text-white/60 mt-1">Excellent (450 reviews)</span>
              </div>
            </div>
          </div>
          <button className="w-full py-3 bg-white text-primary rounded-xl font-bold text-sm hover:bg-white/90 transition-colors">
            Download Experience Report
          </button>
        </div>
      </div>
    </div>
  );
}

function ServiceKpiCard({ label, value, sub, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className={cn("size-10 rounded-xl flex items-center justify-center mb-4", bg, color)}>
        <Icon size={20} />
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
      <p className="text-[10px] text-slate-400 mt-1">{sub}</p>
    </div>
  );
}

function SlaProgress({ label, percent }: any) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="text-xs font-bold text-white/80">{label}</span>
        <span className="text-xs font-black text-emerald-400">{percent}%</span>
      </div>
      <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
        <div className="bg-emerald-400 h-full" style={{ width: `${percent}%` }}></div>
      </div>
    </div>
  );
}
