import { GrowthReport, CalendarDay } from '../types';
import { 
  Sparkles, 
  MessageCircle, 
  Share2, 
  Copy, 
  Check, 
  Calendar, 
  Instagram, 
  Facebook, 
  Mail, 
  Globe, 
  Grid 
} from 'lucide-react';
import { useState } from 'react';

interface ContentIdeasTabProps {
  report: GrowthReport;
}

export default function ContentIdeasTab({ report }: ContentIdeasTabProps) {
  const { postingFrequency, engagementQuality, brandingConsistency, summary, contentIdeas, calendar } = report.socialMedia;
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedCalendarIndex, setCopiedCalendarIndex] = useState<number | null>(null);

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Instagram': return Instagram;
      case 'Facebook': return Facebook;
      case 'Email': return Mail;
      case 'Google': return Globe;
      default: return Share2;
    }
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'Instagram': return 'text-pink-500 bg-pink-50 border-pink-100';
      case 'Facebook': return 'text-blue-500 bg-blue-50 border-blue-100';
      case 'Email': return 'text-purple-500 bg-purple-50 border-purple-100';
      case 'Google': return 'text-red-500 bg-red-50 border-red-100';
      default: return 'text-slate-500 bg-slate-50 border-slate-100';
    }
  };

  const handleCopyText = (text: string, index: number, isCalendar: boolean) => {
    navigator.clipboard.writeText(text);
    if (isCalendar) {
      setCopiedCalendarIndex(index);
      setTimeout(() => setCopiedCalendarIndex(null), 1500);
    } else {
      setCopiedIndex(index);
      setTimeout(() => setCopiedIndex(null), 1500);
    }
  };

  const filteredCalendar = selectedPlatform === 'All'
    ? calendar
    : calendar.filter(item => item.platform === selectedPlatform);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-slate-900">Social Media Review & Planner</h2>
        <p className="text-sm text-slate-500 mt-1">
          Review social media engagement, explore tailored post concepts, and download a pre-written 30-day posting calendar.
        </p>
      </div>

      {/* Social Audit Analytics Scoreboard Card */}
      <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-1.5 md:border-r border-slate-100 pr-4">
          <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">Posting Frequency</span>
          <p className="text-sm font-bold text-slate-900">{postingFrequency}</p>
          <p className="text-xs text-slate-500 leading-normal">How often your brand publishes organic updates.</p>
        </div>
        <div className="space-y-1.5 md:border-r border-slate-100 px-0 md:px-4">
          <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">Engagement Quality</span>
          <p className="text-sm font-bold text-slate-900">{engagementQuality}</p>
          <p className="text-xs text-slate-500 leading-normal">Average interaction index (Likes, shares, comments).</p>
        </div>
        <div className="space-y-1.5 pl-0 md:pl-4">
          <span className="text-[10px] font-bold text-slate-400 font-mono uppercase">Branding Consistency</span>
          <p className="text-sm font-bold text-slate-900">{brandingConsistency}</p>
          <p className="text-xs text-slate-500 leading-normal">Visual continuity and typographic templates.</p>
        </div>
      </div>

      {/* Strategic AI Social Advice */}
      <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl flex items-start gap-4 leading-normal text-slate-600 text-sm">
        <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white shrink-0">
          <Sparkles className="w-4 h-4 text-emerald-400" />
        </div>
        <p className="font-medium text-slate-700 leading-relaxed">
          <strong className="block text-xs uppercase font-mono text-slate-400 mb-1">AI Social Optimization Note:</strong>
          "{summary}"
        </p>
      </div>

      {/* Recommended Content Templates Section */}
      <div className="space-y-6">
        <div>
          <h3 className="text-base font-display font-bold text-slate-900">Tailored Social Post Templates</h3>
          <p className="text-xs text-slate-500 mt-1">High-impact captions pre-configured with local tags for direct copy-paste.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {contentIdeas.map((idea, idx) => (
            <div key={idx} className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col justify-between space-y-6 relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                    {idea.type}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-bold border border-emerald-100 bg-emerald-50 text-emerald-600 font-mono">
                    High Conversion
                  </span>
                </div>

                <h4 className="font-bold text-slate-900 text-sm leading-snug">{idea.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{idea.description}</p>

                {/* Pre-written Copy Box */}
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-xs text-slate-700 italic select-all leading-normal relative group">
                  "{idea.caption}"
                  <div className="flex flex-wrap gap-1 mt-3">
                    {idea.hashtags.map((h, i) => (
                      <span key={i} className="text-[10px] text-blue-600 font-semibold font-mono">{h}</span>
                    ))}
                  </div>
                </div>
              </div>

              <button
                onClick={() => handleCopyText(`${idea.caption}\n\n${idea.hashtags.join(' ')}`, idx, false)}
                className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied to Clipboard!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Post Template
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 30-Day Posting Calendar */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-display font-bold text-slate-900 flex items-center gap-1.5">
              <Calendar className="w-5 h-5 text-emerald-500" />
              Interactive 30-Day Content Calendar
            </h3>
            <p className="text-xs text-slate-500 mt-1">Staggered social prompts across 30 days. Click to view copy.</p>
          </div>

          {/* Platform Filters */}
          <div className="flex flex-wrap gap-1">
            {['All', 'Instagram', 'Facebook', 'Google', 'Email'].map((plat) => (
              <button
                key={plat}
                onClick={() => setSelectedPlatform(plat)}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border ${
                  selectedPlatform === plat
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
                }`}
              >
                {plat}
              </button>
            ))}
          </div>
        </div>

        {/* Calendar Staggered Timeline Grid */}
        <div className="divide-y divide-slate-100">
          {filteredCalendar.map((item, idx) => {
            const PlatIcon = getPlatformIcon(item.platform);
            return (
              <div key={idx} className="py-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between group">
                <div className="flex gap-4 items-start md:items-center">
                  {/* Day marker */}
                  <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex flex-col items-center justify-center font-mono shrink-0">
                    <span className="text-[9px] text-slate-400 font-bold leading-none uppercase">Day</span>
                    <span className="text-base font-black leading-none mt-1">{item.day}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1 text-[9px] font-bold px-2 py-0.5 rounded-full border ${getPlatformColor(item.platform)}`}>
                        <PlatIcon className="w-3 h-3" />
                        {item.platform}
                      </span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-mono">
                        {item.type || 'Campaign Prompt'}
                      </span>
                    </div>
                    <h5 className="font-bold text-slate-900 text-sm leading-snug">{item.topic}</h5>
                    <p className="text-xs text-slate-500 leading-normal max-w-2xl">{item.caption}</p>
                    {item.hashtags && item.hashtags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {item.hashtags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-[9px] text-blue-500 font-semibold font-mono">{tag}</span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => handleCopyText(`${item.topic}\n\n${item.caption}\n\n${item.hashtags?.join(' ') || ''}`, idx, true)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 text-[10px] font-bold text-slate-600 hover:bg-slate-50 opacity-0 group-hover:opacity-100 md:opacity-100 transition-opacity"
                >
                  {copiedCalendarIndex === idx ? (
                    <span className="text-emerald-500 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      COPIED
                    </span>
                  ) : (
                    <span>COPY PROMPT</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
