import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { CircularProgress } from './CircularProgress';
import {
  WEEKLY_ACTIVITY_DATA,
  UPCOMING_SAMPLE_BLOCKS
} from '../data/mumbaiRailwayData';
import { ScheduledBlock, RailwayLine } from '../types';
import {
  BarChart3,
  ListOrdered,
  Activity,
  CheckCircle2,
  Clock,
  ChevronRight,
  Filter,
  Check
} from 'lucide-react';

interface BottomSummaryProps {
  onSelectBlock?: (block: ScheduledBlock) => void;
}

export const BottomSummary: React.FC<BottomSummaryProps> = ({ onSelectBlock }) => {
  const [selectedFilter, setSelectedFilter] = useState<'All' | RailwayLine>('All');
  const [hoveredBarIndex, setHoveredBarIndex] = useState<number | null>(null);

  const filteredBlocks =
    selectedFilter === 'All'
      ? UPCOMING_SAMPLE_BLOCKS
      : UPCOMING_SAMPLE_BLOCKS.filter((b) => b.line === selectedFilter);

  return (
    <section aria-label="Summary and Upcoming Activity" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* 1. Weekly Maintenance Activity Bar Chart (4 Cols) */}
      <div
        id="card-weekly-activity"
        className="lg:col-span-4 p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col justify-between relative overflow-hidden"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
                <BarChart3 className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Weekly Maintenance Activity
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-gray-400">
                  Planned Safe Blocks vs. Hours Saved
                </p>
              </div>
            </div>
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
              37 Blocks
            </span>
          </div>

          {/* Simple Recharts Bar Chart */}
          <div className="h-44 w-full mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={WEEKLY_ACTIVITY_DATA}
                margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
                onMouseMove={(state) => {
                  if (state && state.activeTooltipIndex !== undefined) {
                    setHoveredBarIndex(state.activeTooltipIndex);
                  }
                }}
                onMouseLeave={() => setHoveredBarIndex(null)}
              >
                <XAxis
                  dataKey="day"
                  stroke="#94A3B8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#94A3B8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  domain={[0, 10]}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(59, 130, 246, 0.08)' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="p-2.5 rounded-xl bg-[#080D17] text-white text-xs shadow-xl border border-white/10">
                          <p className="font-bold">{data.day}</p>
                          <p className="text-blue-300">{data.plannedBlocks} Safe Blocks Executed</p>
                          <p className="text-emerald-400">0 Trains Delayed</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="plannedBlocks" radius={[4, 4, 0, 0]}>
                  {WEEKLY_ACTIVITY_DATA.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={hoveredBarIndex === index ? '#60A5FA' : '#3B82F6'}
                      className="transition-colors duration-150"
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-500 dark:text-gray-400">
          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
            <Check className="w-3.5 h-3.5" /> 100% Conflict-Free Execution
          </span>
          <span>Sample Data</span>
        </div>
      </div>

      {/* 2. Upcoming Maintenance Blocks (5 Cols) */}
      <div
        id="card-upcoming-blocks"
        className="lg:col-span-5 p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col justify-between relative overflow-hidden"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
                <ListOrdered className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Upcoming Maintenance Blocks
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-gray-400">
                  Approved Suburban Corridors
                </p>
              </div>
            </div>

            {/* Line Filter */}
            <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
              {(['All', 'Western', 'Central', 'Harbour'] as const).map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition cursor-pointer ${
                    selectedFilter === filter
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {filter === 'All' ? 'All' : filter[0]}
                </button>
              ))}
            </div>
          </div>

          {/* List */}
          <div className="divide-y divide-slate-100 dark:divide-white/5 mt-2 max-h-48 overflow-y-auto pr-1">
            {filteredBlocks.map((blk) => (
              <div
                key={blk.id}
                onClick={() => onSelectBlock?.(blk)}
                className="py-2.5 flex items-center justify-between gap-2 hover:bg-slate-100/60 dark:hover:bg-white/5 px-2 rounded-xl transition cursor-pointer group"
              >
                <div className="space-y-0.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                      {blk.section}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-gray-300">
                      {blk.line}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-blue-500" />
                      {blk.timeWindow}
                    </span>
                    <span>• {blk.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                      blk.status === 'Approved'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                        : 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20'
                    }`}
                  >
                    {blk.status}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/5 text-[11px] text-slate-400 dark:text-gray-500 flex items-center justify-between">
          <span>{filteredBlocks.length} planned operations</span>
          <span>Click to view dispatch details</span>
        </div>
      </div>

      {/* 3. System Status Card with Circular Ring + Sub-bars (3 Cols) */}
      <div
        id="card-system-status-optimizer"
        className="lg:col-span-3 p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs flex flex-col justify-between relative overflow-hidden"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-white/5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/20">
                <Activity className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Optimizer Engine
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-gray-400">
                  Real-time Algorithm Status
                </p>
              </div>
            </div>
          </div>

          {/* Circular Ring Gauge */}
          <div className="flex items-center justify-center py-2">
            <div className="flex flex-col items-center">
              <CircularProgress
                value={98}
                size={84}
                strokeWidth={7}
                primaryColor="#3B82F6"
                secondaryColor="rgba(59, 130, 246, 0.15)"
                valueSuffix="%"
              />
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">
                98% Health
              </span>
            </div>
          </div>

          {/* Slim sub-metric bars */}
          <div className="space-y-2 mt-1">
            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-500 dark:text-gray-400">Live Data Sync</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">99.8%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200/80 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '99.8%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-500 dark:text-gray-400">Prediction Confidence</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">96.4%</span>
              </div>
              <div className="w-full h-1.5 bg-slate-200/80 dark:bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: '96.4%' }} />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/5 text-[10px] text-slate-400 dark:text-gray-500 text-center">
          Sample/Demo metrics for SIH Evaluation
        </div>
      </div>
    </section>
  );
};
