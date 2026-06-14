import { useState, useEffect } from 'react';
import { Monitor, Container, Zap, Activity, Server, HardDrive, Cpu, MemoryStick, Wifi } from 'lucide-react';
import { LineChart } from '../common/Charts';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import MetricCard from '../common/MetricCard';
import StatusBadge from '../common/StatusBadge';
import { MOCK_CONTAINERS } from '../../data/mockData';
import type { SystemHealth, ContainerInfo } from '../../types';

function generateHealthHistory() {
  return Array.from({ length: 20 }, (_, i) => ({
    i,
    cpu: 40 + Math.random() * 40,
    memory: 50 + Math.random() * 30,
  }));
}

export default function AdminPage() {
  const [containers, setContainers] = useState<ContainerInfo[]>(MOCK_CONTAINERS);
  const [health, setHealth] = useState<SystemHealth>({ cpu: 58, memory: 64, network: 42, disk: 35 });
  const [healthHistory, setHealthHistory] = useState(generateHealthHistory);

  useEffect(() => {
    const interval = setInterval(() => {
      setHealth({
        cpu: 40 + Math.random() * 40,
        memory: 50 + Math.random() * 30,
        network: 20 + Math.random() * 60,
        disk: 30 + Math.random() * 10,
      });

      setHealthHistory((prev) => [
        ...prev.slice(1),
        { i: prev.length, cpu: 40 + Math.random() * 40, memory: 50 + Math.random() * 30 },
      ]);

      setContainers((prev) =>
        prev.map((c) => {
          if (c.status === 'running') {
            return {
              ...c,
              cpu: Math.min(100, Math.max(20, c.cpu + Math.floor(Math.random() * 20 - 10))),
              memory: Math.min(512, Math.max(128, c.memory + Math.floor(Math.random() * 40 - 20))),
            };
          }
          return c;
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const activeContainers = containers.filter((c) => c.status === 'running').length;
  const totalRequests = 1_247_893;

  const gaugeColor = (val: number) => {
    if (val < 60) return '#00ff88';
    if (val < 80) return '#ffd700';
    return '#ff3366';
  };

  return (
    <div>
      <Header title="Admin Monitoring" subtitle="System infrastructure dashboard" />

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="Active Containers" value={activeContainers} icon={<Container size={16} />} color="text-neon-green" />
          <MetricCard label="Running Benchmarks" value="3" icon={<Zap size={16} />} color="text-neon-blue" />
          <MetricCard label="Total Requests" value={totalRequests.toLocaleString()} icon={<Activity size={16} />} color="text-neon-yellow" />
          <MetricCard label="System Health" value={health.cpu < 80 ? 'Healthy' : 'Warning'} icon={<Monitor size={16} />} color={health.cpu < 80 ? 'text-neon-green' : 'text-neon-yellow'} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Server size={16} className="text-neon-blue" />
              System Resources
            </h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'CPU', value: health.cpu, icon: <Cpu size={16} /> },
                { label: 'Memory', value: health.memory, icon: <MemoryStick size={16} /> },
                { label: 'Network', value: health.network, icon: <Wifi size={16} /> },
                { label: 'Disk', value: health.disk, icon: <HardDrive size={16} /> },
              ].map((res) => (
                <div key={res.label} className="p-3 rounded-lg bg-surface-900/30 border border-surface-700/20">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs text-surface-400 flex items-center gap-1">{res.icon} {res.label}</span>
                    <span className="terminal-text text-xs" style={{ color: gaugeColor(res.value) }}>{res.value.toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-800 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${res.value}%`, backgroundColor: gaugeColor(res.value) }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <h4 className="text-xs text-surface-400 uppercase tracking-wider mb-3">Resource History</h4>
            <LineChart
              data={healthHistory}
              lines={[
                { key: 'cpu', color: '#00ff88' },
                { key: 'memory', color: '#00d4ff' },
              ]}
              height={150}
            />
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Container size={16} className="text-accent-400" />
              Container Status
            </h3>
            <div className="space-y-3">
              {containers.map((container) => (
                <div key={container.id} className="p-3 rounded-lg bg-surface-900/30 border border-surface-700/20">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <StatusBadge status={container.status} />
                      <span className="text-sm text-surface-200 font-medium">{container.engineName}</span>
                    </div>
                    <span className="text-xs terminal-text text-surface-500">{container.id}</span>
                  </div>
                  <div className="flex items-center gap-4 text-xs terminal-text">
                    <span className="text-surface-400">
                      CPU: <span style={{ color: gaugeColor(container.cpu) }}>{container.cpu}%</span>
                    </span>
                    <span className="text-surface-400">
                      Mem: <span className="text-neon-blue">{container.memory}MB</span>
                    </span>
                    <span className="text-surface-400">
                      Uptime: <span className="text-surface-300">{container.uptime}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Activity size={16} className="text-neon-green" />
            Worker Status
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Worker Node 1', region: 'US-East', tasks: 1240, status: 'active' },
              { name: 'Worker Node 2', region: 'EU-West', tasks: 980, status: 'active' },
              { name: 'Worker Node 3', region: 'AP-South', tasks: 1120, status: 'active' },
              { name: 'Worker Node 4', region: 'US-West', tasks: 0, status: 'idle' },
              { name: 'Worker Node 5', region: 'EU-Central', tasks: 760, status: 'active' },
              { name: 'Worker Node 6', region: 'AP-NE', tasks: 0, status: 'error' },
            ].map((worker) => (
              <div key={worker.name} className="p-4 rounded-lg bg-surface-900/30 border border-surface-700/20">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-surface-200">{worker.name}</span>
                  <StatusBadge status={worker.status as 'active' | 'idle' | 'error'} />
                </div>
                <div className="text-xs terminal-text text-surface-400">
                  Region: {worker.region} | Tasks: {worker.tasks.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
