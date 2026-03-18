import { AppShell } from '@/components/app-shell';
import { scorecards } from '@/lib/mock-data';

export default function ScorecardsPage() {
  return (
    <AppShell title="Rep scorecards" subtitle="Performance comparison and coaching priority map.">
      <div className="card" style={{ padding: 22 }}>
        <table className="table"><thead><tr><th>Rep</th><th>Close rate</th><th>Follow-up compliance</th><th>Avg response</th><th>Coaching priority</th></tr></thead><tbody>{scorecards.map((row) => <tr key={row.rep}><td>{row.rep}</td><td>{row.closeRate}</td><td>{row.followUpCompliance}</td><td>{row.avgResponseTime}</td><td>{row.coachingPriority}</td></tr>)}</tbody></table>
      </div>
    </AppShell>
  );
}
