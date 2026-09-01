import React from 'react';
import { TrainTrack, Sparkles, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-12 py-6 border-t border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] backdrop-blur-md transition-colors duration-250">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-gray-400">
        {/* Left: Project & Team */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <TrainTrack className="w-3.5 h-3.5" />
          </div>
          <span className="font-bold text-slate-900 dark:text-white">
            TrackSync Mumbai
          </span>
          <span>•</span>
          <span>Smart India Hackathon (SIH 2026)</span>
          <span className="hidden md:inline px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
            Theme: Transportation & Logistics
          </span>
        </div>

        {/* Right: Disclaimer */}
        <div className="flex items-center gap-1.5 text-center sm:text-right text-[11px]">
          <ShieldCheck className="w-3.5 h-3.5 text-slate-400 dark:text-gray-500" />
          <span>All data shown is illustrative for demonstration purposes.</span>
        </div>
      </div>
    </footer>
  );
};
