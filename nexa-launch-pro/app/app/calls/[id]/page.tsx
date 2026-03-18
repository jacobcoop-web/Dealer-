import { AppShell } from '@/components/app-shell';
import { sampleCallAnalysis } from '@/lib/mock-data';

export default function CallDetailPage({ params }: { params: { id: string } }) {
  return (
    <AppShell title={`Call ${params.id}`} subtitle="Transcript analysis, recommended rep, and next best action.">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>AI summary</h3>
          <p className="muted">{sampleCallAnalysis.summary}</p>
          <p><strong>Urgency:</strong> {sampleCallAnalysis.urgency}</p>
          <p><strong>Intent score:</strong> {sampleCallAnalysis.intentScore}</p>
          <p><strong>Recommended rep:</strong> {sampleCallAnalysis.recommendedRep}</p>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <h3 style={{ marginTop: 0 }}>Follow-up draft</h3>
          <div className="panel" style={{ padding: 14 }}>{sampleCallAnalysis.followUpDraft}</div>
          <h4>Manager flag</h4>
          <div className="small">{sampleCallAnalysis.managerFlag}</div>
        </div>
      </div>
    </AppShell>
  );
}
