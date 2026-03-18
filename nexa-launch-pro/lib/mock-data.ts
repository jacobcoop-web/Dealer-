import { KPI, Lead, CallAnalysis, Role, CallRecord, ReportCard, IntegrationStatus, RoutingScenario, RepScorecard } from '@/types';

export const landingProof = [
  'AI call summaries in seconds',
  'Lead routing by buyer fit',
  'Instant follow-up generation',
  'Manager coaching visibility',
  'Owner ROI snapshots',
  'After-hours recovery workflows'
];

export const v2Features = [
  'CRM sync adapters',
  'Multi-rooftop rollups',
  'Rep scorecards',
  'Coaching queues',
  'AI objection clustering',
  'After-hours missed-call workflows',
  'Revenue attribution modeling',
  'Executive weekly reports',
  'Template automations',
  'Role-based settings'
];

export const kpisByRole: Record<Role, KPI[]> = {
  rep: [
    { label: 'Assigned leads today', value: '18', delta: '+4 vs yesterday' },
    { label: 'Hot leads', value: '6', delta: '+2 this hour' },
    { label: 'Follow-ups due', value: '9', delta: '3 overdue' },
    { label: 'Close rate', value: '24%', delta: '+3.2 pts' }
  ],
  manager: [
    { label: 'Inbound calls today', value: '74', delta: '+11% week over week' },
    { label: 'Missed opportunities', value: '8', delta: '-3 vs yesterday' },
    { label: 'Follow-up compliance', value: '87%', delta: '+5 pts' },
    { label: 'Recovered after-hours leads', value: '12', delta: '+4 this week' }
  ],
  owner: [
    { label: 'Revenue influenced', value: '$182k', delta: '+14% month over month' },
    { label: 'Close rate', value: '22.8%', delta: '+2.4 pts' },
    { label: 'Lead leakage', value: '7.1%', delta: '-1.9 pts' },
    { label: 'Average rep fit score', value: '84', delta: '+7 pts' }
  ]
};

export const leads: Lead[] = [
  { id: 'LD-1021', buyerName: 'Mia Thompson', vehicleInterest: '2025 Honda CR-V EX', intentLevel: 'High', status: 'Assigned', nextAction: 'Call within 10 min' },
  { id: 'LD-1022', buyerName: 'Daniel Reyes', vehicleInterest: '2024 Ford F-150 XLT', intentLevel: 'Medium', status: 'Follow-up due', nextAction: 'Send trade-in follow-up' },
  { id: 'LD-1023', buyerName: 'Avery Brooks', vehicleInterest: '2025 Corolla Hybrid', intentLevel: 'High', status: 'Open', nextAction: 'Book test drive' },
  { id: 'LD-1024', buyerName: 'Sofia Patel', vehicleInterest: '2025 BMW X3', intentLevel: 'Medium', status: 'Nurture', nextAction: 'Share payment options' }
];

export const calls: CallRecord[] = [
  { id: 'CALL-301', callerName: 'Mia Thompson', vehicleInterest: '2025 Honda CR-V EX', sentiment: 'Positive', timestamp: '10:14 AM', urgency: 'High' },
  { id: 'CALL-302', callerName: 'Daniel Reyes', vehicleInterest: '2024 Ford F-150 XLT', sentiment: 'Neutral', timestamp: '11:22 AM', urgency: 'Medium' },
  { id: 'CALL-303', callerName: 'Sofia Patel', vehicleInterest: '2025 BMW X3', sentiment: 'Positive', timestamp: '12:05 PM', urgency: 'Medium' }
];

export const sampleCallAnalysis: CallAnalysis = {
  summary: 'Caller wants a family SUV this weekend, asked about a 2025 Honda CR-V EX, mentioned trade-in value and monthly payment sensitivity.',
  intentScore: 91,
  urgency: 'High',
  objections: ['Wants firm monthly payment range', 'Comparing with Toyota RAV4'],
  recommendedRep: 'Jordan Ellis',
  followUpDraft: 'Hi Mia — this is Jordan from Nexa Motors. I pulled the CR-V EX options we discussed and can have numbers plus trade-in estimates ready today. Would 4:30 or 5:15 work for a quick visit?',
  managerFlag: 'Strong buyer intent. Fast response is critical.'
};

export const closeRateTrend = [
  { name: 'Jan', value: 19 },
  { name: 'Feb', value: 20 },
  { name: 'Mar', value: 22 },
  { name: 'Apr', value: 24 },
  { name: 'May', value: 23 },
  { name: 'Jun', value: 26 }
];

export const repLeaderboard = [
  { name: 'Jordan', value: 14 },
  { name: 'Elena', value: 11 },
  { name: 'Marcus', value: 9 },
  { name: 'Tori', value: 8 }
];

export const reportCards: ReportCard[] = [
  { title: 'Executive Weekly Report', description: 'Store-level trendline, close-rate deltas, routing quality, and recovery workflow results.', cadence: 'Weekly' },
  { title: 'Manager Coaching Digest', description: 'Rep talk-track opportunities, missed urgency flags, and objection clusters.', cadence: 'Daily' },
  { title: 'Owner ROI Snapshot', description: 'Revenue influenced, lead leakage reduction, and high-performing rooftops.', cadence: 'Monthly' }
];

export const integrations: IntegrationStatus[] = [
  { name: 'DealerSocket', status: 'Ready', type: 'CRM' },
  { name: 'VinSolutions', status: 'Planned', type: 'CRM' },
  { name: 'RingCentral', status: 'Planned', type: 'Telephony' },
  { name: 'Twilio', status: 'Ready', type: 'Messaging' },
  { name: 'HubSpot', status: 'Ready', type: 'Automation' }
];

export const routingScenarios: RoutingScenario[] = [
  { lead: 'Mia / CR-V', topRep: 'Jordan Ellis', fitScore: 94, reason: 'Best compact SUV close rate + fastest response time' },
  { lead: 'Daniel / F-150', topRep: 'Marcus Reed', fitScore: 88, reason: 'Truck specialization + strong trade-in conversion' },
  { lead: 'Sofia / BMW X3', topRep: 'Elena Park', fitScore: 91, reason: 'Luxury buyer handling + financing close rate' }
];

export const scorecards: RepScorecard[] = [
  { rep: 'Jordan Ellis', closeRate: '29%', followUpCompliance: '94%', avgResponseTime: '7 min', coachingPriority: 'Low' },
  { rep: 'Elena Park', closeRate: '26%', followUpCompliance: '91%', avgResponseTime: '9 min', coachingPriority: 'Low' },
  { rep: 'Marcus Reed', closeRate: '21%', followUpCompliance: '78%', avgResponseTime: '16 min', coachingPriority: 'High' },
  { rep: 'Tori King', closeRate: '19%', followUpCompliance: '82%', avgResponseTime: '13 min', coachingPriority: 'Medium' }
];
