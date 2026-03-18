import { AppShell } from '@/components/app-shell';

export default function BillingPage() {
  return (
    <AppShell title="Billing" subtitle="Pricing plan, expansion scope, and payment integration placeholder.">
      <div className="grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
        {[
          ['Current plan', 'Pilot', '1 rooftop • founder support'],
          ['Next step', 'Growth', 'Unlock multi-rooftop rollups'],
          ['Processor', 'Stripe', 'Wire checkout and invoices next']
        ].map(([label, value, note]) => <div className="card" key={label} style={{ padding: 22 }}><div className="eyebrow">{label}</div><h2 style={{ margin: '8px 0' }}>{value}</h2><div className="muted">{note}</div></div>)}
      </div>
    </AppShell>
  );
}
