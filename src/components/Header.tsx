import React, { useState } from 'react';
import {
  Sun,
  Moon,
  Bell,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Radio,
  TrainTrack
} from 'lucide-react';
import { NotificationItem } from '../types';

interface HeaderProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  userRole: 'Maintenance Team' | 'Control Room';
  setUserRole: (role: 'Maintenance Team' | 'Control Room') => void;
  notifications: NotificationItem[];
  onClearNotifications: () => void;
  onOpenPresets: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  darkMode,
  setDarkMode,
  userRole,
  setUserRole,
  notifications,
  onClearNotifications,
  onOpenPresets,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/75 dark:bg-black/30 border-b border-slate-200/80 dark:border-white/5 transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Left: Brand / Wordmark */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <TrainTrack className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white dark:border-[#0B1220] animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
                <span>TrackSync</span>
                <span className="text-blue-500 font-bold">Mumbai</span>
              </h1>
              <span className="bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] px-2 py-0.5 rounded border border-blue-500/20 uppercase tracking-widest font-semibold inline-flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-blue-500" />
                SIH 2026
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden sm:block">
              AI-Powered Automatic Block Planning • Mumbai Suburban Railway
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Quick Demo Scenario Trigger */}
          <button
            id="btn-scenario-presets"
            onClick={onOpenPresets}
            className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-blue-600 dark:text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition cursor-pointer"
            title="Load demo test situations for judges"
          >
            <Radio className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
            <span>Judge Scenarios</span>
          </button>

          {/* Role Switcher */}
          <div className="relative">
            <select
              id="select-user-role"
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as 'Maintenance Team' | 'Control Room')}
              className="appearance-none text-xs font-semibold pl-3 pr-7 py-1.5 rounded-full bg-slate-100/80 dark:bg-white/5 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-white/10 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer transition backdrop-blur-md"
            >
              <option value="Maintenance Team">Role: Maintenance Team</option>
              <option value="Control Room">Role: Control Room</option>
            </select>
            <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[9px] text-slate-400">
              ▼
            </span>
          </div>

          {/* Notification Bell with Popup */}
          <div className="relative">
            <button
              id="btn-notifications-toggle"
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-full text-slate-600 dark:text-slate-300 bg-slate-100/60 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/10 transition cursor-pointer"
              title="System Alerts & Broadcasts"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-white dark:ring-[#0B1220]" />
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white/95 dark:bg-[#0D1627]/95 backdrop-blur-xl border border-slate-200 dark:border-white/10 shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      Live Railway Updates
                    </span>
                    <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/30">
                      {notifications.length}
                    </span>
                  </div>
                  <button
                    onClick={onClearNotifications}
                    className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-slate-100 dark:divide-white/5 max-h-72 overflow-y-auto mt-2">
                  {notifications.map((n) => (
                    <div key={n.id} className="py-2.5 flex items-start gap-2.5">
                      <div className="mt-0.5">
                        {n.type === 'success' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : n.type === 'alert' ? (
                          <ShieldCheck className="w-4 h-4 text-amber-500" />
                        ) : (
                          <Radio className="w-4 h-4 text-blue-500" />
                        )}
                      </div>
                      <div className="flex-1 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {n.title}
                          </span>
                          <span className="text-[10px] text-slate-400">{n.timeAgo}</span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-400 mt-0.5">{n.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Frosted Light/Dark Mode Toggle */}
          <button
            id="btn-theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 rounded-full px-3 py-1.5 gap-2 text-xs font-medium text-slate-700 dark:text-gray-300 hover:bg-slate-200 dark:hover:bg-white/10 transition cursor-pointer shadow-xs"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle Light/Dark Theme"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline text-[11px] text-gray-300">Dark</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-700" />
                <span className="hidden sm:inline text-[11px] text-slate-700">Light</span>
              </>
            )}
          </button>

          {/* User Profile / Status */}
          <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200 dark:border-white/10">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 border border-white/10 text-white flex items-center justify-center font-bold text-xs shadow">
              <span>AK</span>
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                A. Kulkarni
              </p>
              <p className="text-[10px] text-slate-400 leading-tight">Admin • Control Room</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
