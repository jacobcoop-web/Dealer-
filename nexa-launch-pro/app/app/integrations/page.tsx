import { AppShell } from '@/components/app-shell';
import { integrations } from '@/lib/mock-data';

export default function IntegrationsPage() {
  return (
    <AppShell title="Integrations" subtitle="CRM, telephony, messaging, and automation connectors.">
      <div className="card" style={{ padding: 22 }}>
        <table className="table"><thead><tr><th>Name</th><th>Type</th><th>Status</th><th>Action</th></tr></thead><tbody>{integrations.map((row) => <tr key={row.name}><td>{row.name}</td><td>{row.type}</td><td>{row.status}</td><td><button className="btn btn-secondary">Configure</button></td></tr>)}</tbody></table>
      </div>
    </AppShell>
  );
}
