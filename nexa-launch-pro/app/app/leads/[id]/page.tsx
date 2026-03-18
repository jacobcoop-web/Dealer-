import { AppShell } from '@/components/app-shell';
import { leads, sampleCallAnalysis } from '@/lib/mock-data';

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const lead = leads.find((item) => item.id === params.id) ?? leads[0];
  return (
    <AppShell title={`Lead ${lead.id}`} subtitle="Buyer profile, recommended action, and generated follow-up.">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>{lead.buyerName}</h3>
          <p className="muted">{lead.vehicleInterest}</p>
          <p><strong>Intent:</strong> {lead.intentLevel}</p>
          <p><strong>Status:</strong> {lead.status}</p>
          <p><strong>Next action:</strong> {lead.nextAction}</p>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>Suggested follow-up</h3>
          <div className="panel" style={{ padding: 14 }}>{sampleCallAnalysis.followUpDraft}</div>
        </div>
      </div>
    </AppShell>
  );
}
