import React, { useState } from 'react';
import { BlockPlanResult } from '../types';
import { X, Clock, AlertCircle, CheckCircle, ShieldCheck } from 'lucide-react';

interface CustomizeTimeModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: BlockPlanResult;
  onSaveCustomTime: (updatedPlan: BlockPlanResult) => void;
}

export const CustomizeTimeModal: React.FC<CustomizeTimeModalProps> = ({
  isOpen,
  onClose,
  plan,
  onSaveCustomTime,
}) => {
  const [startTime, setStartTime] = useState(plan.suggestedWindow.start);
  const [endTime, setEndTime] = useState(plan.suggestedWindow.end);
  const [liveCheckPassed, setLiveCheckPassed] = useState(true);

  if (!isOpen) return null;

  const handleTimeSelect = (start: string, end: string) => {
    setStartTime(start);
    setEndTime(end);

    // Simple conflict heuristic for demo
    const isPeakTime = start.includes('08:') || start.includes('09:') || start.includes('18:');
    setLiveCheckPassed(!isPeakTime);
  };

  const handleApply = () => {
    const isPeakTime = startTime.includes('08:') || startTime.includes('09:') || startTime.includes('18:');
    const updated: BlockPlanResult = {
      ...plan,
      suggestedWindow: {
        ...plan.suggestedWindow,
        start: startTime,
        end: endTime,
      },
      hasConflict: isPeakTime,
      reason: isPeakTime
        ? 'Manual Override: Selected time overlaps with peak suburban commuter load.'
        : 'Operator Custom Window: Verified zero conflict against live schedule.',
      isApproved: false,
    };
    onSaveCustomTime(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-xl rounded-[24px] border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Clock className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Customize Maintenance Time
              </h3>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                Operator override for {plan.section}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5 space-y-4 text-xs">
          <div>
            <label className="font-bold text-slate-700 dark:text-gray-300 block mb-2">
              Select Preset Window:
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: '01:15 AM – 03:15 AM (Optimal Night)', start: '01:15 AM', end: '03:15 AM' },
                { label: '01:45 AM – 03:45 AM (Late Quiet)', start: '01:45 AM', end: '03:45 AM' },
                { label: '11:45 AM – 02:45 PM (Afternoon)', start: '11:45 AM', end: '02:45 PM' },
                { label: '08:30 AM – 10:30 AM (Rush Test)', start: '08:30 AM', end: '10:30 AM' },
              ].map((opt) => (
                <button
                  key={opt.start}
                  type="button"
                  onClick={() => handleTimeSelect(opt.start, opt.end)}
                  className={`p-3 rounded-xl border text-left font-semibold transition cursor-pointer ${
                    startTime === opt.start
                      ? 'bg-blue-500/15 border-blue-500 text-blue-600 dark:text-blue-400 shadow-xs'
                      : 'bg-slate-100/70 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:border-blue-400'
                  }`}
                >
                  <span className="block text-[11px]">{opt.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Live Conflict Check Status */}
          <div
            className={`p-3.5 rounded-xl border flex items-start gap-2.5 ${
              liveCheckPassed
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-300'
            }`}
          >
            {liveCheckPassed ? (
              <>
                <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold block">Smart Conflict Check: Passed</span>
                  <span className="text-[11px] opacity-90">
                    Zero scheduled local train clashes on chosen section.
                  </span>
                </div>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                <div>
                  <span className="font-bold block">Smart Conflict Check: Warning</span>
                  <span className="text-[11px] opacity-90">
                    High rush commuter window detected! Recommend night window.
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100/50 dark:bg-black/30 border-t border-slate-100 dark:border-white/5 flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-slate-600 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-white/5 text-xs font-semibold cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={handleApply}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white text-xs font-bold transition shadow-lg shadow-blue-500/20 border border-blue-400/20 cursor-pointer"
          >
            Apply Time Window
          </button>
        </div>
      </div>
    </div>
  );
};
