import { useState, useEffect } from 'react';
import { Link } from '../../hooks/useRouter';
import {
  Upload, Zap, Activity, Trophy, Brain, Server, TrendingUp, Users,
  Clock, ShieldCheck, ArrowRight, BarChart3,
} from 'lucide-react';
import { AreaChart } from '../common/Charts';
import GlassCard from '../common/GlassCard';
import MetricCard from '../common/MetricCard';
import StatusBadge from '../common/StatusBadge';
import { MOCK_LEADERBOARD } from '../../data/mockData';

function generateSparkline() {
  return Array.from({ length: 20 }, (_, i) => ({
    i,
    v: 7000 + Math.random() * 3000,
  }));
}

export default function DashboardPage() {
  const [sparkData, setSparkData] = useState(generateSparkline);

  useEffect(() => {
    const interval = setInterval(() => {
      setSparkData(generateSparkline());
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const quickLinks = [
    { to: '/submission', icon: <Upload size={18} />, label: 'Submit Engine', desc: 'Deploy trading infrastructure', color: 'text-neon-green' },
    { to: '/loadgen', icon: <Zap size={18} />, label: 'Stress Test', desc: 'Generate trading bot load', color: 'text-neon-yellow' },
    { to: '/telemetry', icon: <Activity size={18} />, label: 'Monitoring', desc: 'Real-time telemetry', color: 'text-neon-blue' },
    { to: '/leaderboard', icon: <Trophy size={18} />, label: 'Leaderboard', desc: 'Benchmark rankings', color: 'text-neon-yellow' },
    { to: '/ai-advisor', icon: <Brain size={18} />, label: 'AI Advisor', desc: 'Performance analysis', color: 'text-accent-400' },
    { to: '/admin', icon: <Server size={18} />, label: 'Admin Panel', desc: 'System monitoring', color: 'text-neon-blue' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8 animate-fade-in">
        <h1 className="text-2xl font-bold text-surface-100">TradeBench Cloud</h1>
        <p className="text-sm text-surface-400 mt-1">Distributed Trading Infrastructure Benchmark Platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <MetricCard label="Engines Deployed" value="6" icon={<Upload size={16} />} color="text-neon-green" trend="up" />
        <MetricCard label="Active Bots" value="5,000" icon={<Users size={16} />} color="text-neon-blue" trend="up" />
        <MetricCard label="Avg TPS" value="6,300" icon={<BarChart3 size={16} />} color="text-neon-yellow" />
        <MetricCard label="Avg Latency" value="31ms" icon={<Clock size={16} />} color="text-neon-green" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <GlassCard className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider flex items-center gap-2">
              <TrendingUp size={16} className="text-neon-green" />
              System Throughput
            </h3>
            <StatusBadge status="running" />
          </div>
          <AreaChart data={sparkData} areaKey="v" color="#00ff88" height={180} />
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ShieldCheck size={16} className="text-neon-green" />
            System Status
          </h3>
          <div className="space-y-3">
            {[
              { label: 'API Gateway', status: 'running' as const },
              { label: 'Sandbox Orchestrator', status: 'running' as const },
              { label: 'Bot Fleet Manager', status: 'running' as const },
              { label: 'Telemetry Pipeline', status: 'running' as const },
              { label: 'Leaderboard Service', status: 'running' as const },
            ].map((service) => (
              <div key={service.label} className="flex items-center justify-between p-2 rounded bg-surface-900/30">
                <span className="text-xs text-surface-300">{service.label}</span>
                <StatusBadge status={service.status} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {quickLinks.map((link) => (
          <Link key={link.to} to={link.to}>
            <GlassCard className="p-5 glass-card-hover">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-surface-800/50 flex items-center justify-center ${link.color}`}>
                    {link.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-surface-200">{link.label}</h4>
                    <p className="text-xs text-surface-500">{link.desc}</p>
                  </div>
                </div>
                <ArrowRight size={16} className="text-surface-500" />
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>

      <GlassCard className="p-6">
        <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
          <Trophy size={16} className="text-neon-yellow" />
          Top Performers
        </h3>
        <div className="space-y-2">
          {MOCK_LEADERBOARD.slice(0, 5).map((entry) => (
            <div key={entry.engineName} className="flex items-center gap-4 p-3 rounded-lg bg-surface-900/30">
              <span className="terminal-text text-sm font-bold w-8 text-center text-neon-yellow">#{entry.rank}</span>
              <span className="text-sm text-surface-200 flex-1">{entry.engineName}</span>
              <span className="terminal-text text-xs text-neon-blue">{entry.tps.toLocaleString()} TPS</span>
              <span className="terminal-text text-xs text-neon-green">{entry.latency}ms</span>
              <span className="terminal-text text-xs text-neon-yellow">{entry.accuracy}%</span>
              <span className="terminal-text text-lg font-bold text-accent-400">{entry.score}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
