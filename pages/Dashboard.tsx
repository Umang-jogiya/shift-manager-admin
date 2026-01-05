
import React, { useEffect, useState } from 'react';
import { 
  Users as UsersIcon, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  TrendingUp,
  ArrowUpRight,
  Loader2,
  Factory
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { apiService } from '../api';
import { MOCK_USERS, MOCK_DEPARTMENTS, MOCK_TASKS } from '../constants';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<any>(null);
  const [deptDistribution, setDeptDistribution] = useState<any>([]);
  const [taskMix, setTaskMix] = useState<any>([]);
  const [factoryStatus, setFactoryStatus] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    const fetchAllDashboardData = async () => {
      try {
        setLoading(true);
        const [s, dist, mix, factory] = await Promise.all([
          apiService.getStats(),
          apiService.getDeptDistribution(),
          apiService.getTaskStatus(),
          apiService.getFactoryStatus()
        ]);
        
        setStats(s);
        setDeptDistribution(dist.departments || []);
        
        const mixArray = [
          { name: 'Pending', value: mix.pending || 0, color: '#f59e0b' },
          { name: 'In Progress', value: mix.inProgress || 0, color: '#6366f1' },
          { name: 'Completed', value: mix.completed || 0, color: '#10b981' },
          { name: 'Cancelled', value: mix.cancelled || 0, color: '#ef4444' },
        ];
        setTaskMix(mixArray);
        setFactoryStatus(factory);
        setIsDemoMode(false);
      } catch (err) {
        console.warn("Dashboard API unreachable, falling back to local vault:", err);
        setError("Industrial Core Link Offline. Operating in Local Cache Mode.");
        setIsDemoMode(true);
        loadMockData();
      } finally {
        setLoading(false);
      }
    };

    const loadMockData = () => {
      // Synthesize dashboard stats from constants
      setStats({
        totalUsers: MOCK_USERS.length,
        activeShifts: MOCK_USERS.filter(u => u.status === 'Active').length,
        pendingTasks: MOCK_TASKS.filter(t => t.status === 'Pending').length,
        completedTasks: MOCK_TASKS.filter(t => t.status === 'Completed').length
      });

      setDeptDistribution(MOCK_DEPARTMENTS.map(d => ({
        name: d.name,
        employeeCount: d.employeeCount,
        color: '#6366f1'
      })));

      setTaskMix([
        { name: 'Pending', value: MOCK_TASKS.filter(t => t.status === 'Pending').length, color: '#f59e0b' },
        { name: 'In Progress', value: MOCK_TASKS.filter(t => t.status === 'In Progress').length, color: '#6366f1' },
        { name: 'Completed', value: MOCK_TASKS.filter(t => t.status === 'Completed').length, color: '#10b981' },
        { name: 'Cancelled', value: 0, color: '#ef4444' },
      ]);

      setFactoryStatus({
        overallStatus: 'Operational',
        morningShift: { active: 24, total: 30, absent: 6 },
        eveningShift: { active: 18, total: 20, absent: 2 },
        nightShift: { active: 10, total: 15, absent: 5 }
      });
    };

    fetchAllDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-slate-500">
        <Loader2 className="animate-spin mb-4" size={40} />
        <p className="font-bold tracking-tight">Accessing Nexus Data Vault...</p>
      </div>
    );
  }

  const cards = [
    { label: 'Total Users', value: stats?.totalUsers || 0, icon: <UsersIcon className="text-blue-600" />, color: 'bg-blue-50' },
    { label: 'Active Shifts', value: stats?.activeShifts || 0, icon: <Clock className="text-indigo-600" />, color: 'bg-indigo-50' },
    { label: 'Pending Tasks', value: stats?.pendingTasks || 0, icon: <AlertCircle className="text-amber-600" />, color: 'bg-amber-50' },
    { label: 'Completed', value: stats?.completedTasks || 0, icon: <CheckCircle2 className="text-emerald-600" />, color: 'bg-emerald-50' },
  ];

  return (
    <div className="space-y-8">
      {error && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} />
            <span className="font-medium">{error}</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-200 rounded text-[10px] font-bold uppercase">Demo Mode</span>
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, i) => (
          <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2.5 rounded-lg ${card.color}`}>
                {card.icon}
              </div>
              <div className="flex items-center gap-1 text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs font-semibold">
                <TrendingUp size={12} /> {isDemoMode ? 'Cached' : 'Live'}
              </div>
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{card.label}</p>
              <h3 className="text-2xl font-bold text-slate-900 mt-1">{card.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-900">Workforce Distribution</h3>
            <button className="text-indigo-600 text-xs font-semibold flex items-center gap-1 hover:underline">
              View Analytics <ArrowUpRight size={14} />
            </button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={deptDistribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 11}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="employeeCount" fill="#6366f1" radius={[6, 6, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Task Lifecycle</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={taskMix}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {taskMix.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36} iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Factory Overview Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Factory className="text-indigo-600" size={20} />
            <h3 className="font-bold text-slate-900">Live Factory Pulse</h3>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            factoryStatus?.overallStatus === 'Operational' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'
          }`}>
            {factoryStatus?.overallStatus || 'Operational'}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Shift Segment</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Active Staff</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Absences</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Capacity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Morning Shift', data: factoryStatus?.morningShift },
                { name: 'Evening Shift', data: factoryStatus?.eveningShift },
                { name: 'Night Shift', data: factoryStatus?.nightShift },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm font-bold text-slate-900">{row.name}</td>
                  <td className="px-6 py-4 text-sm font-medium text-emerald-600">{row.data?.active || 0}</td>
                  <td className="px-6 py-4 text-sm font-medium text-rose-500">{row.data?.absent || 0}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-indigo-500 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${((row.data?.active || 0) / (row.data?.total || 1)) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-slate-500">
                        {Math.round(((row.data?.active || 0) / (row.data?.total || 1)) * 100)}%
                      </span>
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

export default Dashboard;
