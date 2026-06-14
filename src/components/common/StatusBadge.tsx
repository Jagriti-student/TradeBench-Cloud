interface StatusBadgeProps {
  status: 'running' | 'stopped' | 'error' | 'pending' | 'deploying' | 'scanning' | 'secure' | 'vulnerable' | 'active' | 'idle';
  label?: string;
}

const statusConfig: Record<string, { color: string; dot: string }> = {
  running: { color: 'text-neon-green', dot: 'status-dot-green' },
  active: { color: 'text-neon-green', dot: 'status-dot-green' },
  secure: { color: 'text-neon-green', dot: 'status-dot-green' },
  stopped: { color: 'text-surface-400', dot: 'status-dot-yellow' },
  idle: { color: 'text-surface-400', dot: 'status-dot-yellow' },
  deploying: { color: 'text-neon-blue', dot: 'status-dot-blue' },
  pending: { color: 'text-neon-blue', dot: 'status-dot-blue' },
  scanning: { color: 'text-neon-blue', dot: 'status-dot-blue' },
  error: { color: 'text-neon-red', dot: 'status-dot-red' },
  vulnerable: { color: 'text-neon-red', dot: 'status-dot-red' },
};

export default function StatusBadge({ status, label }: StatusBadgeProps) {
  const config = statusConfig[status] || statusConfig.pending;
  const displayLabel = label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <span className="inline-flex items-center gap-2">
      <span className={`status-dot ${config.dot}`} />
      <span className={`text-xs font-medium ${config.color} terminal-text`}>{displayLabel}</span>
    </span>
  );
}
