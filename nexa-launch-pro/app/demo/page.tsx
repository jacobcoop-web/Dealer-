'use client';

import { useState } from 'react';
import { MarketingNav } from '@/components/marketing-nav';
import { demoRequestSchema } from '@/lib/validation';

const initial = {
  fullName: '',
  email: '',
  dealershipName: '',
  rooftopCount: '1',
  crm: 'DealerSocket',
  phoneSystem: 'Unknown',
  monthlyLeadVolume: '100-250',
  notes: ''
};

export default function DemoPage() {
  const [form, setForm] = useState(initial);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function update<K extends keyof typeof initial>(key: K, value: (typeof initial)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const result = demoRequestSchema.safeParse(form);
    if (!result.success) {
      setMessage('Please fill every required field with a valid email.');
      return;
    }
    setLoading(true);
    const res = await fetch('/api/demo-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    setMessage(data.message || 'Request captured.');
    setLoading(false);
  }

  return (
    <>
      <MarketingNav />
      <section className="section">
        <div className="container">
          <div className="card" style={{ padding: 28, maxWidth: 860, margin: '32px auto' }}>
            <h1 style={{ marginTop: 0 }}>Book a live walkthrough</h1>
            <p className="muted">This version posts to an API route. Swap the in-memory store for Supabase or Postgres next.</p>
            {message ? <div className="panel" style={{ padding: 18, marginBottom: 16 }}>{message}</div> : null}
            <form onSubmit={submit} style={{ marginTop: 20, display: 'grid', gap: 16 }}>
              <div className="form-row">
                <div className="field"><label>Full name</label><input value={form.fullName} onChange={(e) => update('fullName', e.target.value)} /></div>
                <div className="field"><label>Work email</label><input value={form.email} onChange={(e) => update('email', e.target.value)} /></div>
              </div>
              <div className="form-row">
                <div className="field"><label>Dealership name</label><input value={form.dealershipName} onChange={(e) => update('dealershipName', e.target.value)} /></div>
                <div className="field"><label>Rooftop count</label><select value={form.rooftopCount} onChange={(e) => update('rooftopCount', e.target.value)}><option>1</option><option>2-5</option><option>6-15</option><option>15+</option></select></div>
              </div>
              <div className="form-row">
                <div className="field"><label>CRM</label><input value={form.crm} onChange={(e) => update('crm', e.target.value)} /></div>
                <div className="field"><label>Phone system</label><input value={form.phoneSystem} onChange={(e) => update('phoneSystem', e.target.value)} /></div>
              </div>
              <div className="form-row">
                <div className="field"><label>Monthly inbound leads</label><input value={form.monthlyLeadVolume} onChange={(e) => update('monthlyLeadVolume', e.target.value)} /></div>
                <div className="field"><label>Notes</label><textarea value={form.notes} onChange={(e) => update('notes', e.target.value)} /></div>
              </div>
              <button className="btn btn-primary" type="submit">{loading ? 'Submitting...' : 'Submit request'}</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
