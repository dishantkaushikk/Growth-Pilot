import { 
  Settings, 
  CreditCard, 
  Key, 
  User, 
  HelpCircle, 
  Check, 
  Building2,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useState } from 'react';

export default function SettingsTab() {
  const [profile, setProfile] = useState({
    name: "kaushikdishant2005@gmail.com",
    company: "My Consulting Group",
    role: "Business Owner / Consultant"
  });

  const [copiedKey, setCopiedKey] = useState<boolean>(false);

  const handleCopyMockKey = () => {
    navigator.clipboard.writeText("gp_live_83hf71k9a2j5n6q4r8s9t0v1");
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 1500);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Tab Header */}
      <div>
        <h2 className="text-2xl font-display font-bold text-slate-900">Platform Settings</h2>
        <p className="text-sm text-slate-500 mt-1">
          Manage your GrowthPilot AI account, billing plans, and secure server-side API keys.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: General Profile & SaaS Sub */}
        <div className="lg:col-span-2 space-y-8">
          {/* Section 1: User Profile */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <User className="w-4 h-4 text-slate-400" />
              General Account Info
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider block">Authorized Email Address</label>
                <input 
                  type="text" 
                  disabled 
                  value={profile.name} 
                  className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-500 font-medium cursor-not-allowed" 
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider block">Consultancy Agency / Company</label>
                <input 
                  type="text" 
                  value={profile.company} 
                  onChange={(e) => setProfile({...profile, company: e.target.value})}
                  className="w-full bg-white border border-slate-200 p-3 rounded-xl text-xs text-slate-700 font-medium focus:border-slate-400 focus:outline-none" 
                />
              </div>
            </div>
          </div>

          {/* Section 2: Secure Server API Keys */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Key className="w-4 h-4 text-slate-400" />
              Secure API Configurations
            </h3>

            <div className="space-y-4">
              <div className="bg-emerald-50/20 border border-emerald-500/10 p-5 rounded-2xl flex gap-3 leading-relaxed">
                <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="text-xs font-bold text-emerald-900 uppercase font-mono block">GEMINI_API_KEY status</span>
                  <p className="text-xs text-slate-600">
                    The platform automatically injects your <strong>Gemini API Key</strong> on the server. Your key remains fully encrypted and hidden from browser developer consoles, ensuring enterprise-grade secret safety.
                  </p>
                </div>
              </div>

              {/* Mock Client Token */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[10px] font-bold text-slate-400 uppercase font-mono tracking-wider block">GrowthPilot Client Secret Token</label>
                <div className="flex gap-2">
                  <input 
                    type="password" 
                    disabled 
                    value="gp_live_83hf71k9a2j5n6q4r8s9t0v1" 
                    className="w-full bg-slate-50 border border-slate-200 p-3 rounded-xl text-xs text-slate-400 font-mono select-all shrink cursor-not-allowed" 
                  />
                  <button 
                    onClick={handleCopyMockKey}
                    className="px-4 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
                  >
                    {copiedKey ? (
                      <span className="text-emerald-600 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Copied
                      </span>
                    ) : (
                      <span>Copy Token</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Subscription Details */}
        <div className="bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider font-mono inline-block">
              SaaS Subscription
            </span>
            <div>
              <h3 className="text-lg font-display font-bold text-slate-900">GrowthPilot Pro Plan</h3>
              <p className="text-xs text-slate-500 mt-0.5">Automated local consulting license.</p>
            </div>

            <div className="text-2xl font-black text-slate-900 pt-2 border-t border-slate-200">
              $99<span className="text-xs text-slate-400 font-medium">/month</span>
            </div>

            {/* Included features list */}
            <ul className="space-y-3 text-xs text-slate-600 pt-2 font-medium">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Unlimited local audits and roadmaps
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Real-time Gemini AI Generation
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Interactive 30-Day social posting calendars
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                White-label PDF exports & printing
              </li>
            </ul>
          </div>

          <button 
            disabled
            className="w-full flex items-center justify-center gap-1.5 bg-slate-900 text-white py-3 rounded-xl text-xs font-bold font-mono opacity-80 cursor-not-allowed uppercase"
          >
            <CreditCard className="w-4 h-4" />
            Manage Subscription
          </button>
        </div>
      </div>
    </div>
  );
}
