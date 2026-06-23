import { GrowthReport, CompetitorItem } from '../types';
import { 
  TrendingUp, 
  ThumbsUp, 
  ThumbsDown, 
  Award, 
  Layers, 
  Star, 
  Search,
  PieChart as PieIcon
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';

interface CompetitorsTabProps {
  report: GrowthReport;
}

export default function CompetitorsTab({ report }: CompetitorsTabProps) {
  const { summary, competitors } = report.competitors;

  // Add the current business to market share calculations
  const totalMarketShareTaken = competitors.reduce((acc, curr) => acc + curr.estimatedMarketShare, 0);
  const remainingMarketShare = Math.max(5, 100 - totalMarketShareTaken);

  const marketShareData = [
    { name: report.businessDetails.name, value: remainingMarketShare, fill: '#10b981' },
    ...competitors.map((c, i) => ({
      name: c.name,
      value: c.estimatedMarketShare,
      fill: i === 0 ? '#3b82f6' : '#ec4899'
    }))
  ];

  const ratingComparisonData = [
    { name: report.businessDetails.name, rating: report.scores.customerTrust.score / 20, rank: 3 }, // estimate rank as 3rd
    ...competitors.map(c => ({
      name: c.name,
      rating: c.reviewRating,
      rank: c.seoRank
    }))
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-slate-900">Competitor Insights</h2>
        <p className="text-sm text-slate-500 mt-1">
          Evaluate local business market shares, review ratings, and strategic weak spots to carve out a dominant market position.
        </p>
      </div>

      {/* Recharts Visual Comparisons Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Market Share Pie Chart */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <PieIcon className="w-4 h-4 text-emerald-500" />
              Estimated Local Market Share
            </h3>
            <p className="text-xs text-slate-500 mt-1">Estimated presence breakdown based on geographical proximity and citation density.</p>
          </div>

          <div className="h-60 mt-4 relative flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={marketShareData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {marketShareData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
                  formatter={(value) => [`${value}%`, 'Market Share']}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Center label inside Donut Chart */}
            <div className="absolute flex flex-col items-center">
              <span className="text-xs font-semibold text-slate-400 font-mono">YOUR SHARE</span>
              <span className="text-2xl font-black text-emerald-600 leading-none">{remainingMarketShare}%</span>
            </div>
          </div>

          {/* Bullet Legend */}
          <div className="space-y-2 mt-4 border-t border-slate-50 pt-4">
            {marketShareData.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs font-semibold text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }}></span>
                  <span>{item.name}</span>
                </div>
                <span>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Ratings Comparison Bar Chart */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900 flex items-center gap-2">
              <Star className="w-4 h-4 text-emerald-500" />
              Average Review Rating comparison
            </h3>
            <p className="text-xs text-slate-500 mt-1">Comparing customer rating sentiments across top regional entities.</p>
          </div>

          <div className="h-60 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingComparisonData} margin={{ top: 20, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 5]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderRadius: '12px', border: 'none', color: '#fff' }}
                />
                <Bar dataKey="rating" radius={[8, 8, 0, 0]} barSize={35}>
                  {ratingComparisonData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#10b981' : index === 1 ? '#3b82f6' : '#ec4899'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex justify-between items-center bg-slate-50 border border-slate-100/60 p-3 rounded-xl mt-4">
            <span className="text-[10px] font-bold text-slate-400 font-mono">GOOGLE SEO MAP PACK POSITION:</span>
            <span className="text-xs font-bold text-slate-800">No. 3 (climbing)</span>
          </div>
        </div>
      </div>

      {/* Strategic Competitor Summary */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-lg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="flex gap-4 items-start">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0 mt-1">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold font-mono text-emerald-400 uppercase tracking-widest">GrowthPilot AI Competitor Blueprint</h3>
            <p className="text-sm font-medium leading-relaxed text-slate-200 mt-2">
              "{summary}"
            </p>
          </div>
        </div>
      </div>

      {/* Competitor Profiler Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {competitors.map((comp, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-50 pb-4">
              <div>
                <h4 className="font-bold text-slate-900 text-base">{comp.name}</h4>
                <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase">LOCAL PLAYER Profile</span>
              </div>
              <div className="flex gap-3 text-xs font-bold font-mono">
                <div className="text-right">
                  <span className="text-[9px] text-slate-400 block font-normal">SEO RANK</span>
                  <span className="text-slate-800">No. {comp.seoRank}</span>
                </div>
                <div className="text-right border-l border-slate-100 pl-3">
                  <span className="text-[9px] text-slate-400 block font-normal">RATING</span>
                  <span className="text-emerald-600 flex items-center gap-0.5">
                    <Star className="w-3 h-3 fill-current" />
                    {comp.reviewRating}
                  </span>
                </div>
              </div>
            </div>

            {/* Competitor Core Analysis Points */}
            <div className="space-y-4 text-xs">
              {/* Strengths */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-500 uppercase tracking-wider font-mono">
                  <ThumbsUp className="w-3.5 h-3.5 text-blue-500" />
                  Strengths
                </div>
                <ul className="list-disc list-inside text-slate-700 pl-1 space-y-1 leading-relaxed">
                  {comp.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-slate-500 uppercase tracking-wider font-mono">
                  <ThumbsDown className="w-3.5 h-3.5 text-rose-500" />
                  Weaknesses
                </div>
                <ul className="list-disc list-inside text-slate-700 pl-1 space-y-1 leading-relaxed">
                  {comp.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>

              {/* Opportunities to exploit */}
              <div className="space-y-1 bg-emerald-50/20 border border-emerald-500/10 p-3 rounded-xl">
                <div className="flex items-center gap-1.5 font-bold text-emerald-800 uppercase tracking-wider font-mono">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  Pathway to Exploit
                </div>
                <ul className="list-disc list-inside text-emerald-950 pl-1 space-y-1 leading-normal">
                  {comp.opportunities.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
