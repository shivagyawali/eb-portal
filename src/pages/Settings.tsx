import React from 'react';
import { Settings as SettingsIcon, Bell, Shield, CreditCard, Users, Globe, Mail } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Settings() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Portal Settings</h1>
        <p className="text-slate-500 text-sm">Configure your portal preferences and account settings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          <SettingsNav icon={SettingsIcon} label="General" active />
          <SettingsNav icon={Bell} label="Notifications" />
          <SettingsNav icon={Shield} label="Security" />
          <SettingsNav icon={CreditCard} label="Billing" />
          <SettingsNav icon={Users} label="Team" />
          <SettingsNav icon={Globe} label="Integrations" />
        </div>

        <div className="lg:col-span-3 space-y-8">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Organization Profile</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <InputGroup label="Company Name" value="Global Tech Inc." />
              <InputGroup label="Registration Number" value="202401012345" />
              <InputGroup label="Primary Contact" value="Alex Johnson" />
              <InputGroup label="Contact Email" value="alex.j@globaltech.com" />
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-4">Portal Branding</h4>
              <div className="flex items-center gap-6">
                <div className="size-20 bg-primary rounded-2xl flex items-center justify-center text-white font-black text-2xl">
                  GT
                </div>
                <div>
                  <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold hover:bg-slate-200 transition-colors">
                    Upload New Logo
                  </button>
                  <p className="text-[10px] text-slate-400 mt-2">Recommended size: 512x512px. PNG or SVG.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Communication Preferences</h3>
            <div className="space-y-4">
              <ToggleItem label="Monthly Utilization Reports" desc="Receive a detailed PDF report of your organization's benefit usage." active />
              <ToggleItem label="Billing & Invoice Alerts" desc="Get notified when a new invoice is generated or a payment is due." active />
              <ToggleItem label="Endorsement Status Updates" desc="Real-time notifications for member addition/deletion approvals." active />
              <ToggleItem label="Marketing & Wellness Tips" desc="Occasional emails about wellness programs and new features." />
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button className="px-6 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-colors">
              Discard Changes
            </button>
            <button className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SettingsNav({ icon: Icon, label, active }: any) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
      active ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-500 hover:bg-slate-50"
    )}>
      <Icon size={18} />
      {label}
    </button>
  );
}

function InputGroup({ label, value }: any) {
  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</label>
      <input 
        className="w-full px-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm text-slate-900 focus:ring-2 focus:ring-primary/20" 
        defaultValue={value}
        type="text"
      />
    </div>
  );
}

function ToggleItem({ label, desc, active }: any) {
  return (
    <div className="flex items-center justify-between p-4 rounded-xl hover:bg-slate-50 transition-colors">
      <div className="flex-1">
        <h4 className="text-sm font-bold text-slate-900">{label}</h4>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <button className={cn(
        "w-12 h-6 rounded-full relative transition-colors",
        active ? "bg-primary" : "bg-slate-200"
      )}>
        <div className={cn(
          "absolute top-1 size-4 bg-white rounded-full transition-all",
          active ? "right-1" : "left-1"
        )}></div>
      </button>
    </div>
  );
}
