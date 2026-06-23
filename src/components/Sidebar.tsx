import { 
  LayoutDashboard, 
  ShieldCheck, 
  TrendingUp, 
  Search, 
  Calendar, 
  Users, 
  FileText, 
  Settings, 
  LogOut,
  Building2
} from 'lucide-react';
import { GrowthReport } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  report: GrowthReport;
  onReset: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, report, onReset }: SidebarProps) {
  const menuItems = [
    { id: 'overview', name: 'Overview', icon: LayoutDashboard },
    { id: 'audit', name: 'Business Audit', icon: ShieldCheck },
    { id: 'marketing', name: 'Marketing', icon: TrendingUp },
    { id: 'seo', name: 'Local SEO', icon: Search },
    { id: 'competitors', name: 'Competitors', icon: Users },
    { id: 'content', name: 'Content Ideas', icon: Calendar },
    { id: 'reports', name: 'Reports', icon: FileText },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <aside id="dashboard-sidebar" className="w-64 bg-slate-900 text-slate-100 flex flex-col h-screen sticky top-0 select-none border-r border-slate-800 shrink-0">
      {/* Brand Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="font-bold text-lg tracking-tight text-white font-sans">GrowthPilot AI</span>
      </div>

      {/* Active Business Mini Card */}
      <div className="px-4 mb-4">
        <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-800/80 flex items-center gap-2.5">
          <div className="w-7 h-7 rounded bg-slate-800 flex items-center justify-center text-slate-400">
            <Building2 className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-white truncate">{report.businessDetails.name}</p>
            <p className="text-[10px] text-slate-400 truncate">{report.businessDetails.industry}</p>
          </div>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive 
                  ? 'bg-slate-800 text-emerald-400 font-semibold' 
                  : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-white'}`} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Subscription Card */}
      <div className="p-4">
        <div className="bg-slate-800 rounded-xl p-4 border border-slate-700/30">
          <p className="text-[9px] text-slate-400 uppercase tracking-widest font-bold font-mono">Current Plan</p>
          <p className="text-sm font-bold text-white mt-0.5">Pro Subscription</p>
          <div className="w-full bg-slate-700 h-1 rounded-full mt-2.5 overflow-hidden">
            <div className="bg-emerald-500 h-1 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/20">
        <button
          id="btn-sidebar-reset"
          onClick={onReset}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:bg-slate-800 hover:text-white transition-all border border-slate-800"
        >
          <LogOut className="w-3.5 h-3.5" />
          Analyze New Business
        </button>
      </div>
    </aside>
  );
}
