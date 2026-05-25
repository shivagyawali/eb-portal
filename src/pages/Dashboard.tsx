import React from 'react';
import { 
  Users, 
  TrendingUp, 
  Clock, 
  DollarSign, 
  UserPlus, 
  UserMinus, 
  Download, 
  FileEdit, 
  Receipt, 
  MessageSquare,
  CheckCircle2,
  Info,
  Mail
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useToast } from '../components/Toast';

const data = [
  { name: 'Medical', value: 12000, color: '#007f80' },
  { name: 'Dental', value: 8000, color: '#007f8066' },
  { name: 'Vision', value: 16000, color: '#007f80cc' },
  { name: 'Life', value: 10000, color: '#007f804d' },
  { name: 'Disability', value: 14000, color: '#007f80' },
];

export default function Dashboard() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'add':
        navigate('/employees');
        break;
      case 'export':
        showToast('Exporting employee list...');
        break;
      case 'invoice':
        navigate('/billing');
        break;
      case 'advisor':
        showToast('Connecting to your advisor...');
        break;
      default:
        showToast(`Action "${action}" triggered.`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dashboard Overview</h2>
          <p className="text-sm text-slate-500">Welcome back, Alex. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => handleQuickAction('upload')}
            className="bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-sm"
          >
            <Download size={16} /> Upload List
          </button>
          <button 
            onClick={() => navigate('/employees')}
            className="bg-primary text-white hover:bg-primary/90 px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-lg shadow-primary/20"
          >
            <UserPlus size={16} /> Add Employee
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard 
          title="Active Employees" 
          value="1,240" 
          trend="+2.4%" 
          trendType="positive" 
          icon={Users} 
          iconBg="bg-blue-50" 
          iconColor="text-blue-600" 
        />
        <KpiCard 
          title="Monthly Premium" 
          value="RM 45,200" 
          trend="Static" 
          trendType="neutral" 
          icon={DollarSign} 
          iconBg="bg-emerald-50" 
          iconColor="text-emerald-600" 
        />
        <KpiCard 
          title="Pending Endorsements" 
          value="8" 
          trend="Urgent" 
          trendType="negative" 
          icon={Clock} 
          iconBg="bg-amber-50" 
          iconColor="text-amber-600" 
        />
        <KpiCard 
          title="Refunds Pending" 
          value="RM 12,450" 
          trend="Processing" 
          trendType="neutral" 
          icon={TrendingUp} 
          iconBg="bg-purple-50" 
          iconColor="text-purple-600" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Card */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Premium Distribution</h3>
              <button className="text-primary text-xs font-bold hover:underline">View Detailed Report</button>
            </div>
            <div className="p-6 h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis 
                    dataKey="name" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#94a3b8' }} 
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <h3 className="font-bold text-slate-900 mb-6">Quick Actions</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <QuickActionButton onClick={() => handleQuickAction('add')} icon={UserPlus} label="New Addition" />
              <QuickActionButton onClick={() => handleQuickAction('delete')} icon={UserMinus} label="Request Deletion" color="text-red-500" />
              <QuickActionButton onClick={() => handleQuickAction('export')} icon={Download} label="Export Active List" />
              <QuickActionButton onClick={() => handleQuickAction('update')} icon={FileEdit} label="Update Policy" />
              <QuickActionButton onClick={() => handleQuickAction('invoice')} icon={Receipt} label="Invoice History" />
              <QuickActionButton onClick={() => handleQuickAction('advisor')} icon={MessageSquare} label="Contact Advisor" />
            </div>
          </div>
        </div>

        {/* Sidebar Widgets */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-900">Recent Activity</h3>
              <button className="text-slate-400 hover:text-slate-600">
                <TrendingUp size={16} />
              </button>
            </div>
            <div className="space-y-6">
              <ActivityItem 
                icon={CheckCircle2} 
                iconColor="text-emerald-600" 
                iconBg="bg-emerald-50" 
                title="Policy Endorsement #E2490 Approved" 
                time="20 minutes ago" 
                source="System" 
                isLast={false}
              />
              <ActivityItem 
                icon={UserPlus} 
                iconColor="text-blue-600" 
                iconBg="bg-blue-50" 
                title="12 New Employees Added" 
                time="2 hours ago" 
                source="Bulk Upload" 
                isLast={false}
              />
              <ActivityItem 
                icon={Info} 
                iconColor="text-amber-600" 
                iconBg="bg-amber-50" 
                title="Billing Discrepancy Flagged" 
                time="5 hours ago" 
                source="Finance Bot" 
                isLast={false}
              />
              <ActivityItem 
                icon={Mail} 
                iconColor="text-primary" 
                iconBg="bg-primary/10" 
                title="Renewal Quote Received" 
                time="Yesterday" 
                source="Carrier" 
                isLast={true}
              />
            </div>
            <button className="w-full mt-8 py-2 text-xs font-bold text-primary hover:bg-primary/5 rounded-lg border border-primary/10 transition-colors">
              View Full History
            </button>
          </div>

          {/* Renewal Widget */}
          <div className="bg-primary rounded-xl p-6 shadow-lg shadow-primary/20 relative overflow-hidden text-white">
            <div className="relative z-10">
              <h3 className="font-bold mb-2">Policy Renewal</h3>
              <p className="text-xs text-white/70 mb-4">Your current health coverage expires in 45 days.</p>
              <div className="w-full bg-white/20 h-2 rounded-full mb-6">
                <div className="bg-white h-2 rounded-full w-4/5"></div>
              </div>
              <button className="w-full py-2 bg-white text-primary rounded-lg text-xs font-bold hover:bg-white/90 transition-colors">
                Start Renewal Review
              </button>
            </div>
            <CheckCircle2 className="absolute right-[-20px] bottom-[-20px] opacity-10 size-32" />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ title, value, trend, trendType, icon: Icon, iconBg, iconColor }: any) {
  return (
    <motion.div 
      whileHover={{ y: -4 }}
      className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transition-shadow"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={cn("p-2 rounded-lg", iconBg, iconColor)}>
          <Icon size={20} />
        </div>
        <span className={cn(
          "text-[10px] font-bold px-2 py-0.5 rounded-full",
          trendType === 'positive' ? "text-green-600 bg-green-50" : 
          trendType === 'negative' ? "text-red-600 bg-red-50" : 
          "text-slate-400 bg-slate-50"
        )}>
          {trend}
        </span>
      </div>
      <p className="text-sm font-medium text-slate-500">{title}</p>
      <p className="text-2xl font-bold mt-1 text-slate-900">{value}</p>
    </motion.div>
  );
}

function QuickActionButton({ icon: Icon, label, onClick, color = "text-primary" }: any) {
  return (
    <button 
      onClick={onClick}
      className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-dashed border-slate-100 hover:border-primary/30 hover:bg-primary/5 transition-all group w-full"
    >
      <Icon className={cn("mb-2 group-hover:scale-110 transition-transform", color)} size={24} />
      <span className="text-[10px] font-bold text-slate-700">{label}</span>
    </button>
  );
}

function ActivityItem({ icon: Icon, iconColor, iconBg, title, time, source, isLast }: any) {
  return (
    <div className="flex gap-4 relative">
      {!isLast && <div className="absolute left-[15px] top-8 bottom-[-24px] w-px bg-slate-100"></div>}
      <div className={cn("size-8 rounded-full flex items-center justify-center shrink-0 z-10", iconBg, iconColor)}>
        <Icon size={16} />
      </div>
      <div className="flex-1 pt-1">
        <p className="text-xs font-semibold text-slate-800 leading-tight">{title}</p>
        <p className="text-[10px] text-slate-400 mt-1">{time} • {source}</p>
      </div>
    </div>
  );
}
