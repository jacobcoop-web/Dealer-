import { AppShell } from '@/components/app-shell';
import { reportCards } from '@/lib/mock-data';

export default function ReportsPage() {
  return (
    <AppShell title="Reports" subtitle="Executive and operating reports ready for export or email scheduling.">
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {reportCards.map((card) => (
          <div className="card" style={{ padding: 22 }} key={card.title}>
            <div className="eyebrow">{card.cadence}</div>
            <h3 style={{ margin: '8px 0' }}>{card.title}</h3>
            <p className="muted">{card.description}</p>
            <button className="btn btn-secondary">Preview API payload</button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
