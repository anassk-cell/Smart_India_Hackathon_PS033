import React from 'react';
import { BlockPlanResult } from '../types';
import { Sparkles, X, ShieldAlert, CheckCircle, Clock, Zap, CloudRain, AlertTriangle } from 'lucide-react';

interface ScenarioPresetsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectScenario: (plan: BlockPlanResult) => void;
}

export const ScenarioPresetsModal: React.FC<ScenarioPresetsModalProps> = ({
  isOpen,
  onClose,
  onSelectScenario,
}) => {
  if (!isOpen) return null;

  const scenarios: {
    id: string;
    title: string;
    badge: string;
    badgeColor: string;
    icon: React.ElementType;
    description: string;
    plan: BlockPlanResult;
  }[] = [
    {
      id: 'sc_night_wr',
      title: 'Night Track Renewal (Western Line)',
      badge: 'Zero Delay • 99% Safety',
      badgeColor: 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300',
      icon: Clock,
      description: 'Andheri ↔ Borivali corridor: Automated tamping in the post-midnight 01:15 AM window with seamless fast-track local diversion.',
      plan: {
        id: 'SC-WR-01',
        line: 'Western',
        section: 'Andheri – Borivali',
        maintenanceType: 'Heavy Track Tamping & Alignment',
        durationHours: 2,
        shift: 'Night (Recommended)',
        suggestedWindow: {
          start: '01:15 AM',
          end: '03:15 AM',
          date: 'Tonight (01 Sep 2026)',
        },
        hasConflict: false,
        reason: 'Lowest passenger crowd (<2% peak load) + 0 scheduled local trains on Slow track.',
        passengerCrowdIndex: 2,
        crowdLevel: 'Minimal (<3%)',
        trainsScheduledInWindow: 1,
        divertedTrainsCount: 1,
        affectedTrainNumbers: ['90124 Borivali Slow', '90128 Virar Fast'],
        expectedDelayMins: 8,
        safetyScore: 99,
        corridorAvailabilityImpact: 95,
        alertAdvanceNoticeHours: 6,
        isApproved: false,
      },
    },
    {
      id: 'sc_mega_cr',
      title: 'Sunday Mega-Block (Central Line)',
      badge: 'Planned Afternoon Window',
      badgeColor: 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300',
      icon: Zap,
      description: 'Dadar ↔ Kurla section: Major overhead wire inspection between 11:30 AM – 02:30 PM with 6-hour advance commuter advisory.',
      plan: {
        id: 'SC-CR-02',
        line: 'Central',
        section: 'Dadar – Kurla',
        maintenanceType: 'Overhead Electric (OHE) Wire Inspection',
        durationHours: 3,
        shift: 'Afternoon Mega-Block',
        suggestedWindow: {
          start: '11:30 AM',
          end: '02:30 PM',
          date: 'Sunday (07 Sep 2026)',
        },
        hasConflict: false,
        reason: 'Non-peak afternoon window. 4 slow locals routed via fast line with 12-15 min advance schedule padding.',
        passengerCrowdIndex: 28,
        crowdLevel: 'Moderate (15-30%)',
        trainsScheduledInWindow: 6,
        divertedTrainsCount: 4,
        affectedTrainNumbers: ['97011 Thane Slow', '97015 Kalyan Slow', '97021 Dombivli Local'],
        expectedDelayMins: 14,
        safetyScore: 96,
        corridorAvailabilityImpact: 91,
        alertAdvanceNoticeHours: 6,
        isApproved: false,
      },
    },
    {
      id: 'sc_monsoon_harbour',
      title: 'Monsoon Culvert Drainage (Harbour Line)',
      badge: 'High Priority Prep',
      badgeColor: 'bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300',
      icon: CloudRain,
      description: 'Kurla ↔ Panvel section: Desilting track culverts to prevent waterlogging with clean midnight power isolation.',
      plan: {
        id: 'SC-HR-03',
        line: 'Harbour',
        section: 'Kurla – Panvel (Harbour)',
        maintenanceType: 'Monsoon Culvert & Track Drainage Desilting',
        durationHours: 3,
        shift: 'Night (Recommended)',
        suggestedWindow: {
          start: '01:00 AM',
          end: '04:00 AM',
          date: 'Tomorrow (02 Sep 2026)',
        },
        hasConflict: false,
        reason: 'Zero cross-harbour commuter load during 01:00 AM window. Pre-monsoon safety clearing executed with 100% buffer.',
        passengerCrowdIndex: 1,
        crowdLevel: 'Minimal (<3%)',
        trainsScheduledInWindow: 0,
        divertedTrainsCount: 0,
        affectedTrainNumbers: ['98005 Belapur Local'],
        expectedDelayMins: 5,
        safetyScore: 98,
        corridorAvailabilityImpact: 94,
        alertAdvanceNoticeHours: 6,
        isApproved: false,
      },
    },
    {
      id: 'sc_conflict_test',
      title: 'Morning Rush Conflict Simulation (Stress Test)',
      badge: 'Conflict Flagged by AI',
      badgeColor: 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300',
      icon: AlertTriangle,
      description: 'Demonstrates how the Smart Conflict Check system instantly rejects unsafe 08:30 AM slots to protect 85,000+ commuters from severe delays.',
      plan: {
        id: 'SC-TEST-04',
        line: 'Western',
        section: 'Churchgate – Dadar',
        maintenanceType: 'Heavy Track Tamping & Alignment',
        durationHours: 2,
        shift: 'Custom',
        suggestedWindow: {
          start: '08:30 AM',
          end: '10:30 AM',
          date: 'Peak Morning Rush',
        },
        hasConflict: true,
        reason: 'Severe Commuter Clash: 28 peak local trains scheduled + 98% passenger density load. Block rejected by AI safety rules; Night window 01:30 AM recommended instead.',
        passengerCrowdIndex: 98,
        crowdLevel: 'High Rush (>70%)',
        trainsScheduledInWindow: 28,
        divertedTrainsCount: 22,
        affectedTrainNumbers: ['90012 CCG Fast', '90014 Borivali Slow', '90018 Virar AC Fast', '90022 Dahanu Fast'],
        expectedDelayMins: 45,
        safetyScore: 42,
        corridorAvailabilityImpact: 60,
        alertAdvanceNoticeHours: 1,
        isApproved: false,
      },
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-xl rounded-[24px] border border-slate-200/80 dark:border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] relative">
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                SIH Judge Demo Scenarios
              </h3>
              <p className="text-xs text-slate-500 dark:text-gray-400">
                Select any pre-configured Mumbai suburban situation to test the optimizer instantly.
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

        {/* Scenarios Grid */}
        <div className="p-5 overflow-y-auto space-y-3">
          {scenarios.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                onClick={() => {
                  onSelectScenario(item.plan);
                  onClose();
                }}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-100/60 dark:bg-white/5 hover:bg-blue-500/10 dark:hover:bg-blue-500/15 hover:border-blue-400 dark:hover:border-blue-500 transition cursor-pointer group"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-black/40 border border-slate-200 dark:border-white/10 flex items-center justify-center text-blue-600 dark:text-blue-400 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0 border ${item.badgeColor}`}>
                    {item.badge}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="p-4 bg-slate-100/50 dark:bg-black/30 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400">
          <span>Click any scenario to auto-populate the dashboard.</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-slate-200 dark:bg-white/10 hover:bg-slate-300 dark:hover:bg-white/20 text-slate-800 dark:text-gray-200 text-xs font-semibold cursor-pointer transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
