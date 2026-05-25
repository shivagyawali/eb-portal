import React from 'react';
import { 
  UserPlus, 
  UserMinus, 
  UserCog, 
  ArrowRight, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  FileText,
  History,
  Info
} from 'lucide-react';
import { cn } from '../lib/utils';

const recentRequests = [
  { id: 'REQ-2024-001', type: 'Addition', member: 'Johnathan Doe', date: 'Sep 12, 2023', status: 'APPROVED' },
  { id: 'REQ-2024-042', type: 'Deletion', member: 'Sarah Chen', date: 'Oct 01, 2023', status: 'PENDING' },
  { id: 'REQ-2023-118', type: 'Amendment', member: 'Michael Tan', date: 'Aug 15, 2023', status: 'REJECTED' },
];

export default function Endorsements() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Policy Endorsements</h1>
        <p className="text-slate-500 text-sm">Manage member additions, deletions, and policy amendments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Endorsement Wizard */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="font-bold text-slate-900">New Endorsement Request</h3>
              <p className="text-xs text-slate-500 mt-1">Select the type of change you wish to make to the policy.</p>
            </div>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <EndorsementTypeCard 
                icon={UserPlus} 
                title="Add Member" 
                description="Add a new employee or dependent to the policy." 
                color="text-emerald-600"
                bg="bg-emerald-50"
              />
              <EndorsementTypeCard 
                icon={UserMinus} 
                title="Delete Member" 
                description="Remove an existing member from the policy." 
                color="text-rose-600"
                bg="bg-rose-50"
              />
              <EndorsementTypeCard 
                icon={UserCog} 
                title="Amend Member" 
                description="Update details for an existing member." 
                color="text-blue-600"
                bg="bg-blue-50"
              />
            </div>
            <div className="p-6 bg-slate-50 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-slate-500">
                  <Info size={16} />
                  <span className="text-xs font-medium">Bulk endorsements can be uploaded via CSV in the Employees section.</span>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-all">
                  Next Step <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Recent Requests */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900 flex items-center gap-2">
                <History size={18} className="text-slate-400" /> Recent Requests
              </h3>
              <button className="text-xs font-bold text-primary hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                    <th className="px-6 py-4">Request ID</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Member</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-sm font-semibold text-primary">{req.id}</td>
                      <td className="px-6 py-4 text-sm font-medium text-slate-700">{req.type}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">{req.member}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{req.date}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-wider",
                          req.status === 'APPROVED' ? "bg-emerald-100 text-emerald-700" :
                          req.status === 'PENDING' ? "bg-amber-100 text-amber-700" :
                          "bg-rose-100 text-rose-700"
                        )}>
                          {req.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button className="text-slate-400 hover:text-slate-600">
                          <FileText size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
            <h3 className="font-bold text-slate-900 mb-4">Premium Impact</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-sm text-slate-500">Current Monthly Premium</span>
                <span className="text-sm font-bold text-slate-900">RM 45,200.00</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-sm text-slate-500">Pending Additions</span>
                <span className="text-sm font-bold text-emerald-600">+ RM 1,200.00</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-100">
                <span className="text-sm text-slate-500">Pending Deletions</span>
                <span className="text-sm font-bold text-rose-600">- RM 450.00</span>
              </div>
              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-slate-900">Projected Premium</span>
                <span className="text-lg font-black text-primary">RM 45,950.00</span>
              </div>
            </div>
            <div className="mt-6 p-4 bg-amber-50 rounded-lg border border-amber-100 flex gap-3">
              <AlertCircle size={18} className="text-amber-600 shrink-0" />
              <p className="text-[10px] text-amber-700 leading-relaxed">
                Premium impact is estimated based on pro-rated calculations from the effective date. Final amounts may vary on the next invoice.
              </p>
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl p-6 text-white shadow-xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 size={18} className="text-emerald-400" /> Endorsement SLA
            </h3>
            <div className="space-y-4">
              <SlaItem label="Addition Requests" time="24-48 Hours" />
              <SlaItem label="Deletion Requests" time="24 Hours" />
              <SlaItem label="Amendment Requests" time="48-72 Hours" />
            </div>
            <button className="w-full mt-6 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold transition-colors">
              View SLA Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function EndorsementTypeCard({ icon: Icon, title, description, color, bg }: any) {
  return (
    <button className="flex flex-col items-center text-center p-6 rounded-xl border border-slate-100 hover:border-primary/30 hover:bg-primary/5 transition-all group">
      <div className={cn("size-12 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", bg, color)}>
        <Icon size={24} />
      </div>
      <h4 className="font-bold text-slate-900 text-sm mb-2">{title}</h4>
      <p className="text-[10px] text-slate-500 leading-relaxed">{description}</p>
    </button>
  );
}

function SlaItem({ label, time }: any) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-xs text-white/60">{label}</span>
      <span className="text-xs font-bold text-white">{time}</span>
    </div>
  );
}
