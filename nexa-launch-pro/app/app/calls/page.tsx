import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { calls } from '@/lib/mock-data';

export default function CallsPage() {
  return (
    <AppShell title="Calls" subtitle="Recent calls, urgency tags, and click-through detail views.">
      <div className="card" style={{ padding: 22 }}>
        <table className="table"><thead><tr><th>ID</th><th>Caller</th><th>Vehicle</th><th>Urgency</th><th>Open</th></tr></thead><tbody>{calls.map((call) => <tr key={call.id}><td>{call.id}</td><td>{call.callerName}</td><td>{call.vehicleInterest}</td><td>{call.urgency}</td><td><Link href={`/app/calls/${call.id}`}>View</Link></td></tr>)}</tbody></table>
      </div>
    </AppShell>
  );
}
