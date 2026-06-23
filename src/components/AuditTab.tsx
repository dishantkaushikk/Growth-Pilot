import { GrowthReport, ScoreDetail } from '../types';
import { 
  CheckCircle2, 
  AlertTriangle, 
  Globe, 
  Instagram, 
  Search, 
  MessageSquare,
  ShieldAlert,
  ArrowRight
} from 'lucide-react';
import { useState } from 'react';

interface AuditTabProps {
  report: GrowthReport;
  setActiveTab: (tab: string) => void;
}

export default function AuditTab({ report, setActiveTab }: AuditTabProps) {
  const [selectedSubTab, setSelectedSubTab] = useState<'presence' | 'social' | 'seo' | 'trust'>('presence');

  const getGradeStyle = (grade: string) => {
    switch (grade) {
      case 'A': return 'bg-emerald-500 text-white border-emerald-600';
      case 'B': return 'bg-blue-500 text-white border-blue-600';
      case 'C': return 'bg-amber-500 text-white border-amber-600';
      case 'D': return 'bg-orange-500 text-white border-orange-600';
      default: return 'bg-rose-500 text-white border-rose-600';
    }
  };

  const getSubTabData = (): {
    title: string;
    score: number;
    grade: string;
    description: string;
    strengths: string[];
    weaknesses: string[];
    icon: any;
    themeColor: string;
    ctaTab: string;
  } => {
    switch (selectedSubTab) {
      case 'presence':
        return {
          title: "Online Presence",
          score: report.scores.onlinePresence.score,
          grade: report.scores.onlinePresence.grade,
          description: report.scores.onlinePresence.description,
          strengths: report.scores.onlinePresence.strengths,
          weaknesses: report.scores.onlinePresence.weaknesses,
          icon: Globe,
          themeColor: "blue",
          ctaTab: "marketing"
        };
      case 'social':
        return {
          title: "Social Media Review",
          score: report.scores.socialMedia.score,
          grade: report.scores.socialMedia.grade,
          description: report.scores.socialMedia.description,
          strengths: report.scores.socialMedia.strengths,
          weaknesses: report.scores.socialMedia.weaknesses,
          icon: Instagram,
          themeColor: "pink",
          ctaTab: "content"
        };
      case 'seo':
        return {
          title: "Local SEO Audit",
          score: report.scores.seo.score,
          grade: report.scores.seo.grade,
          description: report.scores.seo.description,
          strengths: report.scores.seo.strengths,
          weaknesses: report.scores.seo.weaknesses,
          icon: Search,
          themeColor: "amber",
          ctaTab: "seo"
        };
      case 'trust':
        return {
          title: "Customer Trust & Reviews",
          score: report.scores.customerTrust.score,
          grade: report.scores.customerTrust.grade,
          description: report.scores.customerTrust.description,
          strengths: report.scores.customerTrust.strengths,
          weaknesses: report.scores.customerTrust.weaknesses,
          icon: MessageSquare,
          themeColor: "emerald",
          ctaTab: "marketing"
        };
    }
  };

  const subTabData = getSubTabData();
  const SelectedIcon = subTabData.icon;

  const getThemeTextClass = (color: string) => {
    if (color === 'pink') return 'text-pink-500';
    if (color === 'amber') return 'text-amber-500';
    if (color === 'emerald') return 'text-emerald-500';
    return 'text-blue-500';
  };

  const getThemeBgClass = (color: string) => {
    if (color === 'pink') return 'bg-pink-50 border-pink-100';
    if (color === 'amber') return 'bg-amber-50 border-amber-100';
    if (color === 'emerald') return 'bg-emerald-50 border-emerald-100';
    return 'bg-blue-50 border-blue-100';
  };

  const getThemeBarColor = (color: string) => {
    if (color === 'pink') return 'bg-pink-500';
    if (color === 'amber') return 'bg-amber-500';
    if (color === 'emerald') return 'bg-emerald-500';
    return 'bg-blue-500';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Intro Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-slate-900">In-Depth Business Audit</h2>
        <p className="text-sm text-slate-500 mt-1">
          Detailed diagnostic evaluation of your digital visibility channels with grades and core benchmarks.
        </p>
      </div>

      {/* Sub Tabs Selection Header */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-100 p-1.5 rounded-2xl">
        <button
          onClick={() => setSelectedSubTab('presence')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold transition-all ${
            selectedSubTab === 'presence' 
              ? 'bg-white text-blue-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
          }`}
        >
          <Globe className="w-3.5 h-3.5" />
          Online Presence
        </button>
        <button
          onClick={() => setSelectedSubTab('social')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold transition-all ${
            selectedSubTab === 'social' 
              ? 'bg-white text-pink-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
          }`}
        >
          <Instagram className="w-3.5 h-3.5" />
          Social Media
        </button>
        <button
          onClick={() => setSelectedSubTab('seo')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold transition-all ${
            selectedSubTab === 'seo' 
              ? 'bg-white text-amber-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          Local SEO
        </button>
        <button
          onClick={() => setSelectedSubTab('trust')}
          className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-semibold transition-all ${
            selectedSubTab === 'trust' 
              ? 'bg-white text-emerald-600 shadow-sm' 
              : 'text-slate-500 hover:text-slate-800 hover:bg-white/40'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          Customer Trust
        </button>
      </div>

      {/* Active Diagnostic Panel */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-8 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl border ${getThemeBgClass(subTabData.themeColor)} flex items-center justify-center ${getThemeTextClass(subTabData.themeColor)}`}>
              <SelectedIcon className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Growth Category Audit</span>
              <h3 className="text-xl font-display font-bold text-slate-900">{subTabData.title}</h3>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 px-4 py-2 rounded-xl border border-slate-200">
            <div className="text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Score Scoreboard</span>
              <span className="text-lg font-extrabold text-slate-800">{subTabData.score} / 100</span>
            </div>
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg border shadow-sm ${getGradeStyle(subTabData.grade)}`}>
              {subTabData.grade}
            </div>
          </div>
        </div>

        {/* Score Meter Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-500 font-mono">
            <span>AUDIT PERFORMANCE</span>
            <span>{subTabData.score}%</span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={`h-full rounded-full ${getThemeBarColor(subTabData.themeColor)} transition-all duration-1000 ease-out`} 
              style={{ width: `${subTabData.score}%` }}
            ></div>
          </div>
        </div>

        {/* Description Callout */}
        <div className="p-5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 text-sm leading-relaxed">
          <p className="font-semibold text-slate-900 text-xs uppercase tracking-wider font-mono mb-1 text-slate-500">AI Diagnostic Evaluation:</p>
          "{subTabData.description}"
        </div>

        {/* Strengths & Weaknesses Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          {/* Strengths (Green) */}
          <div className="bg-emerald-50/20 border border-emerald-500/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm uppercase tracking-wider font-mono">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Verified Core Strengths
            </div>
            {subTabData.strengths.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No notable strengths identified yet.</p>
            ) : (
              <ul className="space-y-3">
                {subTabData.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0"></span>
                    {str}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Weaknesses (Rose) */}
          <div className="bg-rose-50/20 border border-rose-500/10 rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-sm uppercase tracking-wider font-mono">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              Key Optimization Areas
            </div>
            {subTabData.weaknesses.length === 0 ? (
              <p className="text-xs text-slate-400 italic">No significant weaknesses flagged.</p>
            ) : (
              <ul className="space-y-3">
                {subTabData.weaknesses.map((weak, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-slate-700 text-sm leading-snug">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                    {weak}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Quick Navigate CTA Panel */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <p className="text-xs text-slate-400">Want to implement fixes for these findings?</p>
          <button 
            onClick={() => setActiveTab(subTabData.ctaTab)}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-900 hover:text-emerald-600 group transition-colors cursor-pointer"
          >
            Launch action steps
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
