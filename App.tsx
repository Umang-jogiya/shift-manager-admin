
import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Search, 
  Menu, 
  X, 
  LogOut, 
  User as UserIcon,
  ChevronRight
} from 'lucide-react';
import { PageType } from './types';
import { MENU_ITEMS } from './constants';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import Departments from './pages/Departments';
import Shifts from './pages/Shifts';
import Tasks from './pages/Tasks';
import History from './pages/History';
import Settings from './pages/Settings';
import LoginPage from './pages/LoginPage';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<PageType>('Dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(!!localStorage.getItem('nexus_access_token'));

  const handleLogout = () => {
    localStorage.removeItem('nexus_access_token');
    setIsAuthenticated(false);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'Dashboard': return <Dashboard />;
      case 'Users': return <Users />;
      case 'Departments': return <Departments />;
      case 'Shifts': return <Shifts />;
      case 'Tasks': return <Tasks />;
      case 'History': return <History />;
      case 'Settings': return <Settings />;
      default: return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLoginSuccess={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-slate-200 flex flex-col transition-all duration-300 ease-in-out z-30`}
      >
        <div className="p-6 flex items-center justify-between">
          <div className={`flex items-center gap-3 overflow-hidden ${!isSidebarOpen && 'justify-center w-full'}`}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-bold text-lg">N</span>
            </div>
            {isSidebarOpen && <span className="font-bold text-xl tracking-tight">NexusAdmin</span>}
          </div>
        </div>

        <nav className="flex-1 px-3 space-y-1 mt-4">
          {MENU_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id as PageType)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                activePage === item.id 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              } ${!isSidebarOpen && 'justify-center'}`}
            >
              <span className={`${activePage === item.id ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'}`}>
                {item.icon}
              </span>
              {isSidebarOpen && <span className="font-medium text-sm">{item.label}</span>}
              {isSidebarOpen && activePage === item.id && (
                <div className="ml-auto">
                  <ChevronRight size={14} />
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200">
          <button 
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-3 py-2 text-slate-500 hover:text-rose-600 transition-colors ${!isSidebarOpen && 'justify-center'}`}
          >
            <LogOut size={20} />
            {isSidebarOpen && <span className="font-medium text-sm">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-20 shadow-sm">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <div className="hidden md:flex items-center bg-slate-100 px-3 py-1.5 rounded-lg w-72">
              <Search size={18} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="Search everything..." 
                className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full outline-none"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-slate-900 leading-none">Alex Johnson</p>
                <p className="text-xs text-slate-500 mt-1">System Admin</p>
              </div>
              <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 border border-indigo-200">
                <UserIcon size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Dynamic Content */}
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-slate-900">{activePage}</h1>
              <p className="text-slate-500 text-sm mt-1">Manage your factory operations and industrial assets efficiently.</p>
            </div>
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
