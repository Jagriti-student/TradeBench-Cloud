import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'green' | 'blue' | 'none';
  onClick?: () => void;
}

export default function GlassCard({ children, className = '', hover = false, glow = 'none', onClick }: GlassCardProps) {
  const glowClass = glow === 'green' ? 'glow-green' : glow === 'blue' ? 'glow-blue' : '';
  const hoverClass = hover ? 'glass-card-hover' : '';

  return (
    <div
      className={`glass-card animate-fade-in ${hoverClass} ${glowClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
