import { GrowthReport } from '../types';
import { 
  FileText, 
  Printer, 
  Download, 
  CheckCircle2, 
  Sparkles, 
  MapPin, 
  Calendar, 
  TrendingUp,
  Search,
  Users
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface ReportsTabProps {
  report: GrowthReport;
  autoPrint?: boolean;
  onPrintCompleted?: () => void;
}

export default function ReportsTab({ report, autoPrint, onPrintCompleted }: ReportsTabProps) {
  const [isExporting, setIsExporting] = useState<boolean>(false);

  const handlePrint = () => {
    setIsExporting(true);
    setTimeout(() => {
      window.print();
      setIsExporting(false);
    }, 500);
  };

  useEffect(() => {
    if (autoPrint) {
      handlePrint();
      if (onPrintCompleted) {
        onPrintCompleted();
      }
    }
  }, [autoPrint]);

  return (
    <div className="space-y-8 animate-fade-in print:p-0">
      {/* Tab Header (Hidden on print) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900">Report Generator</h2>
          <p className="text-sm text-slate-500 mt-1">
            Export a full, white-labeled client-ready growth audit containing the Executive Summary, scores, and roadmaps.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            id="btn-print-report"
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save PDF Report
          </button>
        </div>
      </div>

      {/* Main Printable Document Binder Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 space-y-10 max-w-4xl mx-auto print:border-none print:shadow-none print:p-0">
        
        {/* Document Header */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-6 h-6 rounded bg-emerald-500 flex items-center justify-center text-slate-900 font-bold text-xs">GP</span>
              <span className="text-xs font-extrabold tracking-widest text-slate-400 font-mono uppercase">GROWTHPILOT AUDIT</span>
            </div>
            <h1 className="text-3xl font-black text-slate-900 leading-none">{report.businessDetails.name}</h1>
            <p className="text-sm text-slate-500 font-medium mt-1">{report.businessDetails.industry} • {report.businessDetails.city}</p>
          </div>
          
          <div className="text-right font-mono text-[11px] text-slate-400">
            <p>REPORT ID: #{report.id.toUpperCase()}</p>
            <p>DATE: {new Date(report.createdAt).toLocaleDateString()}</p>
            <p className="text-emerald-500 font-bold mt-1">HEALTH SCORE: {report.scores.overallHealth}/100</p>
          </div>
        </div>

        {/* 1. Executive Summary */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono border-l-2 border-emerald-500 pl-3">
            I. Executive Summary
          </h2>
          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 leading-relaxed text-slate-700 text-sm">
            "{report.executiveSummary}"
          </div>
        </div>

        {/* 2. Score breakdown list */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono border-l-2 border-emerald-500 pl-3">
            II. Diagnostic Score Breakdown
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900">Online Presence</h4>
                <p className="text-[10px] text-slate-400 font-mono">Website, domain age, page speeds</p>
              </div>
              <span className="text-sm font-extrabold text-slate-800 bg-white px-2.5 py-1 rounded border border-slate-200 font-mono">
                {report.scores.onlinePresence.score}/100 (Grade {report.scores.onlinePresence.grade})
              </span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900">Social Media Review</h4>
                <p className="text-[10px] text-slate-400 font-mono">Reels, calendar frequency, captions</p>
              </div>
              <span className="text-sm font-extrabold text-slate-800 bg-white px-2.5 py-1 rounded border border-slate-200 font-mono">
                {report.scores.socialMedia.score}/100 (Grade {report.scores.socialMedia.grade})
              </span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900">Local SEO Index</h4>
                <p className="text-[10px] text-slate-400 font-mono">Google Maps pack position, citations</p>
              </div>
              <span className="text-sm font-extrabold text-slate-800 bg-white px-2.5 py-1 rounded border border-slate-200 font-mono">
                {report.scores.seo.score}/100 (Grade {report.scores.seo.grade})
              </span>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900">Customer Trust & Sentiment</h4>
                <p className="text-[10px] text-slate-400 font-mono">Review rating, count velocity</p>
              </div>
              <span className="text-sm font-extrabold text-slate-800 bg-white px-2.5 py-1 rounded border border-slate-200 font-mono">
                {report.scores.customerTrust.score}/100 (Grade {report.scores.customerTrust.grade})
              </span>
            </div>
          </div>
        </div>

        {/* 3. Core Recommendations */}
        <div className="space-y-4 break-before-page">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono border-l-2 border-emerald-500 pl-3">
            III. Key Strategic Growth Campaigns
          </h2>
          <div className="space-y-4">
            {report.marketingRecommendations.slice(0, 3).map((rec, i) => (
              <div key={i} className="p-5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-extrabold text-slate-900">{rec.title}</span>
                  <span className="font-mono text-[9px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    {rec.priority} Priority / {rec.impact} Impact
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-bold italic">"{rec.action}"</p>
                <p className="text-slate-600 text-xs leading-relaxed mt-1">{rec.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Timeline Roadmap */}
        <div className="space-y-4">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-widest font-mono border-l-2 border-emerald-500 pl-3">
            IV. 90-Day Implementation Roadmap
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse border border-slate-200 text-xs text-slate-700">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 font-bold uppercase tracking-wider font-mono text-[9px] text-slate-500">
                  <th className="p-3">Timeline</th>
                  <th className="p-3">Core Action Required</th>
                  <th className="p-3">Expected Business Outcome</th>
                  <th className="p-3 text-right">Cost Estimate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {report.roadmap.tasks.slice(0, 5).map((task, i) => (
                  <tr key={i} className="hover:bg-slate-50/50">
                    <td className="p-3 font-bold text-slate-900">{task.phase}</td>
                    <td className="p-3">{task.action}</td>
                    <td className="p-3 text-slate-500 italic">{task.expectedResult}</td>
                    <td className="p-3 text-right font-mono font-bold text-slate-800">{task.estimatedCost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Report Footer */}
        <div className="border-t border-slate-100 pt-8 flex justify-between items-center text-[10px] text-slate-400 font-mono">
          <span>GrowthPilot AI SaaS Platform</span>
          <span>© 2026 GrowthPilot. All Rights Reserved. Confidential Business Audit.</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}
