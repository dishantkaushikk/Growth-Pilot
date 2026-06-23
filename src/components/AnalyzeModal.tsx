import React, { useState, useEffect } from 'react';
import { BusinessInput } from '../types';
import { 
  X, 
  MapPin, 
  Building2, 
  Globe, 
  Instagram, 
  ChevronRight, 
  Loader2, 
  Sparkles,
  Search
} from 'lucide-react';

interface AnalyzeModalProps {
  onClose: () => void;
  onSubmit: (input: BusinessInput) => void;
}

export default function AnalyzeModal({ onClose, onSubmit }: AnalyzeModalProps) {
  const [form, setForm] = useState<BusinessInput>({
    name: '',
    industry: 'Cafe',
    city: '',
    googleProfileUrl: '',
    websiteUrl: '',
    instagramHandle: ''
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<number>(0);

  const industries = [
    'Restaurant', 'Cafe', 'Salon', 'Gym', 'Retail Store', 'Clinic', 'Dental Studio', 'Boutique', 'Local Contractor'
  ];

  const loadingStatuses = [
    "Establishing secure server connection...",
    "Scanning Google Business Profile metadata...",
    "Crawling external maps directories for citation NAP alignment...",
    "Analyzing local search competition in your neighborhood...",
    "Invoking Gemini AI growth engines...",
    "Generating score audits and customer trust ratios...",
    "Writing custom 30-day posting captions and hashtag templates...",
    "Fusing the final 90-day implementation roadmap..."
  ];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % loadingStatuses.length);
      }, 2500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.city || !form.googleProfileUrl) {
      alert("Please fill out all mandatory fields: Name, City, and Google Business Profile URL.");
      return;
    }

    setIsLoading(true);
    // Simulate initial latency for UX, then submit
    setTimeout(() => {
      onSubmit(form);
    }, 4500); // 4.5s is perfect for rotating several loading statuses
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
      
      {/* Loading Modal State */}
      {isLoading ? (
        <div className="bg-slate-950 text-white p-8 md:p-12 rounded-3xl max-w-lg w-full text-center space-y-6 shadow-2xl border border-slate-800 relative overflow-hidden animate-scale-up">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
            <Loader2 className="w-16 h-16 text-emerald-500 animate-spin" />
            <Sparkles className="w-6 h-6 text-emerald-400 absolute animate-pulse" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold tracking-tight">GrowthPilot Engine Running</h3>
            <p className="text-xs text-slate-400 font-mono tracking-widest uppercase">AUDITING {form.name.toUpperCase()}</p>
          </div>

          {/* Rotating loading status bar */}
          <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800/60 font-mono text-[11px] text-emerald-400 h-16 flex items-center justify-center leading-normal">
            "{loadingStatuses[loadingStep]}"
          </div>

          <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-relaxed">
            Our Express backend is querying local citations and invoking Gemini server-side. Please keep this browser window active.
          </p>
        </div>
      ) : (
        /* Form Card */
        <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-100 overflow-hidden flex flex-col max-h-[90vh] animate-scale-up">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-sm">GP</div>
              <div>
                <h3 className="font-bold text-slate-900 text-sm leading-none">Local Business Profile Audit</h3>
                <span className="text-[9px] text-slate-400 font-mono tracking-wider font-semibold uppercase">SECURE DIRECT INTAKE</span>
              </div>
            </div>
            <button 
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 hover:text-slate-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Form Scroll Body */}
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Business Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Business Name *</label>
                <div className="relative">
                  <Building2 className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. The Daily Grind Cafe"
                    value={form.name}
                    onChange={(e) => setForm({...form, name: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* City */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">City / Location *</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Chicago, IL"
                    value={form.city}
                    onChange={(e) => setForm({...form, city: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Industry Dropdown */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Industry Track *</label>
                <select 
                  value={form.industry}
                  onChange={(e) => setForm({...form, industry: e.target.value})}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold bg-white focus:border-slate-400 focus:outline-none"
                >
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
              </div>

              {/* Google Profile Url */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Google Business Profile Link *</label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input 
                    type="url" 
                    required
                    placeholder="e.g. https://maps.google.com/?cid=123"
                    value={form.googleProfileUrl}
                    onChange={(e) => setForm({...form, googleProfileUrl: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Website optional */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Website Address (Optional)</label>
                <div className="relative">
                  <Globe className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input 
                    type="url" 
                    placeholder="e.g. https://www.yourdomain.com"
                    value={form.websiteUrl}
                    onChange={(e) => setForm({...form, websiteUrl: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Instagram handle optional */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider">Instagram Handle (Optional)</label>
                <div className="relative">
                  <Instagram className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input 
                    type="text" 
                    placeholder="e.g. @my_local_shop"
                    value={form.instagramHandle}
                    onChange={(e) => setForm({...form, instagramHandle: e.target.value})}
                    className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-xs font-semibold focus:border-slate-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Submit bar */}
            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                id="btn-submit-intake"
                className="flex items-center gap-1.5 bg-[#0A1128] hover:bg-slate-800 text-white px-6 py-3.5 rounded-xl text-xs font-bold transition-all shadow-sm"
              >
                Analyze opportunities
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
