import { AppShell } from '@/components/app-shell';

export default function SettingsPage() {
  return (
    <AppShell title="Settings" subtitle="Role controls, notification rules, and AI prompt configuration.">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>Notification rules</h3>
          <div className="list">
            <div className="list-item">High-intent call alert within 30 seconds</div>
            <div className="list-item">Missed-call recovery SMS after 5 minutes</div>
            <div className="list-item">Daily manager digest at 6:00 PM</div>
          </div>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>AI controls</h3>
          <div className="small">Model provider, routing weights, and follow-up prompt templates belong here once you wire real settings storage.</div>
        </div>
      </div>
    </AppShell>
  );
}
