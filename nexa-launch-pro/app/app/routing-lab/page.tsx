'use client';

import { useState } from 'react';
import { AppShell } from '@/components/app-shell';

export default function RoutingLabPage() {
  const [result, setResult] = useState('');

  async function run() {
    const res = await fetch('/api/routing-score', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ leadType: 'SUV', tradeIn: true, creditSensitive: true }) });
    const data = await res.json();
    setResult(`${data.topRep} — fit score ${data.fitScore}. ${data.reason}`);
  }

  return (
    <AppShell title="Routing Lab" subtitle="Sandbox for routing logic and rep-fit scenarios.">
      <div className="card" style={{ padding: 22 }}>
        <p className="muted">Use this page to test routing logic before you wire real call and CRM data.</p>
        <button className="btn btn-primary" onClick={run}>Run sample routing scenario</button>
        {result ? <div className="panel" style={{ padding: 14, marginTop: 16 }}>{result}</div> : null}
      </div>
    </AppShell>
  );
}
