import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  PieChart as LucidePieChart, 
  BarChart3,
  Download,
  Calendar,
  ChevronDown,
  Info
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';
import { cn } from '../lib/utils';

const areaData = [
  { name: 'Jan', premium: 40000, claims: 24000 },
  { name: 'Feb', premium: 42000, claims: 28000 },
  { name: 'Mar', premium: 42000, claims: 32000 },
  { name: 'Apr', premium: 45000, claims: 30000 },
  { name: 'May', premium: 45000, claims: 35000 },
  { name: 'Jun', premium: 48000, claims: 38000 },
];

const donutData = [
  { name: 'Outpatient', value: 45, color: '#007f80' },
  { name: 'Inpatient', value: 35, color: '#007f80cc' },
  { name: 'Dental', value: 15, color: '#007f8066' },
  { name: 'Vision', value: 5, color: '#007f8033' },
];

const barData = [
  { name: 'Engineering', value: 85 },
  { name: 'Marketing', value: 62 },
  { name: 'Operations', value: 78 },
  { name: 'Sales', value: 92 },
  { name: 'HR', value: 45 },
];

export default function Analytics() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Cost Control & Analytics</h1>
          <p className="text-slate-500 text-sm">Deep dive into your organization's benefit utilization and financial performance.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all">
            <Calendar size={16} /> Last 6 Months <ChevronDown size={14} />
          </button>
          <button className="bg-primary text-white hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20">
            <Download size={16} /> Export Data
          </button>
        </div>
      </div>

      {/* Financial KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <FinancialKpi 
          label="Loss Ratio" 
          value="68.4%" 
          trend="-2.4%" 
          trendType="positive" 
          icon={Activity} 
          color="text-emerald-600" 
          bg="bg-emerald-50"
        />
        <FinancialKpi 
          label="Projected Premium" 
          value="RM 542K" 
          trend="+5.1%" 
          trendType="negative" 
          icon={DollarSign} 
          color="text-primary" 
          bg="bg-primary/10"
        />
        <FinancialKpi 
          label="Wellness Savings" 
          value="RM 12.4K" 
          trend="+12%" 
          trendType="positive" 
          icon={TrendingUp} 
          color="text-blue-600" 
          bg="bg-blue-50"
        />
        <FinancialKpi 
          label="Utilization Rate" 
          value="72.1%" 
          trend="Stable" 
          trendType="neutral" 
          icon={BarChart3} 
          color="text-amber-600" 
          bg="bg-amber-50"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Trend Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-900">Premium vs Claims Trend</h3>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-primary"></div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-3 rounded-full bg-slate-200"></div>
                <span className="text-[10px] font-bold text-slate-500 uppercase">Claims</span>
              </div>
            </div>
          </div>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorPremium" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#007f80" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#007f80" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} 
                  tickFormatter={(value) => `RM ${value/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="premium" stroke="#007f80" strokeWidth={3} fillOpacity={1} fill="url(#colorPremium)" />
                <Area type="monotone" dataKey="claims" stroke="#e2e8f0" strokeWidth={3} fill="transparent" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Breakdown */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
          <h3 className="font-bold text-slate-900 mb-6">Cost Breakdown by Type</h3>
          <div className="flex-1 min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3 mt-4">
            {donutData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="size-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                  <span className="text-xs font-medium text-slate-600">{item.name}</span>
                </div>
                <span className="text-xs font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Utilization by Department */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-8">Utilization by Department</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="name" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fontWeight: 600, fill: '#64748b' }} 
                />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="value" fill="#007f80" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Billing Reconciliation */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Billing Reconciliation</h3>
            <button className="text-xs font-bold text-primary hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Period</th>
                  <th className="px-6 py-4">Invoiced</th>
                  <th className="px-6 py-4">Expected</th>
                  <th className="px-6 py-4">Variance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <ReconRow period="Jun 2024" invoiced="RM 48,200" expected="RM 48,200" variance="0.00" status="matched" />
                <ReconRow period="May 2024" invoiced="RM 45,500" expected="RM 45,200" variance="+300.00" status="alert" />
                <ReconRow period="Apr 2024" invoiced="RM 45,200" expected="RM 45,200" variance="0.00" status="matched" />
                <ReconRow period="Mar 2024" invoiced="RM 42,000" expected="RM 42,450" variance="-450.00" status="alert" />
              </tbody>
            </table>
          </div>
          <div className="p-4 bg-amber-50 border-t border-amber-100 flex gap-3">
            <Info size={16} className="text-amber-600 shrink-0" />
            <p className="text-[10px] text-amber-700 leading-relaxed">
              Variances are typically due to pro-rated endorsements processed after the billing cutoff. Our system automatically reconciles these in the following cycle.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialKpi({ label, value, trend, trendType, icon: Icon, color, bg }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("size-10 rounded-xl flex items-center justify-center", bg, color)}>
          <Icon size={20} />
        </div>
        <div className={cn(
          "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
          trendType === 'positive' ? "bg-emerald-50 text-emerald-600" :
          trendType === 'negative' ? "bg-rose-50 text-rose-600" :
          "bg-slate-50 text-slate-400"
        )}>
          {trendType === 'positive' ? <TrendingDown size={10} /> : trendType === 'negative' ? <TrendingUp size={10} /> : null}
          {trend}
        </div>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-2xl font-black text-slate-900 mt-1">{value}</p>
    </div>
  );
}

function ReconRow({ period, invoiced, expected, variance, status }: any) {
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4 text-sm font-semibold text-slate-700">{period}</td>
      <td className="px-6 py-4 text-sm text-slate-600">{invoiced}</td>
      <td className="px-6 py-4 text-sm text-slate-600">{expected}</td>
      <td className="px-6 py-4">
        <span className={cn(
          "text-sm font-bold",
          status === 'matched' ? "text-emerald-600" : "text-amber-600"
        )}>
          {variance}
        </span>
      </td>
    </tr>
  );
}
