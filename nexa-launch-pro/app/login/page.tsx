'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MarketingNav } from '@/components/marketing-nav';

export default function LoginPage() {
  const [role, setRole] = useState('manager');
  return (
    <>
      <MarketingNav />
      <section className="section">
        <div className="container" style={{ maxWidth: 580 }}>
          <div className="card" style={{ padding: 28 }}>
            <h1 style={{ marginTop: 0 }}>Login</h1>
            <p className="muted">This is still a scaffold entry point. Replace with Supabase Auth or Clerk.</p>
            <div className="field">
              <label>Email</label>
              <input defaultValue="demo@nexa.ai" />
            </div>
            <div className="field" style={{ marginTop: 14 }}>
              <label>Password</label>
              <input type="password" defaultValue="demo-password" />
            </div>
            <div className="field" style={{ marginTop: 14 }}>
              <label>Preview role</label>
              <select value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="rep">Rep</option>
                <option value="manager">Manager</option>
                <option value="owner">Owner</option>
              </select>
            </div>
            <Link href={`/app/${role}`} className="btn btn-primary" style={{ marginTop: 18 }}>Enter dashboard</Link>
          </div>
        </div>
      </section>
    </>
  );
}
