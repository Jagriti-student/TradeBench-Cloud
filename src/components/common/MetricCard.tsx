import type { ReactNode } from 'react';
import GlassCard from './GlassCard';

interface MetricCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon?: ReactNode;
  trend?: 'up' | 'down' | 'stable';
  color?: string;
}

export default function MetricCard({ label, value, unit, icon, trend, color = 'text-neon-green' }: MetricCardProps) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between mb-3">
        <span className="text-xs text-surface-400 uppercase tracking-wider font-medium">{label}</span>
        {icon && <span className="text-surface-400">{icon}</span>}
      </div>
      <div className="flex items-baseline gap-2">
        <span className={`metric-value ${color}`}>{value}</span>
        {unit && <span className="text-surface-400 text-sm">{unit}</span>}
      </div>
      {trend && (
        <div className="mt-2 flex items-center gap-1 text-xs">
          {trend === 'up' && <span className="text-neon-green">+ trending up</span>}
          {trend === 'down' && <span className="text-neon-red">- trending down</span>}
          {trend === 'stable' && <span className="text-surface-400">stable</span>}
        </div>
      )}
    </GlassCard>
  );
}
