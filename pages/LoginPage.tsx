
import React, { useState } from 'react';
import { 
  Lock, 
  Mail, 
  Loader2, 
  AlertCircle, 
  ShieldCheck,
  Building2,
  ChevronRight
} from 'lucide-react';
import { apiService } from '../api';

interface LoginPageProps {
  onLoginSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('admin@yudiz.com');
  const [password, setPassword] = useState('Admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Sanitize inputs by trimming whitespace
    const sanitizedEmail = email.trim();
    const sanitizedPassword = password.trim();

    try {
      const response = await apiService.login({ email: sanitizedEmail, password: sanitizedPassword });
      
      if (response && response.accessToken) {
        localStorage.setItem('nexus_access_token', response.accessToken);
        onLoginSuccess();
      } else {
        throw new Error("Invalid response format from Nexus Core.");
      }
    } catch (err: any) {
      console.error("Login sequence interrupted:", err);
      
      // Fallback logic for demo purposes if the industrial core is offline
      if (err.message.includes("Unable to establish link") || err.message.includes("Network Error")) {
        if (sanitizedEmail === 'admin@yudiz.com' && sanitizedPassword === 'Admin123') {
          console.warn("Nexus Core offline. Granting Local Bypass for demo credentials.");
          localStorage.setItem('nexus_access_token', 'demo_nexus_token_v1');
          onLoginSuccess();
          return;
        }
      }
      
      setError(err.message || "Access Denied. Check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
      {/* Abstract Industrial Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-600 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md px-6 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200/50 backdrop-blur-xl">
          <div className="p-8 text-center border-b border-slate-100">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-200">
              <Building2 className="text-white" size={32} />
            </div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Industrial Nexus</h2>
            <p className="text-slate-500 text-sm mt-2 font-medium">Enterprise Management Platform</p>
          </div>

          <div className="p-8">
            {error && (
              <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-3 text-rose-700 text-sm animate-in fade-in slide-in-from-top-2">
                <AlertCircle size={18} className="flex-shrink-0" />
                <p className="font-semibold">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Corporate Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="email" 
                    required
                    autoComplete="email"
                    spellCheck="false"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium"
                    placeholder="name@company.com"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Access Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input 
                    type="password" 
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all font-medium"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between py-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
                  <span className="text-xs text-slate-500 font-semibold group-hover:text-slate-700 transition-colors">Remember device</span>
                </label>
                <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors">Forgot Password?</button>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 disabled:opacity-70 disabled:pointer-events-none"
              >
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>Verifying Identity...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck size={20} />
                    <span>Establish Nexus Link</span>
                    <ChevronRight size={16} className="ml-1 opacity-50" />
                  </>
                )}
              </button>
            </form>
          </div>

          <div className="p-6 bg-slate-50 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-medium">
              Protected by Nexus Security Protocols. <br/>
              <span className="text-slate-500">Authorized Personnel Only.</span>
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">Yudiz Industrial Solutions v1.0.4</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
