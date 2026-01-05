
import React, { useEffect, useState } from 'react';
import { 
  LogIn, 
  CheckCircle2, 
  Clock, 
  Settings, 
  Filter,
  Download,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { apiService, ConnectivityError } from '../api';
import { AuditEvent } from '../types';
import { MOCK_HISTORY } from '../constants';

const History: React.FC = () => {
  const [events, setEvents] = useState<AuditEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await apiService.getAuditLogs();
      setEvents(res.events || []);
      setError(null);
    } catch (err) {
      if (err instanceof ConnectivityError) {
        setEvents(MOCK_HISTORY);
        setError("Operating in Demo Mode: Compliance Log Offline.");
      } else {
        setError("Compliance log unavailable.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);

  const handleExport = () => {
    if (error) {
      alert("Export unavailable in Demo Mode.");
      return;
    }
    window.open(apiService.getExportUrl(), '_blank');
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'auth': return <LogIn size={16} className="text-indigo-600" />;
      case 'task': return <CheckCircle2 size={16} className="text-emerald-600" />;
      case 'shift': return <Clock size={16} className="text-amber-600" />;
      default: return <Settings size={16} className="text-slate-600" />;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      {error && (
        <div className="p-3 bg-amber-50 border-b border-amber-100 text-amber-800 text-xs flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle size={14} />
            <span className="font-semibold">{error}</span>
          </div>
        </div>
      )}

      <div className="p-6 border-b border-slate-100 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-slate-900">Audit & Compliance Engine</h3>
          <p className="text-xs text-slate-500 mt-0.5">Automated recording of all factory nexus interaction.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={fetchLogs}
            className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <Filter size={20} />
          </button>
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-sm font-semibold hover:bg-black transition-colors"
          >
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      <div className="p-8">
        {loading && events.length === 0 ? (
          <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-slate-300" size={40} /></div>
        ) : (
          <div className="relative border-l-2 border-slate-100 ml-4 space-y-10">
            {events.map((event) => (
              <div key={event.id} className="relative">
                <div className="absolute -left-[45px] top-0 w-10 h-10 bg-white border border-slate-100 rounded-xl flex items-center justify-center shadow-sm">
                  {getTypeIcon(event.type)}
                </div>
                
                <div className="ml-6">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">
                    <span>{new Date(event.timestamp).toLocaleString()}</span>
                    <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                    <span className={`px-1.5 py-0.5 rounded ${
                      event.type === 'auth' ? 'bg-indigo-50 text-indigo-600' :
                      event.type === 'task' ? 'bg-emerald-50 text-emerald-600' :
                      event.type === 'shift' ? 'bg-amber-50 text-amber-600' :
                      'bg-slate-50 text-slate-500'
                    }`}>{event.type}</span>
                  </div>
                  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100 hover:bg-white hover:shadow-md transition-all">
                    <p className="text-sm font-semibold text-slate-900">{event.action}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="w-5 h-5 bg-slate-200 rounded-full flex items-center justify-center text-[8px] font-bold">
                        {event.user?.charAt(0) || 'S'}
                      </div>
                      <span className="text-xs text-slate-600 font-medium">Performed by {event.user || 'System'}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {events.length === 0 && (
              <div className="text-center text-slate-400 font-medium py-10 italic">No audit records found for the current period.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
