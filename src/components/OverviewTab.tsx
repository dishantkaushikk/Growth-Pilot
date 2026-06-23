import { GrowthReport } from '../types';
import { 
  ArrowUpRight, 
  MapPin, 
  Globe, 
  Instagram, 
  CheckCircle, 
  Sparkles,
  Calendar,
  Layers,
  ChevronRight,
  TrendingUp,
  Search
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell
} from 'recharts';

interface OverviewTabProps {
  report: GrowthReport;
  setActiveTab: (tab: string) => void;
}

export default function OverviewTab({ report, setActiveTab }: OverviewTabProps) {
  const scoreData = [
    { name: 'Online Presence', score: report.scores.onlinePresence.score, fill: '#3b82f6' },
    { name: 'Social Media', score: report.scores.socialMedia.score, fill: '#ec4899' },
    { name: 'Local SEO', score: report.scores.seo.score, fill: '#f59e0b' },
    { name: 'Customer Trust', score: report.scores.customerTrust.score, fill: '#10b981' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-500';
    if (score >= 70) return 'text-blue-500';
    if (score >= 50) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 85) return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    if (score >= 70) return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    if (score >= 50) return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
  };

  const pendingRecommendations = report.marketingRecommendations.length;
  const pendingSeo = report.seo.checklist.filter(item => !item.completed).length;
  const roadmapTasks = report.roadmap.tasks.length;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Welcome & Metadata Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono">
            Analysis Complete
          </span>
          <h2 className="text-2xl font-display font-bold text-slate-900 mt-2">
            {report.businessDetails.name}
          </h2>
          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-500 mt-1">
            <span className="flex items-center gap-1.5 font-medium">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              {report.businessDetails.industry}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              {report.businessDetails.city}
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              Analyzed: {new Date(report.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </div>

        {/* Quick External Links */}
        <div className="flex flex-wrap gap-2">
          <a 
            href={report.businessDetails.googleProfileUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
          >
            <MapPin className="w-3.5 h-3.5 text-red-500" />
            Google Map Profile
          </a>
          {report.businessDetails.websiteUrl && (
            <a 
              href={report.businessDetails.websiteUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              Website
            </a>
          )}
          {report.businessDetails.instagramHandle && (
            <a 
              href={`https://instagram.com/${report.businessDetails.instagramHandle.replace('@', '')}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-500" />
              {report.businessDetails.instagramHandle}
            </a>
          )}
        </div>
      </div>

      {/* Main Grid: Score Radial & Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Score Ring Card */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase font-mono mb-6">Business Health Score</h3>
          
          <div className="relative flex items-center justify-center w-48 h-48">
            {/* SVG Circle Gauge */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              {/* Secondary gray track */}
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                stroke="#f1f5f9" 
                strokeWidth="8" 
                fill="transparent" 
              />
              {/* Active animated track */}
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                stroke="#10b981" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="263.89" 
                strokeDashoffset={263.89 - (263.89 * report.scores.overallHealth) / 100}
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-5xl font-black text-slate-900 leading-none">{report.scores.overallHealth}</span>
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest mt-1">out of 100</span>
            </div>
          </div>

          <div className="mt-6">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${getScoreBg(report.scores.overallHealth)}`}>
              <Sparkles className="w-3.5 h-3.5" />
              {report.scores.overallHealth >= 85 ? 'Excellent Growth Profile' : report.scores.overallHealth >= 70 ? 'Strong Growth Profile' : 'Substantial Action Required'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-4 max-w-xs">
            Based on our proprietary diagnostic audit weighing online presence, maps relevancy, search engine indexing, social impact, and review frequency.
          </p>
        </div>

        {/* Bar Chart Visualization */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900">Digital Presence Scores</h3>
            <p className="text-xs text-slate-500 mt-1">Comparative evaluation across four key local growth vectors.</p>
          </div>

          <div className="h-60 mt-6">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="score" radius={[8, 8, 0, 0]} barSize={40}>
                  {scoreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-4 gap-2 text-center border-t border-slate-50 pt-4 mt-2">
            {scoreData.map((s, idx) => (
              <div key={idx}>
                <p className="text-xs font-semibold text-slate-500 truncate">{s.name}</p>
                <p className={`text-sm font-bold ${getScoreColor(s.score)}`}>{s.score}/100</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Executive Summary Block */}
      <div className="bg-slate-900 text-white p-8 rounded-2xl border border-slate-800/80 relative overflow-hidden shadow-xl shadow-slate-900/10">
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-0.5">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-bold tracking-widest uppercase font-mono text-emerald-400">AI Growth Pilot Executive Summary</h3>
            <p className="text-slate-100 leading-relaxed font-sans font-medium text-base md:text-lg">
              "{report.executiveSummary}"
            </p>
            <div className="pt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                Growth Projection: +15-28%
              </span>
              <span>Primary focus: Local Search Visibility</span>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Quick Stats & Next Steps */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pending recommendations */}
        <button 
          onClick={() => setActiveTab('marketing')}
          className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all text-left group flex items-center justify-between cursor-pointer"
        >
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Marketing Opportunities</p>
            <p className="text-3xl font-display font-bold text-slate-900">{pendingRecommendations}</p>
            <p className="text-xs text-emerald-600 font-bold group-hover:underline flex items-center gap-0.5 mt-2">
              View recommendations <ChevronRight className="w-3 h-3" />
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-50/50 border border-blue-100 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
            <TrendingUp className="w-5 h-5" />
          </div>
        </button>

        {/* Pending SEO items */}
        <button 
          onClick={() => setActiveTab('seo')}
          className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all text-left group flex items-center justify-between cursor-pointer"
        >
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Pending SEO Upgrades</p>
            <p className="text-3xl font-display font-bold text-slate-900">{pendingSeo}</p>
            <p className="text-xs text-emerald-600 font-bold group-hover:underline flex items-center gap-0.5 mt-2">
              View SEO checklist <ChevronRight className="w-3 h-3" />
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-50/50 border border-amber-100 flex items-center justify-center text-amber-500 group-hover:scale-110 transition-transform">
            <Search className="w-5 h-5" />
          </div>
        </button>

        {/* Roadmap Tasks */}
        <button 
          onClick={() => setActiveTab('audit')}
          className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all text-left group flex items-center justify-between cursor-pointer"
        >
          <div className="space-y-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Growth Roadmap Actions</p>
            <p className="text-3xl font-display font-bold text-slate-900">{roadmapTasks}</p>
            <p className="text-xs text-emerald-600 font-bold group-hover:underline flex items-center gap-0.5 mt-2">
              View implementation roadmap <ChevronRight className="w-3 h-3" />
            </p>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-50/50 border border-emerald-100 flex items-center justify-center text-emerald-500 group-hover:scale-110 transition-transform">
            <CheckCircle className="w-5 h-5" />
          </div>
        </button>
      </div>
    </div>
  );
}
