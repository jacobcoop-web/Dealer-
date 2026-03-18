import { AppShell } from '@/components/app-shell';
import { SectionCard } from '@/components/section-card';
import { MiniBarChart } from '@/components/mini-bar-chart';
import { MiniLineChart } from '@/components/mini-line-chart';
import { closeRateTrend, repLeaderboard } from '@/lib/mock-data';

export default function AnalyticsPage() {
  return (
    <AppShell title="Analytics" subtitle="Trendlines and top-line commercial metrics.">
      <div className="grid" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <SectionCard title="Close-rate trend"><MiniLineChart data={closeRateTrend} /></SectionCard>
        <SectionCard title="Closed deals by rep"><MiniBarChart data={repLeaderboard} /></SectionCard>
      </div>
    </AppShell>
  );
}
