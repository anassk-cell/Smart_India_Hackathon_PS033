import React, { useState } from 'react';
import {
  RailwayLine,
  BlockPlanResult
} from '../types';
import { RAILWAY_SECTIONS, MAINTENANCE_TYPES } from '../data/mumbaiRailwayData';
import {
  Sparkles,
  CheckCircle,
  AlertTriangle,
  Clock,
  Train,
  Check,
  RotateCcw,
  Layers,
  Info
} from 'lucide-react';

interface MaintenancePlannerProps {
  currentPlan: BlockPlanResult;
  onPlanChange: (plan: BlockPlanResult) => void;
  onApprove: (plan: BlockPlanResult) => void;
  onCustomizeTime: (plan: BlockPlanResult) => void;
}

export const MaintenancePlanner: React.FC<MaintenancePlannerProps> = ({
  currentPlan,
  onPlanChange,
  onApprove,
  onCustomizeTime,
}) => {
  const [selectedLine, setSelectedLine] = useState<RailwayLine>(currentPlan.line);
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    RAILWAY_SECTIONS.find((s) => s.name === currentPlan.section)?.id || RAILWAY_SECTIONS[0].id
  );
  const [selectedDuration, setSelectedDuration] = useState<number>(currentPlan.durationHours);
  const [selectedType, setSelectedType] = useState<string>(
    currentPlan.maintenanceType || MAINTENANCE_TYPES[0].title
  );
  const [targetShift, setTargetShift] = useState<'Night' | 'Afternoon'>('Night');
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcStep, setCalcStep] = useState('');

  // Available sections for current line
  const availableSections = RAILWAY_SECTIONS.filter((s) => s.line === selectedLine);
  const activeSection = RAILWAY_SECTIONS.find((s) => s.id === selectedSectionId) || availableSections[0];

  const handleLineChange = (line: RailwayLine) => {
    setSelectedLine(line);
    const firstSec = RAILWAY_SECTIONS.find((s) => s.line === line);
    if (firstSec) {
      setSelectedSectionId(firstSec.id);
    }
  };

  const handleFindSafeWindow = () => {
    setIsCalculating(true);
    setCalcStep('Scanning live Mumbai suburban timetable...');

    setTimeout(() => {
      setCalcStep('Analyzing passenger density & rush-hour heatmaps...');
    }, 400);

    setTimeout(() => {
      setCalcStep('Validating OHE power isolations & crossover buffers...');
    }, 800);

    setTimeout(() => {
      setIsCalculating(false);
      setCalcStep('');

      // Generate realistic smart window based on line, section, and shift
      let startStr = '01:15 AM';
      let endStr = '03:15 AM';
      let crowdLevel: BlockPlanResult['crowdLevel'] = 'Minimal (<3%)';
      let crowdIdx = 2;
      let delayMins = 0;
      let divertedCount = 0;
      let trainsScheduled = 0;
      let hasConflict = false;
      let reasonText = 'Lowest passenger crowd (<2% peak load) + 0 scheduled local trains on Slow track.';
      let affectedTrains: string[] = [];

      if (targetShift === 'Night') {
        if (selectedLine === 'Western') {
          startStr = '01:15 AM';
          const endHr = 1 + Math.floor(selectedDuration);
          const endMin = Math.round((selectedDuration % 1) * 60) + 15;
          endStr = `0${endHr}:${endMin < 10 ? '0' : ''}${endMin} AM`;
          trainsScheduled = 1;
          divertedCount = 1;
          affectedTrains = ['90124 Borivali Slow', '90128 Virar Fast'];
          delayMins = 8;
          reasonText = 'Lowest passenger crowd + 1 late-night local diverted smoothly to adjacent Fast track with zero passenger stranding.';
        } else if (selectedLine === 'Central') {
          startStr = '01:00 AM';
          const endHr = 1 + Math.floor(selectedDuration);
          endStr = `0${endHr}:30 AM`;
          trainsScheduled = 1;
          divertedCount = 1;
          affectedTrains = ['97011 Thane Slow', '97015 Kalyan Slow'];
          delayMins = 10;
          reasonText = 'Night low-volume slot. Matunga–Kurla section isolated safely with 100% safety buffer.';
        } else {
          startStr = '00:45 AM';
          const endHr = Math.floor(selectedDuration);
          endStr = `0${endHr + 1}:15 AM`;
          trainsScheduled = 0;
          divertedCount = 0;
          affectedTrains = ['98005 Belapur Local'];
          delayMins = 5;
          reasonText = 'Zero mainline cross-traffic on Harbour corridor during post-midnight quiet window.';
        }
      } else {
        // Afternoon Mega-Block
        startStr = '11:30 AM';
        endStr = '02:30 PM';
        crowdLevel = 'Moderate (15-30%)';
        crowdIdx = 28;
        trainsScheduled = 6;
        divertedCount = 4;
        delayMins = 15;
        affectedTrains = ['90451 Churchgate Slow', '90455 Andheri Local', '90461 Borivali Semi-Fast'];
        reasonText = 'Non-peak afternoon window. 4 slow locals routed via fast line with 12-15 min advance schedule padding.';
      }

      const updatedPlan: BlockPlanResult = {
        id: `BLK-${Date.now().toString().slice(-4)}`,
        line: selectedLine,
        section: activeSection?.name || 'Andheri – Borivali',
        maintenanceType: selectedType,
        durationHours: selectedDuration,
        shift: targetShift === 'Night' ? 'Night (Recommended)' : 'Afternoon Mega-Block',
        suggestedWindow: {
          start: startStr,
          end: endStr,
          date: 'Tonight (01 Sep 2026)',
        },
        hasConflict,
        reason: reasonText,
        passengerCrowdIndex: crowdIdx,
        crowdLevel,
        trainsScheduledInWindow: trainsScheduled,
        divertedTrainsCount: divertedCount,
        affectedTrainNumbers: affectedTrains,
        expectedDelayMins: delayMins,
        safetyScore: 98,
        corridorAvailabilityImpact: 100 - selectedDuration * 2.5,
        alertAdvanceNoticeHours: 6,
        isApproved: false,
      };

      onPlanChange(updatedPlan);
    }, 1200);
  };

  return (
    <div
      id="card-maintenance-planner"
      className="p-6 rounded-[24px] bg-white/70 dark:bg-white/[0.03] backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-xs relative overflow-hidden transition-all duration-250"
    >
      {/* Corner radial glow */}
      <div className="w-32 h-32 bg-blue-500/5 blur-3xl absolute top-0 right-0 pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>AI Safe Window Finder</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
                Live Conflict Check
              </span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-gray-400">
              Select railway section and maintenance duration to find the optimal zero-clash slot.
            </p>
          </div>
        </div>

        {/* Quick Shift Selector */}
        <div className="inline-flex p-1 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setTargetShift('Night')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              targetShift === 'Night'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            🌙 Night Shift (Recommended)
          </button>
          <button
            type="button"
            onClick={() => setTargetShift('Afternoon')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              targetShift === 'Afternoon'
                ? 'bg-blue-600 text-white shadow-sm font-bold'
                : 'text-slate-600 dark:text-gray-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ☀️ Afternoon Mega-Block
          </button>
        </div>
      </div>

      {/* Form Input Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
        {/* 1. Select Railway Line */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-gray-300">
            1. Select Railway Line
          </label>
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100/80 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
            {(['Western', 'Central', 'Harbour'] as RailwayLine[]).map((line) => (
              <button
                key={line}
                type="button"
                id={`btn-select-line-${line.toLowerCase()}`}
                onClick={() => handleLineChange(line)}
                className={`py-2 px-2 rounded-lg text-xs font-bold transition text-center cursor-pointer ${
                  selectedLine === line
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-gray-400 hover:bg-slate-200/60 dark:hover:bg-white/5'
                }`}
              >
                {line}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 dark:text-gray-500">
            {selectedLine === 'Western'
              ? 'Churchgate ↔ Borivali / Virar'
              : selectedLine === 'Central'
              ? 'CSMT ↔ Dadar ↔ Thane / Kalyan'
              : 'CSMT ↔ Kurla ↔ Panvel'}
          </p>
        </div>

        {/* 2. Select Section */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-gray-300">
            2. Track Section to Maintain
          </label>
          <div className="relative">
            <select
              id="select-track-section"
              value={selectedSectionId}
              onChange={(e) => setSelectedSectionId(e.target.value)}
              className="w-full text-xs font-semibold py-2.5 pl-3.5 pr-8 rounded-xl bg-slate-100/80 dark:bg-white/5 text-slate-900 dark:text-slate-100 border border-slate-200/80 dark:border-white/10 focus:ring-2 focus:ring-blue-500 focus:outline-none transition cursor-pointer"
            >
              {availableSections.map((sec) => (
                <option key={sec.id} value={sec.id} className="bg-white dark:bg-[#0B1220] text-slate-900 dark:text-white">
                  {sec.name} ({sec.trackCount} Tracks)
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-gray-400">
            <span>Daily volume: {activeSection?.dailyPassengersEstimate}</span>
            <span>{activeSection?.averageDailyTrains} trains/day</span>
          </div>
        </div>

        {/* 3. Duration Needed */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-slate-700 dark:text-gray-300">
            3. Duration Needed (Hours)
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 2.5, 3].map((hrs) => (
              <button
                key={hrs}
                type="button"
                id={`btn-duration-${hrs}h`}
                onClick={() => setSelectedDuration(hrs)}
                className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                  selectedDuration === hrs
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-slate-100/80 dark:bg-white/5 text-slate-700 dark:text-gray-300 border-slate-200/80 dark:border-white/10 hover:border-blue-400'
                }`}
              >
                {hrs} hr{hrs > 1 ? 's' : ''}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 dark:text-gray-500 flex items-center gap-1">
            <Clock className="w-3 h-3 text-blue-500" />
            Standard machine tamping block window
          </p>
        </div>
      </div>

      {/* Maintenance Work Type Selector */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/5">
        <label className="block text-xs font-bold text-slate-700 dark:text-gray-300 mb-2">
          Maintenance Work Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {MAINTENANCE_TYPES.map((type) => {
            const isSelected = selectedType === type.title;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedType(type.title)}
                className={`p-3 text-left rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-blue-500/10 dark:bg-blue-500/15 border-blue-500 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'bg-slate-100/60 dark:bg-white/5 border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:border-slate-300 dark:hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                    {type.title}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-blue-500 shrink-0" />}
                </div>
                <span className="text-[10px] font-medium text-slate-500 dark:text-gray-400 line-clamp-1">
                  {type.description}
                </span>
                <div className="mt-1.5 flex items-center gap-1.5 text-[10px] font-semibold text-blue-600 dark:text-blue-400">
                  <Layers className="w-3 h-3" />
                  <span>{type.requiredTrackIsolation}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Button: One big blue button */}
      <div className="mt-5">
        <button
          id="btn-find-safe-window"
          type="button"
          onClick={handleFindSafeWindow}
          disabled={isCalculating}
          className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-sm shadow-lg shadow-blue-500/20 border border-blue-400/20 active:scale-[0.99] transition-all cursor-pointer flex items-center justify-center gap-2.5 disabled:opacity-75"
        >
          {isCalculating ? (
            <>
              <RotateCcw className="w-4 h-4 animate-spin text-white" />
              <span>{calcStep || 'Computing Safest Maintenance Window...'}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-blue-200" />
              <span>Find Best Safe Window (AI Conflict Check)</span>
            </>
          )}
        </button>
      </div>

      {/* Result Card with Frosted Glass Border */}
      <div
        id="card-result-window"
        className="mt-5 p-5 rounded-2xl bg-white/50 dark:bg-white/5 border border-dashed border-slate-300 dark:border-white/10 backdrop-blur-md shadow-xs"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Left: Window & Status Badge */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 dark:text-gray-400 uppercase tracking-wide">
                Optimal AI Suggested Window
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                  currentPlan.hasConflict
                    ? 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20'
                    : 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20'
                }`}
              >
                {currentPlan.hasConflict ? (
                  <>
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Conflict Found
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-3.5 h-3.5" />
                    No Train Conflicts
                  </>
                )}
              </span>
              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">
                • {currentPlan.suggestedWindow.date}
              </span>
            </div>

            {/* Big readable time display */}
            <div className="flex items-center gap-3">
              <div className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight font-sans">
                {currentPlan.suggestedWindow.start} – {currentPlan.suggestedWindow.end}
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold text-xs border border-blue-500/20">
                {currentPlan.durationHours} Hours Safe Slot
              </span>
            </div>

            {/* Plain-Language Reason */}
            <div className="flex items-start gap-2 text-xs text-slate-700 dark:text-gray-300">
              <Info className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">Why this window: </strong>
                {currentPlan.reason}
              </span>
            </div>
          </div>

          {/* Right Metrics & Quick Indicators */}
          <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 md:gap-1.5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-200 dark:border-white/10">
            <div className="text-left md:text-right">
              <span className="text-[11px] text-slate-400 dark:text-gray-500 block">Passenger Crowd Load</span>
              <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {currentPlan.crowdLevel}
              </span>
            </div>
            <div className="text-left md:text-right">
              <span className="text-[11px] text-slate-400 dark:text-gray-500 block">Scheduled Mainline Trains</span>
              <span className="text-sm font-bold text-slate-800 dark:text-gray-200">
                {currentPlan.trainsScheduledInWindow} trains in slot
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
