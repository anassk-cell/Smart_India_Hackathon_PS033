import React, { useState } from 'react';
import { BlockPlanResult } from '../types';
import {
  BellRing,
  Clock,
  Smartphone,
  CheckCircle2,
  Share2,
  TrendingDown,
  Navigation
} from 'lucide-react';

interface PassengerForecastProps {
  currentPlan: BlockPlanResult;
  onOpenAlertModal: () => void;
}

export const PassengerForecast: React.FC<PassengerForecastProps> = ({
  currentPlan,
  onOpenAlertModal,
}) => {
  const [alertDispatched, setAlertDispatched] = useState(true);

  // Generate realistic route from plan section
  const routeDisplay = currentPlan.section.includes('–')
    ? currentPlan.section.replace('–', '→')
    : `${currentPlan.section} Corridor`;

  const affectedTrains = currentPlan.affectedTrainNumbers?.length
    ? currentPlan.affectedTrainNumbers
    : ['90124 Borivali Slow', '90128 Virar Fast (Diverted)'];

  return (
    <div
      id="card-passenger-forecast"
      className="p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs transition-all duration-250 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <BellRing className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Passenger Impact Forecast</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 uppercase tracking-wider">
                Advance Warning System
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400">
              Proactive delay prevention and commuter notice integration before maintenance starts.
            </p>
          </div>
        </div>

        {/* Status Chip: Alert sent 6 hours in advance */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
          <span>Alert sent to passengers 6 hours in advance</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mt-5">
        {/* Left 2 Cols: Details */}
        <div className="lg:col-span-2 space-y-4">
          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Route & Line */}
            <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <span className="text-[10px] font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider block mb-1">
                Affected Corridor Route
              </span>
              <div className="flex items-center gap-2 mt-1">
                <Navigation className="w-4 h-4 text-blue-500" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {routeDisplay}
                </span>
                <span className="text-[11px] px-2 py-0.5 rounded bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-gray-300 font-medium">
                  {currentPlan.line} Line
                </span>
              </div>
            </div>

            {/* Expected Delay */}
            <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <span className="text-[10px] font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wider block mb-1">
                Expected Delay (Estimated)
              </span>
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-base font-extrabold text-amber-500">
                    +{currentPlan.expectedDelayMins || 8} mins
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-gray-500">during diversion only</span>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-0.5">
                  <TrendingDown className="w-3 h-3" />
                  -82% vs Unplanned
                </span>
              </div>
            </div>
          </div>

          {/* Affected Train Numbers */}
          <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">
                Affected Train Schedules & Diversions
              </span>
              <span className="text-[11px] text-slate-400 dark:text-gray-400">
                {affectedTrains.length} local trains rerouted
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {affectedTrains.map((train, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-black/40 text-slate-800 dark:text-gray-200 border border-slate-200 dark:border-white/10 shadow-xs"
                >
                  <Clock className="w-3 h-3 text-blue-500" />
                  {train}
                </span>
              ))}
            </div>
          </div>

          {/* Plain supporting text */}
          <div className="p-3.5 rounded-2xl bg-blue-500/10 dark:bg-blue-500/10 border border-blue-500/20">
            <p className="text-xs text-slate-700 dark:text-gray-200 leading-relaxed font-medium">
              Passengers get notified early so they can adjust their journey timing in advance.
            </p>
            <p className="text-[11px] text-slate-500 dark:text-gray-400 mt-1">
              Integrated with UTS Ticketing app notifications, digital station P.A. displays at Dadar & Andheri, and SMS alerts.
            </p>
          </div>
        </div>

        {/* Right Col: Interactive Commuter Phone Mockup Preview */}
        <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-white/5 backdrop-blur-md border border-slate-200/80 dark:border-white/10 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-gray-200">
                <Smartphone className="w-4 h-4 text-blue-500" />
                <span>Commuter Phone Preview</span>
              </div>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
                Delivered
              </span>
            </div>

            {/* Notification Card Bubble */}
            <div className="mt-3 p-3.5 rounded-xl bg-white dark:bg-[#080D17] border border-slate-200 dark:border-white/10 shadow-sm text-left">
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-900 dark:text-white mb-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                  TrackSync Mumbai Alert
                </span>
                <span className="text-[10px] text-slate-400 font-normal">Now</span>
              </div>
              <p className="text-[11px] text-slate-700 dark:text-gray-300 leading-snug">
                <strong>Scheduled Track Maintenance</strong> on {currentPlan.section} tonight ({currentPlan.suggestedWindow.start} – {currentPlan.suggestedWindow.end}). Slow trains diverted to Fast line with approx. +8 min journey time.
              </p>
              <div className="mt-2 pt-2 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[10px] text-blue-600 dark:text-blue-400 font-semibold">
                <span>View Alternate Fast Trains</span>
                <span>M-Indicator & UTS App</span>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-2">
            <button
              id="btn-trigger-alert-broadcast"
              onClick={onOpenAlertModal}
              className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-lg shadow-blue-500/20 border border-blue-400/20 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Broadcast Notice to Commuters</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
