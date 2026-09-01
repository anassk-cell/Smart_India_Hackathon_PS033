import React from 'react';
import { CircularProgress } from './CircularProgress';
import { ShieldCheck, Clock, Users, Activity, TrendingUp } from 'lucide-react';

interface MetricCardsProps {
  corridorAvailability?: number; // e.g. 84.5%
  windowsFoundCount?: number; // e.g. 14
  passengersProtected?: string; // e.g. "420,000+"
  systemHealth?: number; // e.g. 92%
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  corridorAvailability = 86,
  windowsFoundCount = 14,
  passengersProtected = '420,000+',
  systemHealth = 94,
}) => {
  return (
    <section aria-label="Overview Metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {/* 1. Corridor Availability % */}
      <div
        id="card-metric-corridor"
        className="relative group p-5 rounded-[20px] bg-white/70 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between"
      >
        <div className="space-y-1">
          <h3 className="text-slate-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Corridor Availability
          </h3>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {corridorAvailability}%
            </span>
            <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="w-3 h-3 mr-0.5" />
              +3.4%
            </span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-gray-500 block">
            Estimated Sample Data
          </span>
        </div>
        <CircularProgress
          value={corridorAvailability}
          size={58}
          strokeWidth={5}
          primaryColor="#3B82F6"
          secondaryColor="rgba(255, 255, 255, 0.08)"
          valueSuffix="%"
        />
      </div>

      {/* 2. Maintenance Windows Found Today */}
      <div
        id="card-metric-windows"
        className="relative group p-5 rounded-[20px] bg-white/70 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between"
      >
        <div className="space-y-1">
          <h3 className="text-slate-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Safe Windows Found
          </h3>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {windowsFoundCount}
            </span>
          </div>
          <p className="text-[10px] text-emerald-600 dark:text-green-400 font-medium">
            Ready for today
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20 shadow-inner">
          <Clock className="w-5 h-5" />
        </div>
      </div>

      {/* 3. Passengers Protected from Delay */}
      <div
        id="card-metric-passengers"
        className="relative group p-5 rounded-[20px] bg-white/70 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between"
      >
        <div className="space-y-1">
          <h3 className="text-slate-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Protected Passengers
          </h3>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400 tracking-tight">
              {passengersProtected}
            </span>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-gray-500">
            Estimated savings today
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
          <Users className="w-5 h-5" />
        </div>
      </div>

      {/* 4. System Health / Status */}
      <div
        id="card-metric-system-health"
        className="relative group p-5 rounded-[20px] bg-white/70 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20 shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between"
      >
        <div className="space-y-1">
          <h3 className="text-slate-500 dark:text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">
            System Health
          </h3>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
              {systemHealth}%
            </span>
            <span className="text-xs font-medium text-emerald-600 dark:text-green-400">
              Optimal
            </span>
          </div>
          <span className="text-[10px] text-slate-400 dark:text-gray-500">
            Optimizer Active
          </span>
        </div>
        <CircularProgress
          value={systemHealth}
          size={58}
          strokeWidth={5}
          primaryColor="#10B981"
          secondaryColor="rgba(255, 255, 255, 0.08)"
          valueSuffix="%"
        />
      </div>
    </section>
  );
};
