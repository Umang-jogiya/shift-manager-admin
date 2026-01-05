
import React, { useState, useEffect } from 'react';
import { 
  CheckSquare, 
  Clock, 
  AlertCircle, 
  Plus, 
  Search,
  MoreVertical,
  Calendar,
  User as UserIcon,
  Tag,
  Loader2,
  Filter
} from 'lucide-react';
import { Task, TaskPriority, TaskStatus } from '../types';
import { apiService, ConnectivityError } from '../api';
import { MOCK_TASKS } from '../constants';

const Tasks: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    assignedTo: '',
    department: '',
    priority: 'Medium' as TaskPriority,
    dueDate: ''
  });

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const res = await apiService.getTasks();
      setTasks(res.tasks || res.data || []);
      setError(null);
    } catch (err) {
      if (err instanceof ConnectivityError) {
        setTasks(MOCK_TASKS);
        setError("Operating in Demo Mode: Core Link Offline.");
      } else {
        setError("Network fault in task synchronization.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title || !newTask.assignedTo) return;
    try {
      await apiService.createTask(newTask);
      setNewTask({ title: '', description: '', assignedTo: '', department: '', priority: 'Medium', dueDate: '' });
      fetchTasks();
    } catch (err: any) {
      if (err instanceof ConnectivityError) {
        const dummy: Task = {
          id: Math.random().toString(),
          title: newTask.title,
          description: newTask.description,
          assignedTo: { id: 'temp', name: newTask.assignedTo, username: 'temp' },
          department: newTask.department || 'General',
          status: 'Pending',
          priority: newTask.priority,
          dueDate: newTask.dueDate || new Date().toISOString()
        };
        setTasks(prev => [dummy, ...prev]);
        setNewTask({ title: '', description: '', assignedTo: '', department: '', priority: 'Medium', dueDate: '' });
      } else {
        alert("Task generation failed: " + err.message);
      }
    }
  };

  const handleStatusUpdate = async (id: string, status: TaskStatus) => {
    try {
      await apiService.updateTask(id, { status });
      fetchTasks();
    } catch (err: any) {
      if (err instanceof ConnectivityError) {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, status } : t));
      } else {
        alert("Sync error: " + err.message);
      }
    }
  };

  return (
    <div className="space-y-6">
      {error && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <AlertCircle size={18} />
            <span className="font-medium">{error}</span>
          </div>
          <span className="px-2 py-0.5 bg-amber-200 rounded text-[10px] font-bold uppercase">Local Mode</span>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="font-bold text-slate-900 mb-4">Operational Directive Assignment</h3>
        <form onSubmit={handleCreateTask} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2">
            <input 
              required
              placeholder="Directive Title (e.g. Inspect Boiler #4)" 
              className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
              value={newTask.title}
              onChange={e => setNewTask({...newTask, title: e.target.value})}
            />
          </div>
          <input 
            required
            placeholder="Assignee ID" 
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
            value={newTask.assignedTo}
            onChange={e => setNewTask({...newTask, assignedTo: e.target.value})}
          />
          <select 
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm"
            value={newTask.priority}
            onChange={e => setNewTask({...newTask, priority: e.target.value as TaskPriority})}
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Urgent">Urgent</option>
          </select>
          <button 
            type="submit"
            className="bg-indigo-600 text-white rounded-lg font-bold py-2.5 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
          >
            <Plus size={18} /> Deploy Task
          </button>
        </form>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-2">
        <button className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600 text-white rounded-lg text-xs font-bold whitespace-nowrap"><Filter size={14} /> All Directives</button>
        <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 whitespace-nowrap">High Priority</button>
        <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-50 whitespace-nowrap">Due Today</button>
      </div>

      {loading && tasks.length === 0 ? (
        <div className="flex justify-center py-20"><Loader2 className="animate-spin text-slate-300" size={32} /></div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {tasks.map((task) => (
            <div key={task.id} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-indigo-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group">
              <div className="flex items-start gap-4">
                <div className={`mt-1 p-2 rounded-lg ${
                  task.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' :
                  task.priority === 'Urgent' ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-400'
                }`}>
                  {task.status === 'Completed' ? <CheckSquare size={20} /> : <Clock size={20} />}
                </div>
                <div>
                  <h4 className={`font-bold text-slate-900 group-hover:text-indigo-600 transition-colors ${task.status === 'Completed' ? 'line-through text-slate-400' : ''}`}>
                    {task.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium capitalize">
                      <UserIcon size={14} /> {task.assignedTo?.name || 'Unassigned'}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                      <Tag size={14} /> {task.priority} Priority
                    </div>
                    {task.dueDate && (
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <Calendar size={14} /> {new Date(task.dueDate).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {task.status !== 'Completed' && task.status !== 'Cancelled' && (
                  <button 
                    onClick={() => handleStatusUpdate(task.id, 'Completed')}
                    className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full hover:bg-emerald-200"
                  >
                    Mark Done
                  </button>
                )}
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  task.status === 'Completed' ? 'bg-emerald-100 text-emerald-700' : 
                  task.status === 'In Progress' ? 'bg-blue-100 text-blue-700' :
                  task.status === 'Cancelled' ? 'bg-rose-100 text-rose-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {task.status}
                </span>
                <button className="p-2 text-slate-400 hover:text-slate-900"><MoreVertical size={18} /></button>
              </div>
            </div>
          ))}
          {tasks.length === 0 && (
            <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-slate-400 font-medium">
              No active directives found in the current sector.
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Tasks;
