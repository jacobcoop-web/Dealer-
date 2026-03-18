import { MarketingNav } from '@/components/marketing-nav';

export default function PricingPage() {
  return (
    <>
      <MarketingNav />
      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {[
            ['Pilot', '$1.5k setup + $750/mo', ['1 rooftop', 'Founders-only onboarding', 'Weekly review call']],
            ['Growth', '$3k setup + $1.5k/mo', ['Up to 5 rooftops', 'Scorecards + reports', 'Automation workflows']],
            ['Enterprise', 'Custom', ['Multi-store rollups', 'Custom integrations', 'Exec reporting']]
          ].map(([name, price, bullets]) => (
            <div className="card" style={{ padding: 24 }} key={name as string}>
              <div className="eyebrow">{name as string}</div>
              <h2 style={{ marginTop: 8 }}>{price as string}</h2>
              <ul className="muted">
                {(bullets as string[]).map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
