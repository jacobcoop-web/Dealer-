'use client';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

export function MiniBarChart({ data, dataKey = 'value' }: { data: Array<Record<string, string | number>>; dataKey?: string }) {
  return (
    <div style={{ width: '100%', height: 240 }}>
      <ResponsiveContainer>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#93a4be" />
          <Tooltip />
          <Bar dataKey={dataKey} fill="#63d3ff" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
