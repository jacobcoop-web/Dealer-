import { KPI } from '@/types';

export function KPIGrid({ items }: { items: KPI[] }) {
  return (
    <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
      {items.map((item) => (
        <div key={item.label} className="card kpi">
          <div className="kpi-label">{item.label}</div>
          <div className="kpi-value">{item.value}</div>
          <div className="kpi-delta">{item.delta}</div>
        </div>
      ))}
    </div>
  );
}
