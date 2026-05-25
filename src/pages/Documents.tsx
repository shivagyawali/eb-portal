import React from 'react';
import { 
  Folder, 
  FileText, 
  Search, 
  Download, 
  MoreVertical, 
  Plus, 
  ChevronRight,
  Shield,
  Users,
  Briefcase,
  FileCheck
} from 'lucide-react';
import { cn } from '../lib/utils';

const folders = [
  { name: 'Policy Schedules', count: 12, icon: Shield, color: 'text-blue-600', bg: 'bg-blue-50' },
  { name: 'Employee Certificates', count: 1240, icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { name: 'Claim Forms', count: 8, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
  { name: 'Onboarding Guides', count: 5, icon: Briefcase, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const documents = [
  { name: 'Group Hospitalization Policy 2024.pdf', category: 'Policy Schedule', size: '2.4 MB', date: 'Jan 12, 2024' },
  { name: 'Employee_Benefit_Handbook_v2.pdf', category: 'Guide', size: '1.8 MB', date: 'Feb 05, 2024' },
  { name: 'Medical_Claim_Form_Standard.pdf', category: 'Forms', size: '450 KB', date: 'Dec 20, 2023' },
  { name: 'Dental_Coverage_Summary.pdf', category: 'Policy Schedule', size: '1.2 MB', date: 'Jan 15, 2024' },
  { name: 'Wellness_Program_2024.pdf', category: 'Guide', size: '3.1 MB', date: 'Mar 01, 2024' },
];

export default function Documents() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Documents Repository</h1>
          <p className="text-slate-500 text-sm">Access and manage all policy-related documentation and guides.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <Plus size={18} /> Upload Document
        </button>
      </div>

      {/* Folders Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {folders.map((folder) => (
          <button key={folder.name} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-left group">
            <div className={cn("size-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform", folder.bg, folder.color)}>
              <folder.icon size={24} />
            </div>
            <h3 className="font-bold text-slate-900 text-sm">{folder.name}</h3>
            <p className="text-xs text-slate-400 mt-1">{folder.count} Files</p>
          </button>
        ))}
      </div>

      {/* Document List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <span>All Documents</span>
            <ChevronRight size={16} className="text-slate-400" />
            <span className="text-slate-400 font-medium">Recent</span>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="w-full pl-10 pr-4 py-1.5 bg-slate-50 border-none rounded-lg text-sm focus:ring-2 focus:ring-primary/20" 
              placeholder="Search documents..." 
              type="text"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                <th className="px-6 py-4">File Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4">Size</th>
                <th className="px-6 py-4">Date Uploaded</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {documents.map((doc) => (
                <tr key={doc.name} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-100 p-2 rounded-lg text-slate-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors">
                        <FileText size={18} />
                      </div>
                      <span className="text-sm font-semibold text-slate-900">{doc.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-wider">
                      {doc.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{doc.size}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{doc.date}</td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors">
                        <Download size={18} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-slate-600 rounded-lg transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Storage Info */}
      <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1 max-w-md">
          <div className="bg-primary/10 p-3 rounded-full text-primary">
            <FileCheck size={24} />
          </div>
          <div className="flex-1">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-900">Storage Used</span>
              <span className="text-xs text-slate-500">2.4 GB of 10 GB</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full w-[24%]"></div>
            </div>
          </div>
        </div>
        <button className="text-xs font-bold text-primary hover:underline">Upgrade Storage</button>
      </div>
    </div>
  );
}
