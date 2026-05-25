import React, { useState, useEffect } from 'react';
import { User, Shield, IdCard, Mail, Phone, Loader2 } from 'lucide-react';
import { Modal } from './Modal';

interface EmployeeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (employee: any) => void;
  initialData?: any;
}

export function EmployeeModal({ isOpen, onClose, onSave, initialData }: EmployeeModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    plan: 'Gold',
    icNumber: '',
    email: '',
    phone: ''
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        plan: initialData.tier || 'Gold',
        icNumber: initialData.nric || '',
        email: initialData.email || '',
        phone: initialData.phone || ''
      });
    } else {
      setFormData({
        name: '',
        plan: 'Gold',
        icNumber: '',
        email: '',
        phone: ''
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));
    
    onSave({
      ...formData,
      id: initialData?.id || `EB-2024-${Math.floor(Math.random() * 900) + 100}`,
      initials: formData.name.split(' ').map(n => n[0]).join('').toUpperCase(),
      start: initialData?.start || new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
      status: initialData?.status || 'Active'
    });
    
    setIsSubmitting(false);
    onClose();
  };

  return (
    <Modal 
      isOpen={isOpen} 
      onClose={onClose} 
      title={initialData ? "Edit Employee" : "Add New Employee"}
      description={initialData ? "Update the employee's information." : "Enter the details to enroll a new member."}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Full Name
            </label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                required
                type="text"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className="w-full h-12 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
                placeholder="e.g. Johnathan Doe"
              />
            </div>
          </div>

          {/* Plan Type */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              Type of Plan
            </label>
            <div className="relative">
              <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select
                value={formData.plan}
                onChange={e => setFormData({ ...formData, plan: e.target.value })}
                className="w-full h-12 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20 appearance-none"
              >
                <option value="Platinum">Platinum Plan</option>
                <option value="Gold">Gold Plan</option>
                <option value="Silver">Silver Plan</option>
                <option value="Basic">Basic Plan</option>
              </select>
            </div>
          </div>

          {/* IC Number */}
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
              IC Number / Passport
            </label>
            <div className="relative">
              <IdCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                required
                type="text"
                value={formData.icNumber}
                onChange={e => setFormData({ ...formData, icNumber: e.target.value })}
                className="w-full h-12 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
                placeholder="e.g. 900101-14-5566"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  required
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  className="w-full h-12 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
                  placeholder="john@company.com"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  required
                  type="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full h-12 pl-12 pr-4 bg-slate-50 border-none rounded-2xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
                  placeholder="+60 12-345 6789"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 h-12 rounded-2xl bg-slate-100 text-slate-700 font-bold text-sm hover:bg-slate-200 transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-[2] h-12 rounded-2xl bg-primary text-white font-bold text-sm hover:brightness-110 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                <span>Processing...</span>
              </>
            ) : (
              <span>{initialData ? "Update Employee" : "Enroll Employee"}</span>
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}

