
import React, { useEffect, useState } from 'react';
import { 
  Sun, 
  Moon, 
  Sunset, 
  Clock, 
  UserPlus, 
  RefreshCw,
  MoreVertical,
  Calendar,
  Loader2,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react';
import { apiService, ConnectivityError } from '../api';
import { Shift } from '../types';

const Shifts: React.FC = () => {
  const [shifts, setShifts] = useState<Shift[]>([]);
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actioningId, setActioningId] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await apiService.getTodayShifts();
      setShifts(res.shifts || []);
      setSummary(res.summary || null);
      setError(null);
    } catch (err) {
      if (err instanceof ConnectivityError) {
        setError("Operating in Demo Mode: Industrial Core Unreachable.");
        // Simulated Shift Data for Offline Demo
        setShifts([
          { id: 's1', userId: '1', userName: 'John Smith', shift: 'Morning', date: '2024-05-18', status: 'Active', checkInTime: '2024-05-18T08:00:00Z' },
          { id: 's2', userId: '2', userName: 'Alice Wong', shift: 'Morning', date: '2024-05-18', status: 'Active', checkInTime: '2024-05-18T08:05:00Z' },
          { id: 's3', userId: '3', userName: 'Robert Garcia', shift: 'Evening', date: '2024-05-18', status: 'Scheduled' },
          { id: 's4', userId: '4', userName: 'Michael Chen', shift: 'Night', date: '2024-05-18', status: 'Scheduled' },
        ]);
        setSummary({
          morning: { total: 12, active: 10, absent: 2 },
          evening: { total: 8, active: 0, absent: 0 },
          night: { total: 6, active: 0, absent: 0 },
        });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCheckIn = async (id: string) => {
    try {
      setActioningId(id);
      await apiService.checkIn(id);
      await fetchData();
    } catch (err: any) {
      if (err instanceof ConnectivityError) {
        setShifts(prev => prev.map(s => s.id === id ? { ...s, status: 'Active', checkInTime: new Date().toISOString() } as Shift : s));
      } else {
        alert(err.message);
      }
    } finally {
      setActioningId(null);
    }
  };

  const handleCheckOut = async (id: string) => {
    try {
      setActioningId(id);
      await apiService.checkOut(id);
      await fetchData();
    } catch (err: any) {
      if (err instanceof ConnectivityError) {
        setShifts(prev => prev.map(s => s.id === id ? { ...s, status: 'Completed', checkOutTime: new Date().toISOString() } as Shift : s));
      } else {
        alert(err.message);
      }
    } finally {
      setActioningId(null);
    }
  };

  const SHIFT_TYPES = [
    { name: 'Morning', icon: <Sun size={20} className="text-amber-500" />, stats: summary?.morning, color: 'border-amber-500' },
    { name: 'Evening', icon: <Sunset size={20} className="text-orange-500" />, stats: summary?.evening, color: 'border-orange-500' },
    { name: 'Night', icon: <Moon size={20} className="text-indigo-500" />, stats: summary?.night, color: 'border-indigo-500' },
  ];

  return (
    <div className="space-y-8">
      {error && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} />
            <span className="font-medium">{error}</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-200 rounded text-[10px] font-bold uppercase">Cached View</span>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {SHIFT_TYPES.map((type) => (
          <div key={type.name} className={`bg-white rounded-xl border-l-4 ${type.color} p-6 shadow-sm`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                {type.icon}
                <h3 className="font-bold text-slate-900">{type.name} Shift</h3>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="text-center p-2 bg-slate-50 rounded-lg">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Total</p>
                <p className="text-lg font-bold text-slate-900">{type.stats?.total || 0}</p>
              </div>
              <div className="text-center p-2 bg-emerald-50 rounded-lg">
                <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-tighter">Active</p>
                <p className="text-lg font-bold text-emerald-600">{type.stats?.active || 0}</p>
              </div>
              <div className="text-center p-2 bg-rose-50 rounded-lg">
                <p className="text-[10px] font-bold text-rose-400 uppercase tracking-tighter">Absent</p>
                <p className="text-lg font-bold text-rose-600">{type.stats?.absent || 0}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="text-slate-400" />
            <h3 className="font-bold text-slate-900">Live Operation Roster</h3>
            <span className="animate-pulse flex items-center gap-1.5 px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded uppercase">
              <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full"></div>
              {error ? 'Simulated' : 'Real-time'}
            </span>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={fetchData}
              className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} /> Sync
            </button>
            <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700">
              <UserPlus size={14} /> Assign Shift
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Personnel</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Duty</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Timeline</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && shifts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-slate-400">
                    <Loader2 className="animate-spin mx-auto mb-2" size={24} />
                    Polling latest telemetry...
                  </td>
                </tr>
              ) : shifts.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center font-bold text-xs text-slate-500">
                        {item.userName.charAt(0)}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{item.userName}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 px-2 py-1 bg-slate-100 rounded-md inline-flex">
                      {item.shift === 'Morning' ? <Sun size={12} className="text-amber-500" /> : <Moon size={12} />}
                      {item.shift}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-xs">
                    <p className="text-slate-500 font-medium">In: <span className="text-slate-900">{item.checkInTime ? new Date(item.checkInTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}</span></p>
                    <p className="text-slate-500 font-medium mt-1">Out: <span className="text-slate-900">{item.checkOutTime ? new Date(item.checkOutTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : '--:--'}</span></p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                      item.status === 'Active' ? 'bg-emerald-100 text-emerald-700' :
                      item.status === 'Completed' ? 'bg-indigo-100 text-indigo-700' :
                      'bg-slate-100 text-slate-700'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      {item.status === 'Scheduled' && (
                        <button 
                          disabled={actioningId === item.id}
                          onClick={() => handleCheckIn(item.id)}
                          className="flex items-center gap-1 px-3 py-1 bg-emerald-600 text-white text-xs font-bold rounded-lg hover:bg-emerald-700 disabled:opacity-50"
                        >
                          {actioningId === item.id ? <Loader2 size={12} className="animate-spin" /> : <CheckCircle size={12} />} Check In
                        </button>
                      )}
                      {item.status === 'Active' && (
                        <button 
                          disabled={actioningId === item.id}
                          onClick={() => handleCheckOut(item.id)}
                          className="flex items-center gap-1 px-3 py-1 bg-rose-600 text-white text-xs font-bold rounded-lg hover:bg-rose-700 disabled:opacity-50"
                        >
                          {actioningId === item.id ? <Loader2 size={12} className="animate-spin" /> : <XCircle size={12} />} Check Out
                        </button>
                      )}
                      <button className="p-1 text-slate-400 hover:text-slate-900"><MoreVertical size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Shifts;
