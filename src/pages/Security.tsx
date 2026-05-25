import React from 'react';
import { 
  ShieldCheck, 
  Lock, 
  Fingerprint, 
  Eye, 
  ShieldAlert, 
  FileCheck, 
  UserCheck, 
  History,
  MoreVertical,
  ChevronRight,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { cn } from '../lib/utils';

const auditLogs = [
  { id: 'AUD-9912', action: 'User Login', user: 'Alex Johnson', ip: '192.168.1.1', date: 'Sep 12, 2023 09:45 AM', status: 'SUCCESS' },
  { id: 'AUD-9915', action: 'Bulk Upload', user: 'Sarah Chen', ip: '192.168.1.42', date: 'Sep 12, 2023 10:12 AM', status: 'SUCCESS' },
  { id: 'AUD-9920', action: 'Policy Export', user: 'Alex Johnson', ip: '192.168.1.1', date: 'Sep 12, 2023 11:30 AM', status: 'SUCCESS' },
  { id: 'AUD-9928', action: 'MFA Disabled', user: 'Michael Tan', ip: '10.0.0.15', date: 'Sep 12, 2023 01:15 PM', status: 'WARNING' },
];

const users = [
  { name: 'Alex Johnson', role: 'Super Admin', status: 'Active', mfa: true },
  { name: 'Sarah Chen', role: 'HR Manager', status: 'Active', mfa: true },
  { name: 'Michael Tan', role: 'Finance Admin', status: 'Active', mfa: false },
  { name: 'Lisa Wong', role: 'HR Assistant', status: 'Active', mfa: true },
];

export default function Security() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Security & Access Control</h1>
        <p className="text-slate-500 text-sm">Monitor system security, manage user permissions, and audit system activities.</p>
      </div>

      {/* Security Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SecurityStatusCard 
          label="Encryption Status" 
          value="AES-256 Active" 
          icon={Lock} 
          color="text-emerald-600" 
          bg="bg-emerald-50"
          status="Secure"
        />
        <SecurityStatusCard 
          label="MFA Adoption" 
          value="92%" 
          icon={Fingerprint} 
          color="text-blue-600" 
          bg="bg-blue-50"
          status="Good"
        />
        <SecurityStatusCard 
          label="Last Pentest" 
          value="Aug 15, 2024" 
          icon={ShieldCheck} 
          color="text-primary" 
          bg="bg-primary/10"
          status="Passed"
        />
        <SecurityStatusCard 
          label="Open Vulnerabilities" 
          value="0" 
          icon={ShieldAlert} 
          color="text-slate-400" 
          bg="bg-slate-50"
          status="Clean"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Management */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <UserCheck size={18} className="text-slate-400" /> User Access Management
            </h3>
            <button className="text-xs font-bold text-primary hover:underline">Add New User</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">MFA Status</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((user) => (
                  <tr key={user.name} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="size-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-semibold text-slate-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{user.role}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1.5">
                        {user.mfa ? (
                          <CheckCircle2 size={14} className="text-emerald-500" />
                        ) : (
                          <AlertTriangle size={14} className="text-amber-500" />
                        )}
                        <span className={cn("text-xs font-medium", user.mfa ? "text-emerald-600" : "text-amber-600")}>
                          {user.mfa ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-[9px] font-black uppercase tracking-wider">
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-slate-600">
                        <MoreVertical size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Compliance Checklist */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
            <FileCheck size={18} className="text-slate-400" /> Compliance Checklist
          </h3>
          <div className="space-y-4">
            <ComplianceItem label="GDPR Data Processing" status="complete" />
            <ComplianceItem label="ISO 27001 Certification" status="complete" />
            <ComplianceItem label="SOC2 Type II Report" status="pending" />
            <ComplianceItem label="HIPAA Compliance" status="complete" />
            <ComplianceItem label="PDPA (Malaysia) Audit" status="complete" />
          </div>
          <button className="w-full mt-8 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors">
            Download Compliance Pack
          </button>
        </div>
      </div>

      {/* Audit Log */}
      <div className="bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h3 className="font-bold text-white flex items-center gap-2">
            <History size={18} className="text-slate-500" /> Immutable Audit Log
          </h3>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg transition-colors">
              Export CSV
            </button>
            <button className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white text-xs font-bold rounded-lg transition-colors">
              Verify Chain
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-white/5 text-slate-400 text-[10px] uppercase tracking-widest font-bold">
                <th className="px-6 py-4">Event ID</th>
                <th className="px-6 py-4">Action</th>
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4">Timestamp</th>
                <th className="px-6 py-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">{log.id}</td>
                  <td className="px-6 py-4 text-sm font-bold text-white">{log.action}</td>
                  <td className="px-6 py-4 text-sm text-slate-300">{log.user}</td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-500">{log.ip}</td>
                  <td className="px-6 py-4 text-xs text-slate-400">{log.date}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={cn(
                      "px-2 py-0.5 text-[9px] font-black rounded-full uppercase tracking-wider",
                      log.status === 'SUCCESS' ? "bg-emerald-500/10 text-emerald-400" : "bg-amber-500/10 text-amber-400"
                    )}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 bg-white/5 text-center">
          <button className="text-xs font-bold text-slate-400 hover:text-white transition-colors flex items-center justify-center gap-1 mx-auto">
            View Full Audit History <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

function SecurityStatusCard({ label, value, icon: Icon, color, bg, status }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className={cn("size-10 rounded-xl flex items-center justify-center", bg, color)}>
          <Icon size={20} />
        </div>
        <span className="px-2 py-0.5 bg-slate-50 text-slate-400 rounded text-[9px] font-black uppercase tracking-wider">
          {status}
        </span>
      </div>
      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-xl font-black text-slate-900 mt-1">{value}</p>
    </div>
  );
}

function ComplianceItem({ label, status }: any) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
      <span className="text-xs font-bold text-slate-700">{label}</span>
      {status === 'complete' ? (
        <div className="flex items-center gap-1 text-emerald-600">
          <CheckCircle2 size={14} />
          <span className="text-[10px] font-black uppercase tracking-wider">Verified</span>
        </div>
      ) : (
        <div className="flex items-center gap-1 text-amber-600">
          <Eye size={14} />
          <span className="text-[10px] font-black uppercase tracking-wider">In Review</span>
        </div>
      )}
    </div>
  );
}
