import { AppShell } from '@/components/app-shell';
import { KPIGrid } from '@/components/kpi-grid';
import { SectionCard } from '@/components/section-card';
import { MiniLineChart } from '@/components/mini-line-chart';
import { closeRateTrend, kpisByRole, scorecards } from '@/lib/mock-data';

export default function OwnerPage() {
  return (
    <AppShell title="Owner dashboard" subtitle="Revenue, leakage, close-rate trendlines, and rep comparison views." actions={<button className="btn btn-primary">Generate board report</button>}>
      <KPIGrid items={kpisByRole.owner} />
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', marginTop: 18 }}>
        <SectionCard title="Close-rate trend" subtitle="Mock 6-month trend"><MiniLineChart data={closeRateTrend} /></SectionCard>
        <SectionCard title="Rep comparison" subtitle="Scorecard view for executive review">
          <table className="table"><thead><tr><th>Rep</th><th>Close rate</th><th>Follow-up</th><th>Response time</th></tr></thead><tbody>{scorecards.map((row) => <tr key={row.rep}><td>{row.rep}</td><td>{row.closeRate}</td><td>{row.followUpCompliance}</td><td>{row.avgResponseTime}</td></tr>)}</tbody></table>
        </SectionCard>
      </div>
    </AppShell>
  );
}
