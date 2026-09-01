import React from 'react';
import {
  LayoutDashboard,
  CalendarClock,
  Split,
  Megaphone,
  FileCheck2,
  Sliders
} from 'lucide-react';

export type TabType =
  | 'dashboard'
  | 'planner'
  | 'timeline'
  | 'passenger_alerts'
  | 'reports'
  | 'settings';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'planner', label: 'Plan Maintenance', icon: CalendarClock },
    { id: 'timeline', label: 'Corridor Timeline', icon: Split },
    { id: 'passenger_alerts', label: 'Passenger Alerts', icon: Megaphone },
    { id: 'reports', label: 'Reports & Logs', icon: FileCheck2 },
    { id: 'settings', label: 'Optimizer Settings', icon: Sliders },
  ] as const;

  return (
    <aside
      id="main-sidebar"
      className="hidden md:flex flex-col items-center w-16 lg:w-56 py-6 shrink-0 bg-white/40 dark:bg-black/30 backdrop-blur-xl border-r border-slate-200/80 dark:border-white/5 select-none transition-all duration-250 z-10"
    >
      <div className="w-full px-2 lg:px-3 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              id={`sidebar-tab-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30 shadow-lg shadow-blue-500/10'
                  : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-gray-100 hover:bg-slate-100/70 dark:hover:bg-white/5 border border-transparent'
              }`}
              title={item.label}
            >
              <div
                className={`flex items-center justify-center w-7 h-7 rounded-lg transition-transform ${
                  isActive ? 'scale-105' : ''
                }`}
              >
                <Icon className="w-4.5 h-4.5" />
              </div>
              <span className="hidden lg:inline-block tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Quick Helper Badge at bottom */}
      <div className="mt-auto px-3 hidden lg:block w-full">
        <div className="p-3 rounded-2xl bg-white/40 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-center backdrop-blur-md">
          <p className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
            Mumbai Suburbs
          </p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
            WR • CR • Harbour
          </p>
          <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-semibold border border-emerald-500/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            AI Model Active
          </div>
        </div>
      </div>
    </aside>
  );
};
