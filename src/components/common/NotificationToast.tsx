import { X, CheckCircle, AlertTriangle, AlertCircle, Info } from 'lucide-react';
import type { Notification } from '../../types';

interface NotificationToastProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

const iconMap = {
  success: <CheckCircle size={16} className="text-neon-green" />,
  warning: <AlertTriangle size={16} className="text-neon-yellow" />,
  error: <AlertCircle size={16} className="text-neon-red" />,
  info: <Info size={16} className="text-neon-blue" />,
};

const borderColor: Record<string, string> = {
  success: 'border-neon-green/30',
  warning: 'border-neon-yellow/30',
  error: 'border-neon-red/30',
  info: 'border-neon-blue/30',
};

export default function NotificationToast({ notifications, onDismiss }: NotificationToastProps) {
  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
      {notifications.slice(0, 4).map((n) => (
        <div
          key={n.id}
          className={`glass-card border ${borderColor[n.type]} p-3 flex items-start gap-3 animate-slide-up`}
        >
          {iconMap[n.type]}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-surface-200">{n.message}</p>
            <p className="text-xs text-surface-500 mt-1">{n.timestamp}</p>
          </div>
          <button onClick={() => onDismiss(n.id)} className="text-surface-500 hover:text-surface-300 shrink-0">
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
