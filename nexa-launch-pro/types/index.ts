export type Role = 'rep' | 'manager' | 'owner';

export type KPI = { label: string; value: string; delta: string };

export type Lead = {
  id: string;
  buyerName: string;
  vehicleInterest: string;
  intentLevel: string;
  status: string;
  nextAction: string;
};

export type CallAnalysis = {
  summary: string;
  intentScore: number;
  urgency: string;
  objections: string[];
  recommendedRep: string;
  followUpDraft: string;
  managerFlag: string;
};

export type CallRecord = {
  id: string;
  callerName: string;
  vehicleInterest: string;
  sentiment: string;
  timestamp: string;
  urgency: string;
};

export type ReportCard = { title: string; description: string; cadence: string };
export type IntegrationStatus = { name: string; status: string; type: string };
export type RoutingScenario = { lead: string; topRep: string; fitScore: number; reason: string };
export type RepScorecard = { rep: string; closeRate: string; followUpCompliance: string; avgResponseTime: string; coachingPriority: string };
