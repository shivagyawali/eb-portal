import React, { useState } from 'react';
import { 
  Wallet, 
  Calendar, 
  CheckCircle2, 
  Search, 
  Bell, 
  Filter, 
  Share2, 
  Download,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Loader2
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useToast } from '../components/Toast';

const INITIAL_INVOICES = [
  { id: '#INV-8829-01', date: 'Sep 12, 2023', amount: 'RM 4,200.00', due: 'Sep 30, 2023', status: 'PAID' },
  { id: '#INV-8829-02', date: 'Oct 01, 2023', amount: 'RM 4,200.00', due: 'Oct 15, 2023', status: 'PENDING' },
  { id: '#INV-8754-09', date: 'Aug 15, 2023', amount: 'RM 1,850.00', due: 'Aug 30, 2023', status: 'OVERDUE' },
  { id: '#INV-8754-08', date: 'Jul 12, 2023', amount: 'RM 4,200.00', due: 'Jul 30, 2023', status: 'PAID' },
  { id: '#INV-8612-04', date: 'Jun 15, 2023', amount: 'RM 3,900.00', due: 'Jun 30, 2023', status: 'PAID' },
];

export default function Billing() {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const { showToast } = useToast();

  const handleDownload = async (id: string) => {
    setDownloadingId(id);
    await new Promise(resolve => setTimeout(resolve, 1500));
    showToast(`Invoice ${id} downloaded successfully.`);
    setDownloadingId(null);
  };

  const handlePay = async (id: string) => {
    setProcessingId(id);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: 'PAID' } : inv));
    showToast(`Payment for ${id} processed successfully.`);
    setProcessingId(null);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Billing & Invoices</h1>
          <p className="text-slate-500 text-sm">Manage your payments and view historical invoices.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all w-64" 
              placeholder="Search invoice ID..." 
              type="text"
            />
          </div>
          <button className="bg-white border border-slate-200 p-2 rounded-lg hover:bg-slate-50 transition-colors relative text-slate-500">
            <Bell size={20} />
            <span className="absolute top-2 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white"></span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard 
          title="Total Outstanding" 
          value="RM 12,450.00" 
          subtext={<><span className="text-red-500 font-semibold">+12%</span> vs last month</>}
          icon={Wallet}
        />
        <SummaryCard 
          title="Next Payment Due" 
          value="Oct 15, 2023" 
          subtext="Scheduled for auto-pay"
          icon={Calendar}
        />
        <SummaryCard 
          title="Last Payment Date" 
          value="Sep 12, 2023" 
          subtext="Amount: RM 4,200.00"
          icon={CheckCircle2}
        />
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Invoice History</h3>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
              <Filter size={14} /> Filter Status
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-slate-600 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
              <Share2 size={14} /> Export
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Billing Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {invoices.map((inv, idx) => (
                <tr key={inv.id} className={cn("hover:bg-slate-50/80 transition-colors group", idx % 2 === 1 && "bg-slate-50/30")}>
                  <td className="px-6 py-4 text-sm font-semibold text-primary">{inv.id}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{inv.date}</td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{inv.amount}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">{inv.due}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "px-2.5 py-1 text-[10px] font-black rounded-full uppercase tracking-wider",
                      inv.status === 'PAID' ? "bg-emerald-100 text-emerald-700" :
                      inv.status === 'PENDING' ? "bg-amber-100 text-amber-700" :
                      "bg-rose-100 text-rose-700"
                    )}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        onClick={() => handleDownload(inv.id)}
                        disabled={downloadingId === inv.id}
                        className="flex items-center gap-1.5 text-slate-500 hover:text-slate-900 text-xs font-bold transition-colors disabled:opacity-50"
                      >
                        {downloadingId === inv.id ? <Loader2 className="animate-spin" size={14} /> : <Download size={16} />}
                        PDF
                      </button>
                      {(inv.status === 'PENDING' || inv.status === 'OVERDUE') && (
                        <button 
                          onClick={() => handlePay(inv.id)}
                          disabled={processingId === inv.id}
                          className={cn(
                            "px-3 py-1.5 rounded-lg text-xs font-black transition-all shadow-sm uppercase tracking-wider flex items-center gap-2",
                            inv.status === 'PENDING' ? "bg-primary text-white hover:bg-primary/90" : "bg-rose-600 text-white hover:bg-rose-700"
                          )}
                        >
                          {processingId === inv.id && <Loader2 className="animate-spin" size={14} />}
                          Pay Now
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-slate-50/50 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-500">Showing <span className="font-bold text-slate-700">1 to 5</span> of 24 results</p>
          <div className="flex gap-2">
            <button className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-400 hover:text-slate-600 disabled:opacity-50" disabled>
              <ChevronLeft size={18} />
            </button>
            <button className="px-3 py-1 rounded-md border border-primary bg-primary/5 text-primary text-xs font-bold">1</button>
            <button className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-600 text-xs font-medium hover:bg-slate-50">2</button>
            <button className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-600 text-xs font-medium hover:bg-slate-50">3</button>
            <button className="p-1.5 rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="mt-8 flex items-center justify-between p-6 bg-primary/5 rounded-xl border border-primary/10">
        <div className="flex items-center gap-4">
          <div className="bg-primary text-white size-10 rounded-full flex items-center justify-center">
            <HelpCircle size={20} />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">Need help with your billing?</h4>
            <p className="text-xs text-slate-600">Our support team is available Mon-Fri, 9am - 6pm EST.</p>
          </div>
        </div>
        <button className="px-4 py-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
          Contact Support
        </button>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, subtext, icon: Icon }: any) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{title}</p>
        <div className="bg-primary/10 p-2 rounded-lg text-primary">
          <Icon size={20} />
        </div>
      </div>
      <p className="text-3xl font-black text-slate-900">{value}</p>
      <p className="text-xs text-slate-400 mt-2">{subtext}</p>
    </div>
  );
}
