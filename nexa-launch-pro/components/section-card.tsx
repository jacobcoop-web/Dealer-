export function SectionCard({ title, subtitle, children }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <div className="card" style={{ padding: 22 }}>
      <div style={{ marginBottom: 16 }}>
        <h3 style={{ margin: 0 }}>{title}</h3>
        {subtitle ? <div className="muted" style={{ marginTop: 6 }}>{subtitle}</div> : null}
      </div>
      {children}
    </div>
  );
}
