import { AppShell } from '@/components/app-shell';

const items = [
  'Marcus: slow response time on high-intent truck leads',
  'Tori: payment-objection handling needs stronger closing language',
  'Store-wide: weekend family SUV leads convert better with under-10-minute response'
];

export default function CoachingPage() {
  return (
    <AppShell title="Coaching queue" subtitle="Actionable manager insights pulled from transcripts and outcomes.">
      <div className="list">{items.map((item) => <div key={item} className="list-item">{item}</div>)}</div>
    </AppShell>
  );
}
