import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { leads } from '@/lib/mock-data';

export default function LeadsPage() {
  return (
    <AppShell title="Leads" subtitle="Lead pipeline with intent and next-action visibility.">
      <div className="card" style={{ padding: 22 }}>
        <table className="table"><thead><tr><th>ID</th><th>Buyer</th><th>Vehicle</th><th>Intent</th><th>Status</th><th>Open</th></tr></thead><tbody>{leads.map((lead) => <tr key={lead.id}><td>{lead.id}</td><td>{lead.buyerName}</td><td>{lead.vehicleInterest}</td><td>{lead.intentLevel}</td><td>{lead.status}</td><td><Link href={`/app/leads/${lead.id}`}>View</Link></td></tr>)}</tbody></table>
      </div>
    </AppShell>
  );
}
