import React from 'react';
import { ScheduledBlock } from '../types';
import { X, Calendar, Clock, MapPin, Wrench, Users, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface BlockDetailsModalProps {
  block: ScheduledBlock | null;
  onClose: () => void;
}

export const BlockDetailsModal: React.FC<BlockDetailsModalProps> = ({ block, onClose }) => {
  if (!block) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-xl rounded-[24px] border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Block Permit #{block.id}
              </h3>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                {block.line} Line Corridor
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

        {/* Content */}
        <div className="p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
            <div className="space-y-0.5">
              <span className="text-[11px] text-slate-500 dark:text-gray-400 uppercase font-semibold">Track Section</span>
              <p className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-blue-500" />
                {block.section}
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              {block.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block mb-1">Time Window</span>
              <p className="font-bold text-slate-800 dark:text-gray-200 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-500" />
                {block.timeWindow}
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              <span className="text-[11px] text-slate-500 dark:text-gray-400 font-semibold block mb-1">Date</span>
              <p className="font-bold text-slate-800 dark:text-gray-200 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-500" />
                {block.date}
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-gray-400">Maintenance Type:</span>
              <span className="font-bold text-slate-800 dark:text-gray-200">{block.type}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-gray-400">Assigned Gang/Crew:</span>
              <span className="font-semibold text-slate-800 dark:text-gray-200">{block.crewAssigned}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500 dark:text-gray-400">Train Diversions:</span>
              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                {block.affectedTrainsCount} local trains diverted
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-100/50 dark:bg-black/30 border-t border-slate-100 dark:border-white/5 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white text-xs font-bold transition shadow-lg shadow-blue-500/20 border border-blue-400/20 cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
