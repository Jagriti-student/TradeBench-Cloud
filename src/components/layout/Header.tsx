import { Bell, Search } from 'lucide-react';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';

interface HeaderProps {
  title: string;
  subtitle?: string;
}

export default function Header({ title, subtitle }: HeaderProps) {
  const unreadCount = MOCK_NOTIFICATIONS.length;

  return (
    <header className="h-14 bg-surface-950/80 backdrop-blur-md border-b border-surface-800/50 flex items-center justify-between px-6 sticky top-0 z-30">
      <div>
        <h2 className="text-lg font-semibold text-surface-100">{title}</h2>
        {subtitle && <p className="text-xs text-surface-400">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500" />
          <input
            type="text"
            placeholder="Search engines..."
            className="input-dark pl-9 py-2 text-sm w-48"
          />
        </div>
        <button className="relative p-2 text-surface-400 hover:text-surface-200 transition-colors">
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-neon-red rounded-full text-[9px] flex items-center justify-center text-white font-bold">
              {unreadCount}
            </span>
          )}
        </button>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center text-xs font-bold text-white">
          TC
        </div>
      </div>
    </header>
  );
}
