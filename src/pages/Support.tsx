import React from 'react';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  Search, 
  ChevronRight, 
  ExternalLink,
  LifeBuoy,
  BookOpen,
  MessageCircle,
  PlayCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

export default function Support() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Support Center</h1>
        <p className="text-slate-500 text-sm">How can we help you today? Our team is here to support your organization.</p>
      </div>

      {/* Search Help */}
      <div className="bg-primary rounded-3xl p-12 text-white text-center relative overflow-hidden shadow-2xl shadow-primary/30">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl font-black mb-6">Search for help and guides</h2>
          <div className="relative">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
            <input 
              className="w-full h-16 pl-16 pr-8 rounded-2xl border-none bg-white text-slate-900 text-lg shadow-xl focus:ring-4 focus:ring-white/20 placeholder:text-slate-400" 
              placeholder="e.g. How to add a new member?" 
              type="text"
            />
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <span className="text-xs font-bold text-white/60">Popular:</span>
            {['Billing', 'Endorsements', 'Claims TAT', 'Policy Renewal'].map(tag => (
              <button key={tag} className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-full text-xs font-bold transition-colors">
                {tag}
              </button>
            ))}
          </div>
        </div>
        <div className="absolute top-[-50px] left-[-50px] size-64 bg-white/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-50px] right-[-50px] size-64 bg-white/5 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <SupportChannel 
          icon={MessageCircle} 
          title="Live Chat" 
          desc="Chat with our advisors in real-time for quick questions." 
          action="Start Chat"
          color="text-emerald-600"
          bg="bg-emerald-50"
        />
        <SupportChannel 
          icon={Phone} 
          title="Phone Support" 
          desc="Call our dedicated HR support line for complex issues." 
          action="+1 (800) 123-4567"
          color="text-blue-600"
          bg="bg-blue-50"
        />
        <SupportChannel 
          icon={Mail} 
          title="Email Support" 
          desc="Send us an email and we'll get back to you within 24h." 
          action="support@ebportal.com"
          color="text-primary"
          bg="bg-primary/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* FAQ Section */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <BookOpen size={24} className="text-primary" /> Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <FaqItem question="What is the standard TAT for claim approvals?" />
            <FaqItem question="How do I bulk upload employee data?" />
            <FaqItem question="Can I customize the plan tiers for my organization?" />
            <FaqItem question="Where can I find my policy schedule?" />
            <FaqItem question="How are pro-rated premiums calculated?" />
          </div>
          <button className="w-full mt-8 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-600 hover:bg-slate-100 transition-colors">
            View Knowledge Base
          </button>
        </div>

        {/* Video Guides */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
            <PlayCircle size={24} className="text-primary" /> Video Tutorials
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <VideoCard title="Portal Onboarding" duration="5:20" />
            <VideoCard title="Managing Endorsements" duration="3:45" />
            <VideoCard title="Understanding Analytics" duration="4:12" />
            <VideoCard title="Billing Reconciliation" duration="2:55" />
          </div>
          <div className="mt-8 p-6 bg-slate-900 rounded-2xl text-white flex items-center justify-between">
            <div>
              <h4 className="font-bold">Need a live demo?</h4>
              <p className="text-xs text-slate-400">Schedule a 1-on-1 session with our team.</p>
            </div>
            <button className="px-4 py-2 bg-primary text-white rounded-lg text-xs font-bold hover:bg-primary/90 transition-all">
              Book Session
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function SupportChannel({ icon: Icon, title, desc, action, color, bg }: any) {
  return (
    <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center text-center group hover:border-primary/20 transition-all">
      <div className={cn("size-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-sm", bg, color)}>
        <Icon size={32} />
      </div>
      <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-sm text-slate-500 mb-6 leading-relaxed">{desc}</p>
      <button className={cn("text-sm font-black uppercase tracking-wider hover:underline", color)}>
        {action}
      </button>
    </div>
  );
}

function FaqItem({ question }: any) {
  return (
    <button className="w-full flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors text-left group">
      <span className="text-sm font-bold text-slate-700">{question}</span>
      <ChevronRight size={18} className="text-slate-400 group-hover:text-primary transition-colors" />
    </button>
  );
}

function VideoCard({ title, duration }: any) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-video bg-slate-100 rounded-xl mb-2 relative overflow-hidden flex items-center justify-center">
        <PlayCircle size={32} className="text-slate-300 group-hover:text-primary transition-colors" />
        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 bg-black/60 text-white text-[10px] font-bold rounded">
          {duration}
        </span>
      </div>
      <h4 className="text-xs font-bold text-slate-900 group-hover:text-primary transition-colors">{title}</h4>
    </div>
  );
}
