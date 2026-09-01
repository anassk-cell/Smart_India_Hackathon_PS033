import React, { useState } from 'react';
import { Sliders, Shield, Bell, Zap, Save, Check } from 'lucide-react';

export const SettingsTab: React.FC = () => {
  const [advanceHours, setAdvanceHours] = useState(6);
  const [minSafetyBuffer, setMinSafetyBuffer] = useState(25);
  const [crowdThreshold, setCrowdThreshold] = useState(15);
  const [autoNotifyUTS, setAutoNotifyUTS] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="p-6 rounded-2xl bg-white/80 dark:bg-slate-900/70 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <Sliders className="w-5 h-5 text-blue-500" />
          <span>AI Safe Window Finder Parameters</span>
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Configure safety margins, commuter notification lead times, and crowd tolerance settings.
        </p>

        <div className="mt-6 space-y-6 text-xs">
          {/* 1. Advance Notification Lead Time */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                Commuter Advance Notification Window: <span className="text-blue-600 dark:text-blue-400">{advanceHours} Hours in advance</span>
              </label>
              <span className="text-[11px] text-slate-400">Standard: 6 hrs</span>
            </div>
            <input
              type="range"
              min={2}
              max={12}
              step={1}
              value={advanceHours}
              onChange={(e) => setAdvanceHours(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
              Time before block start when alerts are pushed to UTS App & station display boards.
            </p>
          </div>

          {/* 2. Minimum Safety Buffer */}
          <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                Minimum Train Separation Buffer: <span className="text-blue-600 dark:text-blue-400">{minSafetyBuffer} Minutes</span>
              </label>
              <span className="text-[11px] text-slate-400">Standard: 20-30 mins</span>
            </div>
            <input
              type="range"
              min={15}
              max={45}
              step={5}
              value={minSafetyBuffer}
              onChange={(e) => setMinSafetyBuffer(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
              Guaranteed track clearing margin before and after maintenance machinery occupies the block.
            </p>
          </div>

          {/* 3. Passenger Crowd Threshold */}
          <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <label className="font-bold text-slate-800 dark:text-slate-200">
                Max Allowed Rush Load during Routine Block: <span className="text-blue-600 dark:text-blue-400">{crowdThreshold}% Peak Density</span>
              </label>
              <span className="text-[11px] text-slate-400">Strict low-crowd guard</span>
            </div>
            <input
              type="range"
              min={5}
              max={35}
              step={5}
              value={crowdThreshold}
              onChange={(e) => setCrowdThreshold(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            <p className="text-slate-500 dark:text-slate-400 text-[11px]">
              AI automatically rejects any time window where passenger volume exceeds this percentage of peak rush.
            </p>
          </div>

          {/* 4. Automated integrations */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={autoNotifyUTS}
                onChange={(e) => setAutoNotifyUTS(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <div>
                <span className="font-bold text-slate-800 dark:text-slate-200 block">
                  Automatic Sync with Station Control Feeds
                </span>
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">
                  Instantly publish approved block orders to Dadar, CSMT, and Mumbai Central control desks.
                </span>
              </div>
            </label>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition flex items-center gap-2 shadow-md cursor-pointer"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Settings Saved Successfully</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  <span>Save Optimizer Settings</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
