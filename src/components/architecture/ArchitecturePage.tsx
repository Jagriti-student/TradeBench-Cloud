import { User, LayoutDashboard, Shield, Container, Bot, Activity, Database, Trophy, ArrowDown, Network } from 'lucide-react';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';

interface ArchNode {
  id: string;
  label: string;
  icon: React.ReactNode;
  color: string;
  bg: string;
  desc: string;
}

const nodes: ArchNode[] = [
  { id: 'user', label: 'User', icon: <User size={20} />, color: 'text-surface-300', bg: 'bg-surface-700/30', desc: 'Submits engines and views benchmarks' },
  { id: 'dashboard', label: 'Web Dashboard', icon: <LayoutDashboard size={20} />, color: 'text-neon-blue', bg: 'bg-neon-blue/10', desc: 'React SPA with real-time updates' },
  { id: 'gateway', label: 'API Gateway', icon: <Shield size={20} />, color: 'text-neon-green', bg: 'bg-neon-green/10', desc: 'Auth, rate-limiting, routing' },
  { id: 'submission', label: 'Submission Service', icon: <Container size={20} />, color: 'text-accent-400', bg: 'bg-accent-500/10', desc: 'Code upload & sandbox orchestration' },
  { id: 'sandbox', label: 'Sandbox Container', icon: <Container size={20} />, color: 'text-neon-yellow', bg: 'bg-neon-yellow/10', desc: 'Isolated execution environment' },
  { id: 'bots', label: 'Trading Bot Fleet', icon: <Bot size={20} />, color: 'text-neon-orange', bg: 'bg-neon-orange/10', desc: 'Distributed load generation' },
  { id: 'telemetry', label: 'Telemetry Collector', icon: <Activity size={20} />, color: 'text-neon-green', bg: 'bg-neon-green/10', desc: 'Metrics aggregation pipeline' },
  { id: 'database', label: 'Analytics Database', icon: <Database size={20} />, color: 'text-neon-blue', bg: 'bg-neon-blue/10', desc: 'Time-series metrics storage' },
  { id: 'leaderboard', label: 'Leaderboard Service', icon: <Trophy size={20} />, color: 'text-neon-yellow', bg: 'bg-neon-yellow/10', desc: 'Ranking computation & real-time updates' },
];

function ArchCard({ node }: { node: ArchNode }) {
  return (
    <GlassCard className="p-4 glass-card-hover">
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg ${node.bg} flex items-center justify-center ${node.color}`}>
          {node.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-surface-200">{node.label}</h4>
          <p className="text-xs text-surface-500 mt-0.5">{node.desc}</p>
        </div>
      </div>
    </GlassCard>
  );
}

function ArrowConnector() {
  return (
    <div className="flex justify-center py-1">
      <div className="flex flex-col items-center">
        <div className="w-px h-4 bg-gradient-to-b from-surface-600 to-neon-blue/40" />
        <ArrowDown size={14} className="text-neon-blue/40 -mt-1" />
      </div>
    </div>
  );
}

export default function ArchitecturePage() {
  return (
    <div>
      <Header title="System Architecture" subtitle="Distributed trading infrastructure benchmark platform" />

      <div className="mt-6 max-w-2xl mx-auto space-y-1">
        <div className="flex items-center gap-2 mb-4">
          <Network size={18} className="text-neon-blue" />
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider">Component Flow</h3>
        </div>

        {nodes.map((node, i) => (
          <div key={node.id}>
            <ArchCard node={node} />
            {i < nodes.length - 1 && <ArrowConnector />}
          </div>
        ))}

        <div className="mt-8">
          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4">Communication Protocols</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { from: 'User', to: 'Dashboard', proto: 'HTTPS / WebSocket' },
                { from: 'Dashboard', to: 'API Gateway', proto: 'REST API' },
                { from: 'API Gateway', to: 'Submission', proto: 'gRPC' },
                { from: 'Submission', to: 'Sandbox', proto: 'Container Runtime API' },
                { from: 'Bots', to: 'Sandbox', proto: 'TCP / Fix Protocol' },
                { from: 'Telemetry', to: 'Database', proto: 'Write Batch API' },
                { from: 'Leaderboard', to: 'Dashboard', proto: 'WebSocket (push)' },
              ].map((link, i) => (
                <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-surface-900/30 border border-surface-700/20 text-xs terminal-text">
                  <span className="text-surface-300">{link.from}</span>
                  <ArrowDown size={10} className="text-neon-blue rotate-[-90deg]" />
                  <span className="text-surface-300">{link.to}</span>
                  <span className="text-neon-blue ml-auto">{link.proto}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
