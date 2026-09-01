import React, { useState } from 'react';
import { BlockPlanResult } from '../types';
import { HOURLY_TIMELINE_SLOTS } from '../data/mumbaiRailwayData';
import { Clock, Info, ShieldCheck, Users, Train } from 'lucide-react';

interface TimelineViewProps {
  currentPlan: BlockPlanResult;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ currentPlan }) => {
  const [hoveredSlot, setHoveredSlot] = useState<typeof HOURLY_TIMELINE_SLOTS[0] | null>(null);

  // Time window parsing to highlight slots
  // For night window 01:15 AM - 03:15 AM: hours 1, 2, 3
  const isNightShift = currentPlan.shift.includes('Night');
  const highlightedHourIndices = isNightShift ? [1, 2, 3] : [11, 12, 13, 14];

  return (
    <div
      id="card-corridor-timeline"
      className="p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs transition-all duration-250 relative overflow-hidden"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>24-Hour Corridor Timeline</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 dark:bg-white/10 text-slate-700 dark:text-gray-300">
                {currentPlan.line} Line • {currentPlan.section}
              </span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-gray-400">
              Clean visual schedule of train frequency, commuter volume, and the selected maintenance block window.
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold">
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-gray-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-blue-500/80" />
            Local Train Frequency
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-gray-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 border border-emerald-400 shadow-xs" />
            AI Safe Slot
          </span>
          <span className="flex items-center gap-1.5 text-slate-600 dark:text-gray-300">
            <span className="w-2.5 h-2.5 rounded-sm bg-rose-400/80" />
            Peak Commuter Rush
          </span>
        </div>
      </div>

      {/* Timeline Visual Canvas */}
      <div className="mt-5">
        {/* Horizontal scroll container for small screens */}
        <div className="overflow-x-auto pb-3 pt-1">
          <div className="min-w-[760px] space-y-3">
            {/* Timeline Track Bars */}
            <div className="relative grid grid-cols-24 gap-1 p-2.5 rounded-2xl bg-slate-100/80 dark:bg-black/40 backdrop-blur-md border border-slate-200/80 dark:border-white/10">
              {HOURLY_TIMELINE_SLOTS.map((slot, index) => {
                const isHighlightedSafeWindow = highlightedHourIndices.includes(index);
                const isPeak = slot.isPeak;

                return (
                  <div
                    key={slot.time}
                    onMouseEnter={() => setHoveredSlot(slot)}
                    onMouseLeave={() => setHoveredSlot(null)}
                    className={`relative flex flex-col items-center justify-end h-24 rounded-xl p-1 transition-all duration-150 cursor-pointer ${
                      isHighlightedSafeWindow
                        ? 'bg-emerald-500/20 dark:bg-emerald-900/40 border-2 border-emerald-500 shadow-lg shadow-emerald-500/20'
                        : isPeak
                        ? 'bg-rose-500/10 dark:bg-rose-950/30 hover:bg-rose-500/20 border border-rose-500/20'
                        : 'bg-white/90 dark:bg-white/5 hover:bg-blue-50 dark:hover:bg-white/10 border border-slate-200/50 dark:border-white/5'
                    }`}
                  >
                    {/* Safe Window Label Marker */}
                    {isHighlightedSafeWindow && index === highlightedHourIndices[0] && (
                      <div className="absolute -top-7 left-0 z-10 whitespace-nowrap px-2.5 py-0.5 rounded-lg bg-emerald-600 text-white text-[10px] font-bold shadow-md flex items-center gap-1 border border-emerald-400/30">
                        <ShieldCheck className="w-3 h-3" />
                        <span>AI Safe Window ({currentPlan.suggestedWindow.start})</span>
                      </div>
                    )}

                    {/* Train Bar Indicator */}
                    <div className="w-full flex flex-col items-center gap-1 justify-end h-16">
                      {/* Passenger Crowd Density Level bar */}
                      <div
                        className={`w-full rounded-sm transition-all ${
                          isHighlightedSafeWindow
                            ? 'bg-emerald-500'
                            : isPeak
                            ? 'bg-rose-500/80'
                            : 'bg-blue-500/80'
                        }`}
                        style={{ height: `${Math.max(12, (slot.passengerDensity / 100) * 48)}px` }}
                      />
                    </div>

                    {/* Hour Text */}
                    <span
                      className={`text-[9px] font-bold mt-1 ${
                        isHighlightedSafeWindow
                          ? 'text-emerald-700 dark:text-emerald-300'
                          : 'text-slate-500 dark:text-gray-400'
                      }`}
                    >
                      {slot.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Hover Tooltip / Status Display */}
            <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2">
                <Info className="w-4 h-4 text-blue-500 shrink-0" />
                <span className="text-slate-700 dark:text-gray-300">
                  {hoveredSlot ? (
                    <>
                      <strong className="text-slate-900 dark:text-white">{hoveredSlot.label} Slot:</strong> {hoveredSlot.trainCount} scheduled local trains • Passenger Rush Index: {hoveredSlot.passengerDensity}%
                      {hoveredSlot.isSafeNight && ' (Ideal for safe block planning)'}
                      {hoveredSlot.isPeak && ' (Peak rush hour - block strictly prevented)'}
                    </>
                  ) : (
                    <>
                      Hover over any 1-hour time segment to view estimated train volume and commuter density.
                    </>
                  )}
                </span>
              </div>
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Safe Window Selected: {currentPlan.suggestedWindow.start} – {currentPlan.suggestedWindow.end}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
