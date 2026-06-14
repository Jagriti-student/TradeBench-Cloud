import { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Zap, Users, Activity, TrendingUp, Server } from 'lucide-react';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import MetricCard from '../common/MetricCard';
import StatusBadge from '../common/StatusBadge';
import { ASSETS, generatePrice, generateOrderId } from '../../data/mockData';
import type { BotOrder, WorkerNode, StressTestState } from '../../types';

const ORDER_TYPES: BotOrder['type'][] = ['BUY', 'SELL', 'CANCEL'];

function generateBotOrder(botId: number): BotOrder {
  const type = ORDER_TYPES[Math.floor(Math.random() * ORDER_TYPES.length)];
  const asset = ASSETS[Math.floor(Math.random() * ASSETS.length)];
  return {
    id: generateOrderId(),
    botId,
    type,
    asset,
    price: generatePrice(asset),
    quantity: Math.floor(Math.random() * 10) + 1,
    timestamp: new Date().toLocaleTimeString(),
  };
}

const INITIAL_WORKERS: WorkerNode[] = Array.from({ length: 5 }, (_, i) => ({
  id: i + 1,
  name: `Worker ${i + 1}`,
  status: 'idle' as const,
  botCount: 0,
  requestsPerSec: 0,
}));

export default function LoadGenPage() {
  const [state, setState] = useState<StressTestState>({
    running: false,
    activeBots: 0,
    requestsPerSec: 0,
    ordersProcessed: 0,
    elapsed: 0,
    workers: INITIAL_WORKERS,
    recentOrders: [],
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const feedRef = useRef<HTMLDivElement>(null);

  const startTest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      running: true,
      activeBots: 5000,
      requestsPerSec: 12000,
      elapsed: 0,
      workers: prev.workers.map((w) => ({
        ...w,
        status: 'active' as const,
        botCount: 1000,
        requestsPerSec: 2400,
      })),
    }));

    intervalRef.current = setInterval(() => {
      const botId = Math.floor(Math.random() * 5000) + 1200;
      const order = generateBotOrder(botId);

      setState((prev) => ({
        ...prev,
        requestsPerSec: 12000 + Math.floor(Math.random() * 2000 - 1000),
        ordersProcessed: prev.ordersProcessed + Math.floor(Math.random() * 50) + 20,
        recentOrders: [order, ...prev.recentOrders].slice(0, 30),
      }));
    }, 150);

    timerRef.current = setInterval(() => {
      setState((prev) => ({ ...prev, elapsed: prev.elapsed + 1 }));
    }, 1000);
  }, []);

  const stopTest = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    setState((prev) => ({
      ...prev,
      running: false,
      workers: prev.workers.map((w) => ({
        ...w,
        status: 'idle' as const,
        botCount: 0,
        requestsPerSec: 0,
      })),
    }));
  }, []);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = 0;
    }
  }, [state.recentOrders]);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const formatElapsed = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const orderColor = (type: BotOrder['type']) => {
    if (type === 'BUY') return 'text-neon-green';
    if (type === 'SELL') return 'text-neon-red';
    return 'text-neon-yellow';
  };

  return (
    <div>
      <Header title="Market Stress Test" subtitle="Distributed trading bot load generator" />

      <div className="mt-6 space-y-6">
        <div className="flex items-center gap-4">
          {!state.running ? (
            <button onClick={startTest} className="btn-primary flex items-center gap-2 text-lg px-8 py-3">
              <Play size={20} />
              START STRESS TEST
            </button>
          ) : (
            <button onClick={stopTest} className="btn-danger flex items-center gap-2 text-lg px-8 py-3">
              <Square size={20} />
              STOP TEST
            </button>
          )}
          {state.running && (
            <div className="flex items-center gap-2">
              <span className="status-dot status-dot-green" style={{ animation: 'pulse-glow 1s infinite' }} />
              <span className="terminal-text text-neon-green text-sm">LIVE</span>
              <span className="terminal-text text-surface-400 text-sm ml-2">{formatElapsed(state.elapsed)}</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <MetricCard
            label="Active Bots"
            value={state.activeBots.toLocaleString()}
            icon={<Users size={16} />}
            color="text-neon-blue"
          />
          <MetricCard
            label="Requests/sec"
            value={state.requestsPerSec.toLocaleString()}
            icon={<Activity size={16} />}
            color="text-neon-green"
          />
          <MetricCard
            label="Orders Processed"
            value={state.ordersProcessed.toLocaleString()}
            icon={<TrendingUp size={16} />}
            color="text-neon-yellow"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <GlassCard className="p-6" glow={state.running ? 'green' : 'none'}>
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap size={16} className="text-neon-green" />
              Live Order Feed
            </h3>
            <div ref={feedRef} className="h-[400px] overflow-y-auto">
              {state.recentOrders.map((order, i) => (
                <div
                  key={`${order.id}-${i}`}
                  className="flex items-center gap-3 py-1.5 border-b border-surface-800/30 feed-line"
                >
                  <span className="terminal-text text-xs text-surface-500 w-20">Bot #{order.botId}</span>
                  <span className={`terminal-text text-xs font-bold ${orderColor(order.type)} w-14`}>
                    {order.type}
                  </span>
                  <span className="terminal-text text-xs text-surface-300 w-12">{order.asset}</span>
                  <span className="terminal-text text-xs text-neon-blue w-24">
                    ${order.price.toLocaleString()}
                  </span>
                  <span className="terminal-text text-xs text-surface-500">
                    Qty: {order.quantity}
                  </span>
                </div>
              ))}
              {!state.running && state.recentOrders.length === 0 && (
                <div className="flex items-center justify-center h-full text-surface-500 text-sm">
                  Start stress test to see live orders
                </div>
              )}
            </div>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Server size={16} className="text-neon-blue" />
              Distributed Workers
            </h3>
            <div className="space-y-3">
              {state.workers.map((worker) => (
                <div key={worker.id} className="flex items-center justify-between p-3 rounded-lg bg-surface-900/40 border border-surface-700/20">
                  <div className="flex items-center gap-3">
                    <StatusBadge status={worker.status} />
                    <span className="text-sm text-surface-200 terminal-text">{worker.name}</span>
                  </div>
                  <div className="flex items-center gap-6 text-xs terminal-text">
                    <span className="text-surface-400">
                      Bots: <span className="text-neon-blue">{worker.botCount}</span>
                    </span>
                    <span className="text-surface-400">
                      RPS: <span className="text-neon-green">{worker.requestsPerSec.toLocaleString()}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 rounded-lg bg-surface-900/30 border border-surface-700/20">
              <div className="flex items-center justify-between text-xs terminal-text mb-3">
                <span className="text-surface-400">Total Bot Fleet</span>
                <span className="text-neon-green">{state.activeBots.toLocaleString()}</span>
              </div>
              <div className="w-full h-2 bg-surface-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent-500 to-neon-green rounded-full transition-all duration-[2000ms] ease-out"
                  style={{ width: state.running ? '100%' : '0%' }}
                />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
