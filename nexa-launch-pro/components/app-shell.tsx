import Link from 'next/link';

const links = [
  ['Overview', '/app/manager'],
  ['Rep', '/app/rep'],
  ['Manager', '/app/manager'],
  ['Owner', '/app/owner'],
  ['Calls', '/app/calls'],
  ['Leads', '/app/leads'],
  ['Analytics', '/app/analytics'],
  ['Scorecards', '/app/scorecards'],
  ['Coaching', '/app/coaching'],
  ['Reports', '/app/reports'],
  ['Routing Lab', '/app/routing-lab'],
  ['Integrations', '/app/integrations'],
  ['Billing', '/app/billing'],
  ['Settings', '/app/settings']
];

export function AppShell({ title, subtitle, actions, children }: { title: string; subtitle: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link href="/" className="brand">NEXA</Link>
        <div className="small" style={{ marginTop: 8 }}>Launch Pro build</div>
        <nav>
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
      </aside>
      <main className="main">
        <div className="page-header">
          <div>
            <div className="eyebrow">Dealership AI OS</div>
            <h1 style={{ margin: '8px 0 4px' }}>{title}</h1>
            <div className="muted">{subtitle}</div>
          </div>
          <div>{actions}</div>
        </div>
        {children}
      </main>
    </div>
  );
}
