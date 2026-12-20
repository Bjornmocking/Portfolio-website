import React from 'react';
import { ShareChart } from '../content/index';
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

interface ShareBarChartProps {
  chart: ShareChart;
}

// Simple grouped bar chart: share per model before and after.
export const ShareBarChart: React.FC<ShareBarChartProps> = ({ chart }) => {
  const data = chart.rows;

  return (
    <figure className="mt-6 rounded-lg border border-border bg-surface p-4">
      <figcaption className="mb-2 text-small font-semibold text-text">{chart.title}</figcaption>
      <div className="h-64 w-full" role="img" aria-label={`${chart.title}. ${chart.rows
        .map((r) => `${r.label}: ${r.before}% voor, ${r.after}% na`)
        .join('. ')}.`}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: -12 }}>
            <CartesianGrid stroke="var(--color-border)" vertical={false} />
            <XAxis dataKey="label" tick={{ fill: 'var(--color-muted)', fontSize: 13, fontWeight: 600 }} />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v: number) => `${v}%`}
              tick={{ fill: 'var(--color-muted)', fontSize: 12 }}
            />
            <Tooltip
              formatter={(value: number) => `${value}%`}
              cursor={{ fill: 'var(--color-surface-raised)' }}
              contentStyle={{
                background: 'var(--color-surface-raised)',
                border: '1px solid var(--color-border)',
                borderRadius: 8,
                color: 'var(--color-text)',
              }}
              labelStyle={{ color: 'var(--color-text)' }}
              itemStyle={{ color: 'var(--color-muted)' }}
            />
            <Legend wrapperStyle={{ fontSize: 13, color: 'var(--color-muted)' }} />
            <Bar dataKey="before" name={chart.beforeLabel} fill="var(--color-subtle)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            <Bar dataKey="after" name={chart.afterLabel} fill="var(--color-accent)" radius={[4, 4, 0, 0]} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-small text-muted">{chart.caption}</p>
    </figure>
  );
};
