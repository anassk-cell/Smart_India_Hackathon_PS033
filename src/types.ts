export type RailwayLine = 'Western' | 'Central' | 'Harbour';

export interface Station {
  id: string;
  name: string;
  code: string;
  line: RailwayLine;
}

export interface Section {
  id: string;
  name: string;
  line: RailwayLine;
  fromStation: string;
  toStation: string;
  trackCount: number;
  averageDailyTrains: number;
  dailyPassengersEstimate: string;
  optimalDefaultWindow: {
    start: string;
    end: string;
    durationHrs: number;
  };
}

export interface MaintenanceType {
  id: string;
  title: string;
  description: string;
  defaultDurationHours: number;
  priority: 'Routine' | 'High Safety' | 'Urgent Monsoon Prep';
  requiredTrackIsolation: 'Full Block' | 'Slow Line Only' | 'Fast Line Only' | 'OHE Power Cut';
}

export interface BlockPlanResult {
  id: string;
  line: RailwayLine;
  section: string;
  maintenanceType: string;
  durationHours: number;
  shift: 'Night (Recommended)' | 'Afternoon Mega-Block' | 'Custom';
  suggestedWindow: {
    start: string;
    end: string;
    date: string;
  };
  hasConflict: boolean;
  conflictDetails?: string;
  reason: string;
  passengerCrowdIndex: number; // 0 - 100
  crowdLevel: 'Minimal (<3%)' | 'Moderate (15-30%)' | 'High Rush (>70%)';
  trainsScheduledInWindow: number;
  divertedTrainsCount: number;
  affectedTrainNumbers: string[];
  expectedDelayMins: number;
  safetyScore: number; // 0 - 100
  corridorAvailabilityImpact: number; // %
  alertAdvanceNoticeHours: number;
  isApproved?: boolean;
}

export interface PassengerImpactAlert {
  id: string;
  section: string;
  line: RailwayLine;
  scheduledTime: string;
  expectedDelayDisplay: string;
  affectedTrains: string[];
  advanceNoticeHours: number;
  status: 'Dispatched' | 'Scheduled' | 'Broadcasting';
  commuterMessage: string;
  alternateRouteSuggested: string;
}

export interface ScheduledBlock {
  id: string;
  date: string;
  section: string;
  line: RailwayLine;
  timeWindow: string;
  type: string;
  status: 'Approved' | 'In Progress' | 'Scheduled' | 'Completed';
  crewAssigned: string;
  affectedTrainsCount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  type: 'success' | 'alert' | 'info';
  read: boolean;
}
