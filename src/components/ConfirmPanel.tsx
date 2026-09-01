import React, { useState } from 'react';
import { BlockPlanResult } from '../types';
import {
  CheckCircle2,
  CalendarCheck,
  Edit3,
  ShieldCheck,
  Printer,
  Sparkles,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ConfirmPanelProps {
  currentPlan: BlockPlanResult;
  onApprove: (plan: BlockPlanResult) => void;
  onCustomizeTime: (plan: BlockPlanResult) => void;
}

export const ConfirmPanel: React.FC<ConfirmPanelProps> = ({
  currentPlan,
  onApprove,
  onCustomizeTime,
}) => {
  const [isApproved, setIsApproved] = useState(false);

  const handleApproveClick = () => {
    setIsApproved(true);
    onApprove({ ...currentPlan, isApproved: true });

    // Light, elegant confetti celebration
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.85 },
        colors: ['#3B82F6', '#10B981', '#60A5FA'],
      });
    } catch {
      // ignore if canvas-confetti is not loaded
    }
  };

  return (
    <div
      id="card-confirm-panel"
      className="p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs transition-all duration-250 relative overflow-hidden"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Human-in-the-loop statement */}
        <div className="space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-bold border border-blue-500/20">
              ✓
            </span>
            <h4 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Human-in-the-Loop Approval Protocol</span>
              {isApproved && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  <Check className="w-3 h-3" />
                  Work Permit Issued
                </span>
              )}
            </h4>
          </div>
          <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
            AI provides optimized suggestions based on safety and commuter patterns. The final decision to approve the track block and issue the power isolation permit rests strictly with the authorized Railway Operating Officer.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            id="btn-choose-different-time"
            type="button"
            onClick={() => onCustomizeTime(currentPlan)}
            className="px-4 py-2.5 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-gray-200 text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Edit3 className="w-3.5 h-3.5 text-slate-500 dark:text-gray-400" />
            <span>Choose Different Time</span>
          </button>

          <button
            id="btn-approve-maintenance-plan"
            type="button"
            onClick={handleApproveClick}
            disabled={isApproved}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-lg cursor-pointer ${
              isApproved
                ? 'bg-emerald-600 text-white shadow-emerald-500/20 cursor-default border border-emerald-500/30'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white shadow-blue-500/20 border border-blue-400/20 active:scale-[0.98]'
            }`}
          >
            {isApproved ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-white" />
                <span>Plan Approved & Dispatched</span>
              </>
            ) : (
              <>
                <CalendarCheck className="w-4 h-4 text-white" />
                <span>Approve Plan & Issue Block Order</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
