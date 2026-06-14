import { Link, useRouterPath } from '../../hooks/useRouter';
import {
  Upload,
  Zap,
  Activity,
  Trophy,
  Brain,
  Network,
  Monitor,
  LayoutDashboard,
} from 'lucide-react';

const navItems = [
  { path: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { path: '/submission', icon: Upload, label: 'Submission' },
  { path: '/loadgen', icon: Zap, label: 'Stress Test' },
  { path: '/telemetry', icon: Activity, label: 'Monitoring' },
  { path: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { path: '/ai-advisor', icon: Brain, label: 'AI Advisor' },
  { path: '/architecture', icon: Network, label: 'Architecture' },
  { path: '/admin', icon: Monitor, label: 'Admin' },
];

export default function Sidebar() {
  const currentPath = useRouterPath();

  return (
    <aside className="w-[240px] h-full bg-surface-950 border-r border-surface-800/50 flex flex-col">
      <div className="p-5 border-b border-surface-800/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 flex items-center justify-center">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-surface-100 leading-tight">TradeBench</h1>
            <p className="text-[10px] text-accent-500 terminal-text tracking-wider">CLOUD</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.end ? currentPath === item.path : currentPath.startsWith(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              end={item.end}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-surface-800/50">
        <div className="glass-card p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="status-dot status-dot-green" />
            <span className="text-xs text-accent-400 terminal-text">SYSTEM ONLINE</span>
          </div>
          <div className="text-[10px] text-surface-500 terminal-text">
            v2.4.1 | Uptime: 99.97%
          </div>
        </div>
      </div>
    </aside>
  );
}
