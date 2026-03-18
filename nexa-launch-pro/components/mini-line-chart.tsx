'use client';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export function MiniLineChart({ data }: { data: Array<Record<string, string | number>> }) {
  return (
    <div style={{ width: '100%', height: 260 }}>
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
          <XAxis dataKey="name" stroke="#93a4be" />
          <YAxis stroke="#93a4be" />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#9d8bff" strokeWidth={3} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
