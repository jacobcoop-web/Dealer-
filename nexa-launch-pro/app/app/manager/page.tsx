import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { KPIGrid } from '@/components/kpi-grid';
import { SectionCard } from '@/components/section-card';
import { MiniBarChart } from '@/components/mini-bar-chart';
import { kpisByRole, calls, repLeaderboard, routingScenarios } from '@/lib/mock-data';

export default function ManagerPage() {
  return (
    <AppShell title="Manager dashboard" subtitle="Routing quality, missed opportunities, and rep coaching visibility." actions={<Link className="btn btn-primary" href="/app/coaching">Open coaching queue</Link>}>
      <KPIGrid items={kpisByRole.manager} />
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 18 }}>
        <SectionCard title="Rep leaderboard" subtitle="Mock close count this month"><MiniBarChart data={repLeaderboard} /></SectionCard>
        <SectionCard title="Recent calls" subtitle="Click into a call detail next">
          <div className="list">
            {calls.map((call) => <div className="list-item" key={call.id}><strong>{call.callerName}</strong> — {call.vehicleInterest}<div className="small">{call.timestamp} • {call.sentiment} • {call.urgency} urgency</div></div>)}
          </div>
        </SectionCard>
      </div>
      <div className="card" style={{ padding: 22, marginTop: 18 }}>
        <h3 style={{ marginTop: 0 }}>Routing rationale log</h3>
        <table className="table"><thead><tr><th>Lead</th><th>Recommended rep</th><th>Fit score</th><th>Reason</th></tr></thead><tbody>{routingScenarios.map((row) => <tr key={row.lead}><td>{row.lead}</td><td>{row.topRep}</td><td>{row.fitScore}</td><td>{row.reason}</td></tr>)}</tbody></table>
      </div>
    </AppShell>
  );
}
