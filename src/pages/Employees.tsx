import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Upload, 
  UserPlus, 
  Eye, 
  Edit2, 
  UserX, 
  ChevronLeft, 
  ChevronRight,
  MoreHorizontal,
  ChevronDown,
  Users,
  Clock,
  AlertTriangle,
  Loader2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { EmployeeModal } from '../components/AddEmployeeModal';
import { Modal } from '../components/Modal';
import { useToast } from '../components/Toast';

const INITIAL_EMPLOYEES = [
  { id: 'EB-2024-001', name: 'Johnathan Doe', initials: 'JD', nric: 'SXXXX123A', tier: 'Platinum', start: 'Jan 12, 2023', status: 'Active', email: 'john@company.com', phone: '+60 12-345 6789' },
  { id: 'EB-2024-042', name: 'Sarah Chen', initials: 'SC', nric: 'GXXXX456B', tier: 'Gold', start: 'Mar 05, 2024', status: 'Active', email: 'sarah@company.com', phone: '+60 11-2233 4455' },
  { id: 'EB-2023-118', name: 'Michael Tan', initials: 'MT', nric: 'SXXXX901C', tier: 'Silver', start: 'Nov 20, 2023', status: 'Inactive', email: 'michael@company.com', phone: '+60 17-889 9001' },
  { id: 'EB-2024-055', name: 'Lisa Wong', initials: 'LW', nric: 'SXXXX778D', tier: 'Gold', start: 'Apr 15, 2024', status: 'Active', email: 'lisa@company.com', phone: '+60 14-556 6778' },
  { id: 'EB-2024-089', name: 'Ahmad Mustaffa', initials: 'AM', nric: 'SXXXX234F', tier: 'Basic', start: 'May 01, 2024', status: 'Active', email: 'ahmad@company.com', phone: '+60 19-334 4556' },
];

export default function Employees() {
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<any>(null);
  const [viewingEmployee, setViewingEmployee] = useState<any>(null);
  const [deletingEmployee, setDeletingEmployee] = useState<any>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const { showToast } = useToast();

  const handleSaveEmployee = (employeeData: any) => {
    if (editingEmployee) {
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...emp, ...employeeData } : emp));
      showToast(`${employeeData.name} updated successfully.`);
    } else {
      setEmployees([
        {
          ...employeeData,
          initials: employeeData.name.split(' ').map((n: string) => n[0]).join('').toUpperCase(),
        },
        ...employees
      ]);
      showToast(`${employeeData.name} enrolled successfully.`);
    }
    setEditingEmployee(null);
  };

  const handleDelete = async () => {
    if (!deletingEmployee) return;
    setIsDeleting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    setEmployees(employees.filter(emp => emp.id !== deletingEmployee.id));
    showToast(`${deletingEmployee.name} removed from policy.`);
    setIsDeleting(false);
    setDeletingEmployee(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Employee Management</h1>
          <p className="text-slate-500 text-sm">Oversee your organization's workforce and insurance coverage plans.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 rounded-xl h-11 px-5 bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all font-bold text-sm">
            <Upload size={16} />
            <span>Bulk Upload CSV</span>
          </button>
          <button 
            onClick={() => {
              setEditingEmployee(null);
              setIsModalOpen(true);
            }}
            className="flex-1 md:flex-none flex items-center justify-center gap-2 rounded-xl h-11 px-5 bg-primary text-white hover:brightness-110 transition-all font-bold text-sm shadow-lg shadow-primary/20"
          >
            <UserPlus size={16} />
            <span>Add Employee</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            className="w-full h-12 rounded-xl border-none bg-slate-50 pl-12 pr-4 text-slate-900 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400 text-sm" 
            placeholder="Search by Employee ID, Name, or NRIC..." 
            type="text"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <FilterSelect label="Status" options={['All', 'Active', 'Inactive']} />
          <FilterSelect label="Department" options={['All', 'Engineering', 'Marketing', 'Operations']} />
          <FilterSelect label="Plan Tier" options={['All', 'Platinum', 'Gold', 'Silver', 'Basic']} />
          <button className="h-12 w-12 flex items-center justify-center rounded-xl bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors">
            <Filter size={20} />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Employee ID</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Name</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">NRIC/Passport</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Plan Tier</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500">Coverage Start</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 text-center">Status</th>
                <th className="px-6 py-4 text-[10px] font-bold uppercase tracking-wider text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4 text-sm font-medium text-primary">{emp.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "h-8 w-8 rounded-full flex items-center justify-center font-bold text-[10px]",
                        emp.status === 'Active' ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-400"
                      )}>
                        {emp.initials}
                      </div>
                      <span className={cn("text-sm font-semibold", emp.status === 'Active' ? "text-slate-900" : "text-slate-400")}>
                        {emp.name}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{emp.nric}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider",
                      emp.tier === 'Platinum' ? "bg-purple-100 text-purple-700" :
                      emp.tier === 'Gold' ? "bg-amber-100 text-amber-700" :
                      emp.tier === 'Silver' ? "bg-slate-100 text-slate-600" :
                      "bg-slate-50 text-slate-500"
                    )}>
                      {emp.tier}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">{emp.start}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                      emp.status === 'Active' ? "bg-emerald-50 text-emerald-700" : "bg-slate-50 text-slate-400"
                    )}>
                      <span className={cn("size-1.5 rounded-full", emp.status === 'Active' ? "bg-emerald-500" : "bg-slate-400")}></span>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button 
                        onClick={() => setViewingEmployee(emp)}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                      >
                        <Eye size={18} />
                      </button>
                      <button 
                        onClick={() => {
                          setEditingEmployee(emp);
                          setIsModalOpen(true);
                        }}
                        className="p-2 text-slate-400 hover:text-primary hover:bg-primary/5 rounded-lg transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button 
                        onClick={() => setDeletingEmployee(emp)}
                        className={cn(
                          "p-2 rounded-lg transition-colors text-slate-400 hover:text-red-500 hover:bg-red-50"
                        )}
                      >
                        <UserX size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-50/30">
          <p className="text-xs text-slate-500">Showing <span className="font-bold text-slate-700">1</span> to <span className="font-bold text-slate-700">{employees.length}</span> of <span className="font-bold text-slate-700">128</span> employees</p>
          <div className="flex items-center gap-2">
            <button className="flex items-center justify-center h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-400 cursor-not-allowed">
              <ChevronLeft size={16} />
            </button>
            <button className="h-8 w-8 rounded-lg bg-primary text-white text-xs font-bold">1</button>
            <button className="h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors">2</button>
            <button className="h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors">3</button>
            <span className="text-slate-400 px-1">...</span>
            <button className="h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 transition-colors">12</button>
            <button className="flex items-center justify-center h-8 w-8 rounded-lg bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Footer Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <StatCard icon={Users} label="Total Active" value={employees.filter(e => e.status === 'Active').length} color="bg-emerald-50 text-emerald-600" />
        <StatCard icon={Clock} label="Pending Activation" value="08" color="bg-amber-50 text-amber-600" />
        <StatCard icon={UserX} label="Terminated (MTD)" value="03" color="bg-red-50 text-red-600" />
      </div>

      {/* Modals */}
      <EmployeeModal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingEmployee(null);
        }} 
        onSave={handleSaveEmployee}
        initialData={editingEmployee}
      />

      {/* View Detail Modal */}
      <Modal
        isOpen={!!viewingEmployee}
        onClose={() => setViewingEmployee(null)}
        title="Employee Details"
        description="Full profile information for the selected member."
      >
        {viewingEmployee && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
              <div className="size-16 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl font-black">
                {viewingEmployee.initials}
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">{viewingEmployee.name}</h3>
                <p className="text-sm text-slate-500">{viewingEmployee.id}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <DetailItem label="NRIC / Passport" value={viewingEmployee.nric} />
              <DetailItem label="Plan Tier" value={viewingEmployee.tier} />
              <DetailItem label="Email" value={viewingEmployee.email || 'N/A'} />
              <DetailItem label="Phone" value={viewingEmployee.phone || 'N/A'} />
              <DetailItem label="Coverage Start" value={viewingEmployee.start} />
              <DetailItem label="Status" value={viewingEmployee.status} />
            </div>
            <button 
              onClick={() => setViewingEmployee(null)}
              className="w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors"
            >
              Close Profile
            </button>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={!!deletingEmployee}
        onClose={() => setDeletingEmployee(null)}
        title="Confirm Deletion"
        maxWidth="max-w-md"
      >
        <div className="text-center space-y-6">
          <div className="size-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto">
            <AlertTriangle size={40} />
          </div>
          <div className="space-y-2">
            <p className="text-slate-900 font-bold text-lg">Are you sure?</p>
            <p className="text-slate-500 text-sm leading-relaxed">
              You are about to remove <span className="font-bold text-slate-900">{deletingEmployee?.name}</span> from the policy. This action cannot be undone.
            </p>
          </div>
          <div className="flex gap-3 pt-2">
            <button 
              onClick={() => setDeletingEmployee(null)}
              className="flex-1 py-3 bg-slate-100 text-slate-700 rounded-xl font-bold text-sm hover:bg-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button 
              onClick={handleDelete}
              disabled={isDeleting}
              className="flex-1 py-3 bg-red-500 text-white rounded-xl font-bold text-sm hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
            >
              {isDeleting ? <Loader2 className="animate-spin" size={18} /> : "Yes, Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function DetailItem({ label, value }: any) {
  return (
    <div>
      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-sm font-bold text-slate-900 mt-1">{value}</p>
    </div>
  );
}

function FilterSelect({ label, options }: any) {
  return (
    <div className="relative group min-w-[140px]">
      <select className="appearance-none w-full h-12 rounded-xl border-none bg-slate-50 px-4 pr-10 text-sm font-medium text-slate-900 focus:ring-2 focus:ring-primary/20">
        <option disabled selected>{label}: All</option>
        {options.map((opt: any) => <option key={opt}>{opt}</option>)}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400" size={16} />
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color }: any) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
      <div className={cn("h-12 w-12 rounded-full flex items-center justify-center", color)}>
        <Icon size={24} />
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}
