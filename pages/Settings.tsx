
import React from 'react';
import { 
  User, 
  Lock, 
  Bell, 
  Shield, 
  Globe, 
  Database,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

const Settings: React.FC = () => {
  const sections = [
    { title: 'Profile Information', desc: 'Manage your public persona and contact details.', icon: <User className="text-indigo-600" /> },
    { title: 'Security & Access', desc: 'Password, 2FA, and login history.', icon: <Lock className="text-emerald-600" /> },
    { title: 'Notification Preferences', desc: 'Choose what alerts you receive and how.', icon: <Bell className="text-amber-600" /> },
    { title: 'Roles & Permissions', desc: 'Control user access levels across the organization.', icon: <Shield className="text-rose-600" /> },
    { title: 'Regional & Language', desc: 'Timezones, date formats, and localization.', icon: <Globe className="text-blue-600" /> },
    { title: 'Data Management', desc: 'Backup, recovery, and data retention policies.', icon: <Database className="text-slate-600" /> },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Profile Sidebar */}
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden text-center p-8">
          <div className="w-24 h-24 bg-indigo-100 rounded-full mx-auto flex items-center justify-center text-indigo-700 text-3xl font-bold border-4 border-white shadow-lg ring-1 ring-indigo-50">
            AJ
          </div>
          <h3 className="text-xl font-bold text-slate-900 mt-4">Alex Johnson</h3>
          <p className="text-slate-500 text-sm font-medium">System Administrator</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded uppercase tracking-wider">Super Admin</span>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-100 space-y-4">
            <button className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
              Edit Profile
            </button>
            <button className="w-full py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold text-sm hover:bg-slate-50 transition-colors">
              Public Portfolio
            </button>
          </div>
        </div>

        <div className="bg-indigo-600 rounded-2xl p-6 text-white shadow-xl shadow-indigo-200">
          <h4 className="font-bold flex items-center gap-2 mb-2">
            Industrial Pro Plan <ExternalLink size={16} />
          </h4>
          <p className="text-indigo-100 text-xs mb-6">You are currently using the enterprise license which supports up to 500 workers and 20 departments.</p>
          <div className="w-full bg-white/20 h-1.5 rounded-full mb-2">
            <div className="bg-white h-1.5 rounded-full w-[65%]"></div>
          </div>
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-indigo-200">
            <span>325 Active Slots</span>
            <span>500 Limit</span>
          </div>
        </div>
      </div>

      {/* Settings Options */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="divide-y divide-slate-100">
            {sections.map((section, idx) => (
              <button key={idx} className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition-all text-left group">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-white transition-colors">
                    {section.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{section.title}</h4>
                    <p className="text-sm text-slate-500">{section.desc}</p>
                  </div>
                </div>
                <ChevronRight className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" size={20} />
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6 bg-rose-50 rounded-2xl border border-rose-100 flex items-center justify-between">
          <div>
            <h4 className="font-bold text-rose-900">Danger Zone</h4>
            <p className="text-sm text-rose-700">Deactivate your administrative access or delete the organization instance.</p>
          </div>
          <button className="px-4 py-2 bg-rose-600 text-white rounded-lg text-sm font-bold hover:bg-rose-700 transition-colors">
            Manage Access
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
