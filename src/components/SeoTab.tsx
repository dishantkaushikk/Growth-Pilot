import { GrowthReport, SEOItem } from '../types';
import { 
  CheckSquare, 
  Square, 
  TrendingUp, 
  Layers, 
  MapPin, 
  Star, 
  AlertTriangle, 
  Activity,
  Globe,
  Award
} from 'lucide-react';
import { useState } from 'react';

interface SeoTabProps {
  report: GrowthReport;
}

export default function SeoTab({ report }: SeoTabProps) {
  const [checklist, setChecklist] = useState<SEOItem[]>(report.seo.checklist);

  const toggleItem = (id: string) => {
    const updated = checklist.map(item => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setChecklist(updated);
  };

  // Dynamically calculate score based on completed checklist items
  const completedCount = checklist.filter(item => item.completed).length;
  const totalCount = checklist.length;
  // Starting score was report.seo.seoScore. Let's adjust based on completions!
  // Say, each item represents a slice of the remaining 100 points or is evenly distributed
  const completionPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const dynamicScore = Math.min(100, Math.round(50 + (completionPercentage / 2))); // starts at 50, scale to 100

  const getSectionIcon = (section: string) => {
    switch (section) {
      case 'Google Business Profile': return MapPin;
      case 'Reviews Strategy': return Star;
      case 'Website Improvements': return Globe;
      default: return Layers;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-rose-500 bg-rose-50 border-rose-100';
      case 'Medium': return 'text-amber-500 bg-amber-50 border-amber-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Local SEO Analyzer</h2>
          <p className="text-sm text-slate-500 mt-1">
            Audit your Google Maps ranking signals, check localized keyword demand, and check off recommended SEO optimizations.
          </p>
        </div>
      </div>

      {/* SEO Score Card & Keyword Database Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* SEO Score Circular Tracker */}
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none"></div>
          <h3 className="text-sm font-bold text-slate-500 tracking-wider uppercase font-mono mb-4">Local SEO Score</h3>
          
          <div className="relative flex items-center justify-center w-40 h-40">
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" stroke="#f1f5f9" strokeWidth="8" fill="transparent" />
              <circle 
                cx="50" 
                cy="50" 
                r="42" 
                stroke="#f59e0b" 
                strokeWidth="8" 
                fill="transparent" 
                strokeDasharray="263.89" 
                strokeDashoffset={263.89 - (263.89 * dynamicScore) / 100}
                strokeLinecap="round"
                className="transition-all duration-500 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-slate-900 leading-none">{dynamicScore}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">SEO Health</span>
            </div>
          </div>

          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500">
              {completedCount} of {totalCount} optimizations completed
            </span>
            <div className="w-32 h-1.5 bg-slate-100 rounded-full mx-auto mt-2 overflow-hidden">
              <div 
                className="h-full bg-amber-500 transition-all duration-500"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>
          </div>
          <p className="text-[10px] text-slate-400 mt-4 leading-relaxed max-w-xs">
            Toggle tasks in the checklist below to instantly simulate your optimized Google local pack rank index!
          </p>
        </div>

        {/* High-Value Local Keywords Card */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-500" />
              Target Local Keyword Opportunities
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              High-intent searches happening in your direct geo-location. Insert these in reviews and homepage headers.
            </p>
          </div>

          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase font-mono">
                  <th className="py-3 px-1">Local Keyword</th>
                  <th className="py-3 px-1">Estimated Volume</th>
                  <th className="py-3 px-1">Keyword Competition</th>
                  <th className="py-3 px-1 text-right">Difficulty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
                {report.seo.localKeywords.map((kw, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="py-3 px-1 font-semibold text-slate-900">{kw.keyword}</td>
                    <td className="py-3 px-1 text-slate-500">{kw.searchVolume}</td>
                    <td className="py-3 px-1 font-medium">
                      <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${
                        kw.competition === 'High' 
                          ? 'bg-rose-50 text-rose-600 border-rose-100' 
                          : kw.competition === 'Medium'
                          ? 'bg-amber-50 text-amber-600 border-amber-100'
                          : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                      }`}>
                        {kw.competition}
                      </span>
                    </td>
                    <td className="py-3 px-1 text-right font-mono text-slate-400">
                      {kw.competition === 'High' ? '65%' : kw.competition === 'Medium' ? '40%' : '18%'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-slate-50 border border-slate-100/60 p-3 rounded-xl flex items-center gap-2.5 text-slate-500 text-[11px] mt-4 leading-normal">
            <Activity className="w-4 h-4 text-slate-400 shrink-0" />
            <span>Keyword suggestions generated by GrowthPilot AI matching local volume grids for <strong>{report.businessDetails.city}</strong>.</span>
          </div>
        </div>
      </div>

      {/* SEO Optimization Checklist */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">
        <div>
          <h3 className="text-base font-display font-bold text-slate-900">SEO Audit Checklist</h3>
          <p className="text-xs text-slate-500 mt-1">Check off optimizations as you deploy them to climb the organic index rankings.</p>
        </div>

        <div className="space-y-4">
          {checklist.map((item) => {
            const SectionIcon = getSectionIcon(item.section);
            return (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className={`p-5 rounded-xl border transition-all duration-200 cursor-pointer flex gap-4 items-start select-none ${
                  item.completed 
                    ? 'bg-emerald-50/10 border-emerald-500/20 shadow-none opacity-80' 
                    : 'bg-white border-slate-200 hover:border-amber-300 hover:shadow-sm'
                }`}
              >
                {/* Interactive Checkbox */}
                <button className="shrink-0 mt-1.5 focus:outline-none">
                  {item.completed ? (
                    <CheckSquare className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                  )}
                </button>

                {/* Checklist Content */}
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase font-mono">
                      <SectionIcon className="w-3.5 h-3.5 text-slate-400" />
                      {item.section}
                    </span>
                    <span className={`inline-flex items-center text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border font-mono uppercase ${getPriorityColor(item.priority)}`}>
                      {item.priority} Priority
                    </span>
                  </div>

                  <h4 className={`text-sm font-bold leading-tight ${item.completed ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                    {item.task}
                  </h4>
                  
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
