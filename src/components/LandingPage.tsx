import { 
  Sparkles, 
  Search, 
  Calendar, 
  Users, 
  MapPin, 
  ShieldCheck, 
  TrendingUp, 
  ChevronRight,
  ArrowRight,
  CheckCircle,
  Award
} from 'lucide-react';

interface LandingPageProps {
  onAnalyzeClick: () => void;
  onViewSampleClick: () => void;
}

export default function LandingPage({ onAnalyzeClick, onViewSampleClick }: LandingPageProps) {
  const features = [
    {
      title: "AI Business Audit",
      description: "Get a comprehensive Business Health Score weighing website responsiveness, maps authority, and local sentiment.",
      icon: ShieldCheck,
      color: "text-blue-500 bg-blue-50 border-blue-100"
    },
    {
      title: "Google Profile Analysis",
      description: "Audit map pack positions, citation accuracy across local indexes, and local review velocities.",
      icon: MapPin,
      color: "text-red-500 bg-red-50 border-red-100"
    },
    {
      title: "Social Media Review",
      description: "Receive posting frequency assessments, branding reviews, and immediate engagement suggestions.",
      icon: Calendar,
      color: "text-pink-500 bg-pink-50 border-pink-100"
    },
    {
      title: "Local SEO Recommendations",
      description: "Check localized keyword demand rankings and check off action steps on our interactive optimizer.",
      icon: Search,
      color: "text-amber-500 bg-amber-50 border-amber-100"
    },
    {
      title: "Competitor Insights",
      description: "Evaluate regional market shares and identify competitors' weaknesses to acquire more clients.",
      icon: Users,
      color: "text-purple-500 bg-purple-50 border-purple-100"
    },
    {
      title: "Growth Roadmap",
      description: "Deploy an AI-generated 30/60/90-day execution calendar defining costs, efforts, and outcomes.",
      icon: TrendingUp,
      color: "text-emerald-500 bg-emerald-50 border-emerald-100"
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col justify-between overflow-x-hidden animate-fade-in">
      {/* Header Navigation */}
      <header className="max-w-7xl mx-auto w-full px-6 py-6 flex justify-between items-center bg-transparent z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-base shadow-sm">
            GP
          </div>
          <div>
            <h1 className="font-bold text-slate-900 text-sm tracking-tight leading-none">GrowthPilot</h1>
            <span className="text-[9px] text-emerald-600 font-mono tracking-widest font-semibold uppercase">AI GROWTH ENGINE</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={onViewSampleClick}
            id="btn-nav-sample"
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors hidden sm:inline"
          >
            Explore Sample Report
          </button>
          <button 
            onClick={onAnalyzeClick}
            id="btn-nav-analyze"
            className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all"
          >
            Analyze Now
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12 md:py-24 space-y-24">
        <div className="text-center space-y-6 max-w-3xl mx-auto relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-widest font-mono">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            Empowering Local Business Owners
          </span>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-slate-900 tracking-tight leading-[1.1]">
            Grow Your Local Business with AI
          </h2>

          <p className="text-slate-500 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Get instant insights, marketing recommendations, SEO audits, and social media strategies tailored to your business.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={onAnalyzeClick}
              id="btn-hero-analyze"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-emerald-500/15 transition-all group"
            >
              Analyze My Business
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={onViewSampleClick}
              id="btn-hero-sample"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-200 px-8 py-4 rounded-xl text-sm font-semibold shadow-sm transition-all"
            >
              View Sample Report
            </button>
          </div>

          {/* Social Proof badge */}
          <div className="pt-6 text-slate-400 text-[10px] font-mono tracking-wider font-semibold uppercase flex items-center justify-center gap-2">
            <span>✓ SECURE SERVER PROXIED</span>
            <span>•</span>
            <span>✓ ZERO COOKIE TRACKING</span>
          </div>
        </div>

        {/* Feature Bento Grid */}
        <div className="space-y-8 pt-10">
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-display font-bold text-slate-900 tracking-tight">Full-Stack Local Diagnostic Suite</h3>
            <p className="text-xs text-slate-400 font-semibold font-mono tracking-wider uppercase">ALL THE SAAS POWER YOU NEED</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div 
                  key={idx} 
                  onClick={onAnalyzeClick}
                  className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${feat.color} shadow-sm group-hover:scale-110 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-bold text-slate-900 text-base leading-snug">{feat.title}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed">{feat.description}</p>
                    </div>
                  </div>
                  <div className="pt-4 flex items-center text-xs font-bold text-slate-400 group-hover:text-slate-900 transition-colors gap-1">
                    Audit diagnostic
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works Section */}
        <div className="bg-slate-900 text-white rounded-2xl p-8 md:p-12 border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="text-center space-y-2 mb-12">
            <span className="text-[9px] font-bold tracking-widest text-emerald-400 font-mono uppercase">TRANSPARENT AI OPERATIONS</span>
            <h3 className="text-2xl md:text-3xl font-display font-bold tracking-tight text-white">How GrowthPilot Works</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-3 relative">
              <div className="text-3xl font-black text-slate-800 font-mono">01</div>
              <h4 className="font-bold text-white text-sm">Enter Business Info</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Provide name, city, industry, and GBP links in our responsive intake wizard.</p>
            </div>
            <div className="space-y-3 relative">
              <div className="text-3xl font-black text-slate-800 font-mono">02</div>
              <h4 className="font-bold text-white text-sm">AI Scan Pipeline</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Our Express backend triggers server-side Gemini queries to evaluate gaps.</p>
            </div>
            <div className="space-y-3 relative">
              <div className="text-3xl font-black text-slate-800 font-mono">03</div>
              <h4 className="font-bold text-white text-sm">Visual Dashboard</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Instantly explore scores, competitor analysis, reviews checklists, and calendars.</p>
            </div>
            <div className="space-y-3 relative">
              <div className="text-3xl font-black text-slate-800 font-mono">04</div>
              <h4 className="font-bold text-white text-sm">Deploy & Elevate</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Print PDF roadmaps, use social templates, and track your local map pac upgrades.</p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-12 text-center text-xs text-slate-400">
        <div className="max-w-7xl mx-auto px-6 space-y-4">
          <div className="flex justify-center items-center gap-2">
            <span className="font-bold text-slate-900 font-mono">GrowthPilot AI SaaS Suite</span>
          </div>
          <p>© 2026 GrowthPilot. All Rights Reserved. Empowering brick-and-mortar communities globally.</p>
        </div>
      </footer>
    </div>
  );
}
