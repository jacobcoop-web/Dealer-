import { AppShell } from '@/components/app-shell';
import { KPIGrid } from '@/components/kpi-grid';
import { SectionCard } from '@/components/section-card';
import { kpisByRole, leads, sampleCallAnalysis } from '@/lib/mock-data';

export default function RepPage() {
  return (
    <AppShell title="Rep dashboard" subtitle="Your assigned leads, summaries, and fastest next actions." actions={<button className="btn btn-primary">Sync inbox</button>}>
      <KPIGrid items={kpisByRole.rep} />
      <div className="grid" style={{ gridTemplateColumns: '1.1fr .9fr', marginTop: 18 }}>
        <SectionCard title="My lead queue" subtitle="Prioritized by buyer intent and response urgency">
          <div className="list">
            {leads.map((lead) => <div className="list-item" key={lead.id}><strong>{lead.buyerName}</strong> — {lead.vehicleInterest}<div className="small">{lead.intentLevel} intent • {lead.status} • {lead.nextAction}</div></div>)}
          </div>
        </SectionCard>
        <SectionCard title="Latest AI summary" subtitle="What to know before calling back">
          <p className="muted">{sampleCallAnalysis.summary}</p>
          <div className="panel" style={{ padding: 14, marginTop: 12 }}><strong>Recommended rep:</strong> {sampleCallAnalysis.recommendedRep}</div>
          <div className="panel" style={{ padding: 14, marginTop: 12 }}><strong>Follow-up draft:</strong><br />{sampleCallAnalysis.followUpDraft}</div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
