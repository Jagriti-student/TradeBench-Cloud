import { useState, useEffect, useRef } from 'react';
import { Activity, Clock, Gauge, ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';
import { LineChart, AreaChart, BarChart } from '../common/Charts';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import MetricCard from '../common/MetricCard';
import type { TelemetryData } from '../../types';

function generateTimeLabel(offset: number): string {
  const d = new Date();
  d.setSeconds(d.getSeconds() - offset);
  return d.toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });
}

function createInitialData(): TelemetryData {
  const latencyHistory = Array.from({ length: 20 }, (_, i) => ({
    time: generateTimeLabel((20 - i) * 3),
    p50: 10 + Math.random() * 8,
    p90: 20 + Math.random() * 12,
    p99: 35 + Math.random() * 15,
  }));

  const tpsHistory = Array.from({ length: 20 }, (_, i) => ({
    time: generateTimeLabel((20 - i) * 3),
    tps: 7000 + Math.random() * 3000,
  }));

  const txHistory = Array.from({ length: 20 }, (_, i) => ({
    time: generateTimeLabel((20 - i) * 3),
    success: 800 + Math.floor(Math.random() * 200),
    failed: Math.floor(Math.random() * 30),
  }));

  return {
    latency: { p50: 12, p90: 25, p99: 42, avg: 18 },
    tps: 8500,
    successfulMatches: 245000,
    failedOrders: 3200,
    invalidTrades: 150,
    accuracy: 98.7,
    latencyHistory,
    tpsHistory,
    txHistory,
  };
}

export default function TelemetryPage() {
  const [data, setData] = useState<TelemetryData>(createInitialData);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setData((prev) => {
        const newP50 = 10 + Math.random() * 8;
        const newP90 = 20 + Math.random() * 12;
        const newP99 = 35 + Math.random() * 15;
        const newTps = 7000 + Math.random() * 3000;
        const success = 800 + Math.floor(Math.random() * 200);
        const failed = Math.floor(Math.random() * 30);

        return {
          latency: { p50: newP50, p90: newP90, p99: newP99, avg: (newP50 + newP90 + newP99) / 3 },
          tps: newTps,
          successfulMatches: prev.successfulMatches + success,
          failedOrders: prev.failedOrders + Math.floor(Math.random() * 5),
          invalidTrades: prev.invalidTrades + Math.floor(Math.random() * 2),
          accuracy: 97 + Math.random() * 2.5,
          latencyHistory: [...prev.latencyHistory.slice(1), { time: generateTimeLabel(0), p50: newP50, p90: newP90, p99: newP99 }],
          tpsHistory: [...prev.tpsHistory.slice(1), { time: generateTimeLabel(0), tps: newTps }],
          txHistory: [...prev.txHistory.slice(1), { time: generateTimeLabel(0), success, failed }],
        };
      });
    }, 2000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div>
      <Header title="Performance Monitoring" subtitle="Real-time telemetry and validation engine" />

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <MetricCard label="p50 Latency" value={data.latency.p50.toFixed(1)} unit="ms" icon={<Clock size={16} />} color="text-neon-green" />
          <MetricCard label="p90 Latency" value={data.latency.p90.toFixed(1)} unit="ms" icon={<Clock size={16} />} color="text-neon-yellow" />
          <MetricCard label="p99 Latency" value={data.latency.p99.toFixed(1)} unit="ms" icon={<Clock size={16} />} color="text-neon-red" />
          <MetricCard label="Throughput (TPS)" value={Math.round(data.tps).toLocaleString()} icon={<Gauge size={16} />} color="text-neon-blue" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheck size={16} className="text-neon-green" />
              <span className="text-xs text-surface-400 uppercase tracking-wider">Successful Matches</span>
            </div>
            <p className="metric-value text-neon-green">{data.successfulMatches.toLocaleString()}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldAlert size={16} className="text-neon-yellow" />
              <span className="text-xs text-surface-400 uppercase tracking-wider">Failed Orders</span>
            </div>
            <p className="metric-value text-neon-yellow">{data.failedOrders.toLocaleString()}</p>
          </GlassCard>
          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-2">
              <ShieldX size={16} className="text-neon-red" />
              <span className="text-xs text-surface-400 uppercase tracking-wider">Invalid Trades</span>
            </div>
            <p className="metric-value text-neon-red">{data.invalidTrades.toLocaleString()}</p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Activity size={16} className="text-neon-green" />
              Latency Over Time
            </h3>
            <LineChart
              data={data.latencyHistory}
              lines={[
                { key: 'p50', color: '#00ff88' },
                { key: 'p90', color: '#ffd700' },
                { key: 'p99', color: '#ff3366' },
              ]}
              height={220}
            />
            <div className="flex items-center gap-4 mt-2 text-xs terminal-text">
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-neon-green inline-block" /> p50</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-neon-yellow inline-block" /> p90</span>
              <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-neon-red inline-block" /> p99</span>
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Gauge size={16} className="text-neon-blue" />
              TPS Over Time
            </h3>
            <AreaChart
              data={data.tpsHistory}
              areaKey="tps"
              color="#00d4ff"
              height={220}
            />
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ShieldCheck size={16} className="text-neon-green" />
            Successful vs Failed Transactions
          </h3>
          <BarChart
            data={data.txHistory}
            bars={[
              { key: 'success', color: '#00ff88' },
              { key: 'failed', color: '#ff3366' },
            ]}
            height={200}
          />
          <div className="flex items-center gap-4 mt-2 text-xs terminal-text">
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-neon-green inline-block rounded-sm" /> Success</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 bg-neon-red inline-block rounded-sm" /> Failed</span>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4">Performance Report</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-xs text-surface-500 mb-1">p50</p>
              <p className="terminal-text text-lg text-neon-green">{data.latency.p50.toFixed(1)} ms</p>
            </div>
            <div>
              <p className="text-xs text-surface-500 mb-1">p90</p>
              <p className="terminal-text text-lg text-neon-yellow">{data.latency.p90.toFixed(1)} ms</p>
            </div>
            <div>
              <p className="text-xs text-surface-500 mb-1">p99</p>
              <p className="terminal-text text-lg text-neon-red">{data.latency.p99.toFixed(1)} ms</p>
            </div>
            <div>
              <p className="text-xs text-surface-500 mb-1">TPS</p>
              <p className="terminal-text text-lg text-neon-blue">{Math.round(data.tps).toLocaleString()}</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-surface-700/30">
            <div className="flex items-center gap-2">
              <span className="text-xs text-surface-400">Accuracy:</span>
              <span className="terminal-text text-lg text-neon-green">{data.accuracy.toFixed(1)}%</span>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
