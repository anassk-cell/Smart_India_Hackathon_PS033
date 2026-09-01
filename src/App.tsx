/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar, TabType } from './components/Sidebar';
import { MetricCards } from './components/MetricCards';
import { MaintenancePlanner } from './components/MaintenancePlanner';
import { PassengerForecast } from './components/PassengerForecast';
import { TimelineView } from './components/TimelineView';
import { ConfirmPanel } from './components/ConfirmPanel';
import { BottomSummary } from './components/BottomSummary';
import { ScenarioPresetsModal } from './components/ScenarioPresetsModal';
import { PassengerAlertModal } from './components/PassengerAlertModal';
import { CustomizeTimeModal } from './components/CustomizeTimeModal';
import { BlockDetailsModal } from './components/BlockDetailsModal';
import { ReportsTab } from './components/tabs/ReportsTab';
import { SettingsTab } from './components/tabs/SettingsTab';
import { Footer } from './components/Footer';
import { BlockPlanResult, ScheduledBlock, NotificationItem } from './types';
import { INITIAL_NOTIFICATIONS } from './data/mumbaiRailwayData';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [userRole, setUserRole] = useState<'Maintenance Team' | 'Control Room'>('Maintenance Team');
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Modals state
  const [showPresetsModal, setShowPresetsModal] = useState<boolean>(false);
  const [showAlertModal, setShowAlertModal] = useState<boolean>(false);
  const [showCustomizeModal, setShowCustomizeModal] = useState<boolean>(false);
  const [selectedBlockDetail, setSelectedBlockDetail] = useState<ScheduledBlock | null>(null);

  // Active Plan State
  const [currentPlan, setCurrentPlan] = useState<BlockPlanResult>({
    id: 'BLK-2026-891',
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
    safetyScore: 98,
    corridorAvailabilityImpact: 95,
    alertAdvanceNoticeHours: 6,
    isApproved: false,
  });

  // Sync dark class on HTML root
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handlePlanChange = (newPlan: BlockPlanResult) => {
    setCurrentPlan(newPlan);
  };

  const handleApprovePlan = (approvedPlan: BlockPlanResult) => {
    setCurrentPlan(approvedPlan);
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: `Block Permit Approved: ${approvedPlan.section}`,
      message: `Work Order dispatched for ${approvedPlan.suggestedWindow.start} - ${approvedPlan.suggestedWindow.end}. Safety clearances notified.`,
      timeAgo: 'Just now',
      type: 'success',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleBroadcastSuccess = () => {
    const newNotif: NotificationItem = {
      id: `notif_${Date.now()}`,
      title: 'Passenger Broadcast Dispatched',
      message: `Advance warning notice sent to commuters on ${currentPlan.line} Line for ${currentPlan.suggestedWindow.start} slot.`,
      timeAgo: 'Just now',
      type: 'info',
      read: false,
    };
    setNotifications([newNotif, ...notifications]);
  };

  return (
    <div
      className={`min-h-screen font-sans transition-colors duration-250 ${
        darkMode ? 'bg-[#0B1220] text-slate-100' : 'bg-[#F7F9FC] text-slate-800'
      } relative overflow-x-hidden flex flex-col`}
    >
      {/* Frosted Glass Ambient Corner Glows */}
      {darkMode && (
        <>
          {/* Top-left soft blue ambient blur */}
          <div className="pointer-events-none fixed top-[-100px] left-[-100px] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] z-0" />
          {/* Bottom-right soft amber ambient blur */}
          <div className="pointer-events-none fixed bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-amber-500/5 rounded-full blur-[120px] z-0" />
        </>
      )}

      {/* Main Sticky Header */}
      <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        userRole={userRole}
        setUserRole={setUserRole}
        notifications={notifications}
        onClearNotifications={() =>
          setNotifications(notifications.map((n) => ({ ...n, read: true })))
        }
        onOpenPresets={() => setShowPresetsModal(true)}
      />

      {/* Main Layout Body */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto relative z-10">
        {/* Left Rail Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Content View Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 overflow-y-auto">
          {/* Mobile Tab Quick Selector */}
          <div className="flex md:hidden overflow-x-auto pb-2 gap-1.5 scrollbar-none">
            {[
              { id: 'dashboard', label: 'Dashboard' },
              { id: 'planner', label: 'Plan Block' },
              { id: 'timeline', label: 'Timeline' },
              { id: 'passenger_alerts', label: 'Passenger Alerts' },
              { id: 'reports', label: 'Reports' },
              { id: 'settings', label: 'Settings' },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as TabType)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Conditional Tab Rendering */}
          {activeTab === 'reports' ? (
            <ReportsTab />
          ) : activeTab === 'settings' ? (
            <SettingsTab />
          ) : activeTab === 'timeline' ? (
            <div className="space-y-6">
              <TimelineView currentPlan={currentPlan} />
              <ConfirmPanel
                currentPlan={currentPlan}
                onApprove={handleApprovePlan}
                onCustomizeTime={() => setShowCustomizeModal(true)}
              />
            </div>
          ) : activeTab === 'passenger_alerts' ? (
            <div className="space-y-6">
              <PassengerForecast
                currentPlan={currentPlan}
                onOpenAlertModal={() => setShowAlertModal(true)}
              />
              <BottomSummary onSelectBlock={(b) => setSelectedBlockDetail(b)} />
            </div>
          ) : activeTab === 'planner' ? (
            <div className="space-y-6">
              <MaintenancePlanner
                currentPlan={currentPlan}
                onPlanChange={handlePlanChange}
                onApprove={handleApprovePlan}
                onCustomizeTime={() => setShowCustomizeModal(true)}
              />
              <PassengerForecast
                currentPlan={currentPlan}
                onOpenAlertModal={() => setShowAlertModal(true)}
              />
              <ConfirmPanel
                currentPlan={currentPlan}
                onApprove={handleApprovePlan}
                onCustomizeTime={() => setShowCustomizeModal(true)}
              />
            </div>
          ) : (
            /* Default Dashboard / Overview View with complete requested sections */
            <div className="space-y-6">
              {/* 3. Top Overview Cards */}
              <MetricCards
                corridorAvailability={currentPlan.corridorAvailabilityImpact}
                windowsFoundCount={14}
                passengersProtected="420,000+"
                systemHealth={94}
              />

              {/* 4. Plan a Maintenance Block (Main interactive card) */}
              <MaintenancePlanner
                currentPlan={currentPlan}
                onPlanChange={handlePlanChange}
                onApprove={handleApprovePlan}
                onCustomizeTime={() => setShowCustomizeModal(true)}
              />

              {/* 5. Passenger Impact Forecast (Advance Warning System) */}
              <PassengerForecast
                currentPlan={currentPlan}
                onOpenAlertModal={() => setShowAlertModal(true)}
              />

              {/* 6. Simple Timeline View */}
              <TimelineView currentPlan={currentPlan} />

              {/* 7. Confirm / Approval Panel */}
              <ConfirmPanel
                currentPlan={currentPlan}
                onApprove={handleApprovePlan}
                onCustomizeTime={() => setShowCustomizeModal(true)}
              />

              {/* 8. Bottom Summary Row */}
              <BottomSummary onSelectBlock={(b) => setSelectedBlockDetail(b)} />
            </div>
          )}
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ScenarioPresetsModal
        isOpen={showPresetsModal}
        onClose={() => setShowPresetsModal(false)}
        onSelectScenario={(presetPlan) => {
          setCurrentPlan(presetPlan);
        }}
      />

      <PassengerAlertModal
        isOpen={showAlertModal}
        onClose={() => setShowAlertModal(false)}
        plan={currentPlan}
        onBroadcastSuccess={handleBroadcastSuccess}
      />

      <CustomizeTimeModal
        isOpen={showCustomizeModal}
        onClose={() => setShowCustomizeModal(false)}
        plan={currentPlan}
        onSaveCustomTime={(updated) => setCurrentPlan(updated)}
      />

      <BlockDetailsModal
        block={selectedBlockDetail}
        onClose={() => setSelectedBlockDetail(null)}
      />
    </div>
  );
}
