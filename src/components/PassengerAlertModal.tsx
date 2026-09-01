import React, { useState } from 'react';
import { BlockPlanResult } from '../types';
import { X, Send, Radio, Smartphone, Volume2, CheckCircle2, MessageSquare, Check } from 'lucide-react';

interface PassengerAlertModalProps {
  isOpen: boolean;
  onClose: () => void;
  plan: BlockPlanResult;
  onBroadcastSuccess: () => void;
}

export const PassengerAlertModal: React.FC<PassengerAlertModalProps> = ({
  isOpen,
  onClose,
  plan,
  onBroadcastSuccess,
}) => {
  const [channels, setChannels] = useState({
    utsApp: true,
    mIndicator: true,
    stationAudio: true,
    smsAlerts: false,
  });
  const [isSending, setIsSending] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSend = () => {
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setSentSuccess(true);
      onBroadcastSuccess();
      setTimeout(() => {
        setSentSuccess(false);
        onClose();
      }, 1200);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-lg bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-xl rounded-[24px] border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Radio className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Dispatch Passenger Advance Notice
              </h3>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                Broadcast advance maintenance advisories 6 hours before track isolation.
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
        <div className="p-5 space-y-4 text-xs">
          {/* Target Corridor */}
          <div className="p-4 rounded-2xl bg-slate-100/70 dark:bg-white/5 border border-slate-200/80 dark:border-white/10">
            <span className="font-bold text-slate-900 dark:text-white block mb-1">
              Active Advisory Message:
            </span>
            <p className="text-slate-600 dark:text-gray-300 leading-relaxed">
              &quot;Notice to Commuters on {plan.line} Line ({plan.section}): Scheduled safe track block tonight {plan.suggestedWindow.start} – {plan.suggestedWindow.end}. Local trains routed safely via fast corridor. Estimated journey buffer: +{plan.expectedDelayMins || 8} mins.&quot;
            </p>
          </div>

          {/* Broadcast Channels */}
          <div>
            <span className="font-bold text-slate-800 dark:text-gray-200 block mb-2">
              Select Passenger Broadcast Channels:
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 cursor-pointer hover:border-blue-400 transition">
                <input
                  type="checkbox"
                  checked={channels.utsApp}
                  onChange={(e) => setChannels({ ...channels, utsApp: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <Smartphone className="w-4 h-4 text-blue-500" />
                <span className="font-semibold text-slate-800 dark:text-gray-200">UTS Mobile App</span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 cursor-pointer hover:border-blue-400 transition">
                <input
                  type="checkbox"
                  checked={channels.mIndicator}
                  onChange={(e) => setChannels({ ...channels, mIndicator: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <Radio className="w-4 h-4 text-emerald-500" />
                <span className="font-semibold text-slate-800 dark:text-gray-200">m-Indicator API</span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 cursor-pointer hover:border-blue-400 transition">
                <input
                  type="checkbox"
                  checked={channels.stationAudio}
                  onChange={(e) => setChannels({ ...channels, stationAudio: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <Volume2 className="w-4 h-4 text-amber-500" />
                <span className="font-semibold text-slate-800 dark:text-gray-200">Platform P.A. & LED</span>
              </label>

              <label className="flex items-center gap-2.5 p-3 rounded-xl border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 cursor-pointer hover:border-blue-400 transition">
                <input
                  type="checkbox"
                  checked={channels.smsAlerts}
                  onChange={(e) => setChannels({ ...channels, smsAlerts: e.target.checked })}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <MessageSquare className="w-4 h-4 text-indigo-500" />
                <span className="font-semibold text-slate-800 dark:text-gray-200">Pass Holder SMS</span>
              </label>
            </div>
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
            onClick={handleSend}
            disabled={isSending || sentSuccess}
            className={`px-5 py-2.5 rounded-xl text-xs font-bold text-white transition flex items-center gap-2 cursor-pointer shadow-lg ${
              sentSuccess
                ? 'bg-emerald-600 shadow-emerald-500/20'
                : 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 shadow-blue-500/20 border border-blue-400/20'
            }`}
          >
            {sentSuccess ? (
              <>
                <Check className="w-4 h-4" />
                <span>Notice Broadcasted!</span>
              </>
            ) : isSending ? (
              <span>Dispatching Alerts...</span>
            ) : (
              <>
                <Send className="w-3.5 h-3.5" />
                <span>Dispatch Broadcast Now</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
