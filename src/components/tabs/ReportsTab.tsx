import React from 'react';
import { UPCOMING_SAMPLE_BLOCKS, WEEKLY_ACTIVITY_DATA } from '../../data/mumbaiRailwayData';
import { FileCheck2, Download, CheckCircle, ShieldCheck, Clock, TrendingUp } from 'lucide-react';

export const ReportsTab: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-blue-500" />
            <span>Suburban Block Execution Reports</span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Historical audit log of AI-scheduled maintenance blocks across Mumbai Suburban Railway.
          </p>
        </div>
        <button
          onClick={() => alert('Exporting Official Maintenance Summary (Sample PDF/CSV)...')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition shadow-sm cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Official Audit (PDF)</span>
        </button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Total Safe Blocks (Aug 2026)</span>
          <div className="text-2xl font-black text-slate-900 dark:text-white mt-1">142 Blocks</div>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 mt-1">
            <CheckCircle className="w-3.5 h-3.5" /> 100% Conflict-Free Slots
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Passenger Delay Prevented</span>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 mt-1">1.8 Million Hrs</div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
            Compared to peak-time unplanned halts
          </span>
        </div>

        <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-400 font-semibold uppercase">Punctuality Score</span>
          <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-1">99.4%</div>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 block">
            Across Western & Central Suburbs
          </span>
        </div>
      </div>

      {/* Detailed Log Table */}
      <div className="p-5 rounded-2xl bg-white/80 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800/80 shadow-sm overflow-hidden">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
          Completed & Approved Maintenance Record
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold">
                <th className="pb-2.5">Permit ID</th>
                <th className="pb-2.5">Date & Time</th>
                <th className="pb-2.5">Corridor / Section</th>
                <th className="pb-2.5">Maintenance Work</th>
                <th className="pb-2.5">Commuter Impact</th>
                <th className="pb-2.5 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 text-slate-700 dark:text-slate-300">
              {UPCOMING_SAMPLE_BLOCKS.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition">
                  <td className="py-3 font-bold text-blue-600 dark:text-blue-400">{b.id}</td>
                  <td className="py-3">{b.date} ({b.timeWindow})</td>
                  <td className="py-3 font-semibold">{b.section} ({b.line})</td>
                  <td className="py-3">{b.type}</td>
                  <td className="py-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-medium">
                      0 Delay • {b.affectedTrainsCount} Diversions
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <span className="px-2 py-0.5 rounded-full font-bold text-[10px] bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
