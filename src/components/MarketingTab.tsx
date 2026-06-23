import { GrowthReport, MarketingRecommendation } from '../types';
import { 
  TrendingUp, 
  Users, 
  HeartHandshake, 
  MessageSquare, 
  Instagram, 
  Percent, 
  Zap, 
  Award,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { useState } from 'react';

interface MarketingTabProps {
  report: GrowthReport;
}

export default function MarketingTab({ report }: MarketingTabProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    'All',
    'Customer Acquisition',
    'Retention',
    'Referral Marketing',
    'WhatsApp Marketing',
    'Instagram Growth',
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Customer Acquisition': return TrendingUp;
      case 'Retention': return HeartHandshake;
      case 'Referral Marketing': return Users;
      case 'WhatsApp Marketing': return MessageSquare;
      case 'Instagram Growth': return Instagram;
      default: return Percent;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'Medium': return 'bg-amber-50 text-amber-600 border-amber-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getImpactBadge = (impact: string) => {
    switch (impact) {
      case 'High': return 'bg-emerald-50 text-emerald-600 border-emerald-100';
      case 'Medium': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getDifficultyBadge = (difficulty: string) => {
    switch (difficulty) {
      case 'Hard': return 'bg-purple-50 text-purple-600 border-purple-100';
      case 'Moderate': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      default: return 'bg-teal-50 text-teal-600 border-teal-100';
    }
  };

  const filteredRecommendations = selectedCategory === 'All'
    ? report.marketingRecommendations
    : report.marketingRecommendations.filter(rec => rec.category === selectedCategory);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">AI Growth Recommendations</h2>
          <p className="text-sm text-slate-500 mt-1">
            Tailored growth hacks, loyalty schemes, and local acquisition campaigns recommended for your industry.
          </p>
        </div>
      </div>

      {/* Category Pills Scroller */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Recommendations Cards List */}
      <div className="space-y-6">
        {filteredRecommendations.length === 0 ? (
          <div className="bg-white p-12 text-center rounded-2xl border border-slate-100 max-w-md mx-auto space-y-3">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-sm font-semibold text-slate-700">No recommendations for this category</p>
            <p className="text-xs text-slate-400">Select another category or click 'All' to see all growth action steps.</p>
          </div>
        ) : (
          filteredRecommendations.map((rec) => {
            const Icon = getCategoryIcon(rec.category);
            return (
              <div key={rec.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col md:flex-row">
                {/* Visual Category Side */}
                <div className="bg-slate-50/50 p-6 md:w-64 border-r border-slate-200 shrink-0 flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-700 shadow-sm">
                      <Icon className="w-5 h-5 text-slate-800" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono block">Marketing Track</span>
                      <span className="text-xs font-extrabold text-slate-800">{rec.category}</span>
                    </div>
                  </div>

                  {/* Micro Indicators/Tags */}
                  <div className="space-y-2 mt-6 md:mt-0 pt-4 border-t border-slate-100 font-mono text-[10px] font-bold">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">PRIORITY</span>
                      <span className={`px-2 py-0.5 rounded-full border ${getPriorityBadge(rec.priority)}`}>{rec.priority}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">EXPECTED IMPACT</span>
                      <span className={`px-2 py-0.5 rounded-full border ${getImpactBadge(rec.impact)}`}>{rec.impact}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400">DIFFICULTY</span>
                      <span className={`px-2 py-0.5 rounded-full border ${getDifficultyBadge(rec.difficulty)}`}>{rec.difficulty}</span>
                    </div>
                  </div>
                </div>

                {/* Core Action Plan Content */}
                <div className="p-6 md:p-8 flex-1 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-lg font-display font-bold text-slate-900 flex items-center gap-2">
                      <Award className="w-4 h-4 text-emerald-500" />
                      {rec.title}
                    </h3>
                    <p className="text-sm font-semibold text-slate-800 bg-emerald-50/50 p-3 rounded-xl border border-emerald-500/10 leading-relaxed">
                      <span className="text-emerald-600 font-bold text-xs uppercase font-mono tracking-wider block mb-1">Core Action Strategy</span>
                      "{rec.action}"
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Strategic Explanation</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{rec.description}</p>
                  </div>

                  {/* Step-by-Step Sub List */}
                  <div className="space-y-4 pt-2">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">Step-by-Step Implementation Protocol</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {rec.implementationSteps.map((step, index) => (
                        <div key={index} className="bg-slate-50/50 p-4 rounded-xl border border-slate-200 flex gap-3">
                          <div className="w-6 h-6 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                            {index + 1}
                          </div>
                          <p className="text-slate-700 text-xs leading-snug">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
