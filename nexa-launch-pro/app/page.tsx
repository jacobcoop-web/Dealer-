import Link from 'next/link';
import { MarketingNav } from '@/components/marketing-nav';
import { landingProof, v2Features } from '@/lib/mock-data';

export default function HomePage() {
  return (
    <>
      <MarketingNav />
      <section className="hero">
        <div className="container">
          <span className="badge">AI dealership operating layer</span>
          <h1>Stop losing inbound phone leads.</h1>
          <p>
            Nexa analyzes buyer intent, recommends the best rep, drafts the next follow-up, recovers after-hours opportunities, and gives managers and owners a clean operating view across the store.
          </p>
          <div style={{ display: 'flex', gap: 12, marginTop: 24, flexWrap: 'wrap' }}>
            <Link href="/demo" className="btn btn-primary">Book a live walkthrough</Link>
            <Link href="/app/manager" className="btn btn-secondary">View product preview</Link>
          </div>
          <div className="stat-strip">
            {['+14% close-rate lift model', 'Recovered missed leads', 'Rep scorecards', 'Executive weekly reports'].map((item) => (
              <div className="panel" key={item}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: '1.2fr .8fr' }}>
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 30, marginTop: 0 }}>How Nexa works</h2>
            <ol className="muted" style={{ lineHeight: 1.8, paddingLeft: 20 }}>
              <li>Customer calls the store.</li>
              <li>Nexa analyzes the transcript, urgency, and objections.</li>
              <li>The system recommends the best-fit rep and next action.</li>
              <li>Rep gets an instant summary and follow-up draft.</li>
              <li>Managers and owners see routing quality, coaching, and ROI trends.</li>
            </ol>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <h3 style={{ marginTop: 0 }}>Launch proof points</h3>
            <div className="grid">
              {landingProof.map((item) => (
                <div className="panel" key={item} style={{ padding: 14 }}>{item}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {[
            ['Rep workflow', 'Assigned leads, AI summaries, and instant follow-up.'],
            ['Manager workflow', 'Routing rationale, coaching queues, and recovery rates.'],
            ['Owner workflow', 'Store-level ROI, close-rate trends, and rep comparisons.']
          ].map(([title, body]) => (
            <div className="card" key={title} style={{ padding: 24 }}>
              <h3 style={{ marginTop: 0 }}>{title}</h3>
              <p className="muted">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: 28 }}>
            <h2 style={{ marginTop: 0 }}>V2 feature lanes included in this scaffold</h2>
            <p className="muted">This build gives you the app sections and mock APIs for the expansion path too.</p>
            <div className="grid" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
              {v2Features.map((feature) => (
                <div className="panel" style={{ padding: 14 }} key={feature}>{feature}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="footer container">
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
          <span>Nexa Launch Pro</span>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link href="/pricing">Pricing</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
