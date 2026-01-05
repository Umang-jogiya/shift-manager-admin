
import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  MoreHorizontal, 
  Plus, 
  Loader2,
  AlertCircle
} from 'lucide-react';
import { Department } from '../types';
import { apiService, ConnectivityError } from '../api';
import { MOCK_DEPARTMENTS } from '../constants';

const Departments: React.FC = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDepts = async () => {
    try {
      setLoading(true);
      const res = await apiService.getDepartments();
      setDepartments(res.data || res || []);
      setError(null);
    } catch (err) {
      if (err instanceof ConnectivityError) {
        setDepartments(MOCK_DEPARTMENTS);
        setError("Operating in Demo Mode: Core Link Offline.");
      } else {
        setError("Failed to fetch departments.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDepts();
  }, []);

  return (
    <div className="space-y-8">
      {error && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} />
            <span className="font-medium">{error}</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-200 rounded text-[10px] font-bold uppercase">Demo Data</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Departments</h2>
          <p className="text-sm text-slate-500">Managing {departments.length} operational units.</p>
        </div>
        <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-all shadow-md">
          <Plus size={18} /> New Department
        </button>
      </div>

      {loading && departments.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 className="animate-spin mb-2" />
          <p className="text-sm font-medium">Connecting to Registry...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept) => (
            <div key={dept.id} className="bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-all group overflow-hidden">
              <div className={`h-1.5 w-full ${dept.color || 'bg-indigo-500'}`}></div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <Building2 className="text-slate-600" size={24} />
                  </div>
                  <button className="p-1.5 text-slate-400 hover:text-slate-900 rounded-lg">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{dept.name}</h3>
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-2">
                  <Users size={14} /> {dept.employeeCount || 0} Members
                </p>
                
                <div className="mt-6 pt-4 border-t border-slate-50">
                   <button className="text-indigo-600 text-sm font-bold hover:underline">View Operations</button>
                </div>
              </div>
            </div>
          ))}
          
          <button className="border-2 border-dashed border-slate-200 rounded-xl p-6 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-500 transition-all group min-h-[200px]">
            <Plus size={32} className="mb-2" />
            <span className="font-bold">Add Department</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default Departments;
