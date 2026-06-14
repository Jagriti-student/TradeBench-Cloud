import type {
  LeaderboardEntry,
  ContainerInfo,
  AIInsight,
  Notification,
} from '../types';

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, engineName: 'Alpha Matching Engine', developer: 'Dr. Sarah Chen', language: 'C++', tps: 9500, latency: 10, accuracy: 99.2, score: 98, trend: 'up', change: 2 },
  { rank: 2, engineName: 'Quantum Trader', developer: 'Marcus Webb', language: 'Rust', tps: 7000, latency: 18, accuracy: 96.5, score: 91, trend: 'up', change: 1 },
  { rank: 3, engineName: 'Nexus Order Router', developer: 'Aiko Tanaka', language: 'Go', tps: 6800, latency: 22, accuracy: 95.8, score: 87, trend: 'stable', change: 0 },
  { rank: 4, engineName: 'VelocityX', developer: 'James Rodriguez', language: 'C++', tps: 6200, latency: 28, accuracy: 94.1, score: 82, trend: 'down', change: -1 },
  { rank: 5, engineName: 'Iron Match', developer: 'Elena Petrov', language: 'Rust', tps: 5800, latency: 32, accuracy: 93.7, score: 79, trend: 'up', change: 3 },
  { rank: 6, engineName: 'SwiftExec', developer: 'Raj Patel', language: 'Go', tps: 5400, latency: 35, accuracy: 92.3, score: 75, trend: 'stable', change: 0 },
  { rank: 7, engineName: 'TurboTrade', developer: 'Liam O\'Brien', language: 'Python', tps: 4200, latency: 45, accuracy: 91.0, score: 68, trend: 'down', change: -2 },
  { rank: 8, engineName: 'PyMatcher', developer: 'Yuki Sato', language: 'Python', tps: 3800, latency: 52, accuracy: 89.5, score: 63, trend: 'stable', change: 0 },
];

export const MOCK_CONTAINERS: ContainerInfo[] = [
  { id: 'trade-engine-1024', engineName: 'Alpha Matching Engine', status: 'running', cpu: 67, memory: 412, uptime: '2h 34m' },
  { id: 'trade-engine-1025', engineName: 'Quantum Trader', status: 'running', cpu: 54, memory: 387, uptime: '1h 12m' },
  { id: 'trade-engine-1026', engineName: 'Nexus Order Router', status: 'running', cpu: 48, memory: 298, uptime: '45m' },
  { id: 'trade-engine-1027', engineName: 'VelocityX', status: 'stopped', cpu: 0, memory: 0, uptime: '0m' },
  { id: 'trade-engine-1028', engineName: 'Iron Match', status: 'running', cpu: 72, memory: 456, uptime: '3h 01m' },
  { id: 'trade-engine-1029', engineName: 'SwiftExec', status: 'error', cpu: 12, memory: 128, uptime: '0m' },
];

export const MOCK_AI_INSIGHTS: AIInsight[] = [
  { id: '1', type: 'warning', title: 'Latency Spike Detected', description: 'Your engine shows latency increasing under cancellation load. p99 latency jumps from 42ms to 78ms during high cancel rates. Consider implementing a lock-free cancellation queue.', confidence: 94 },
  { id: '2', type: 'optimization', title: 'Order Matching Optimization', description: 'Consider optimizing your order matching algorithm. Current binary search approach could be replaced with a B+ tree index for O(log n) lookups with better cache locality.', confidence: 87 },
  { id: '3', type: 'success', title: 'Memory Stability', description: 'Memory usage is stable during peak traffic. Your arena allocator pattern prevents heap fragmentation effectively. No memory leaks detected over 10M transactions.', confidence: 96 },
  { id: '4', type: 'info', title: 'Throughput Ceiling', description: 'Your engine approaches the theoretical throughput ceiling for single-threaded matching. Consider sharding the order book by symbol prefix to enable parallel matching.', confidence: 78 },
  { id: '5', type: 'warning', title: 'GC Pressure in Go Engine', description: 'Go runtime garbage collection creates periodic latency spikes. Consider tuning GOGC or switching to a manual memory pool for the hot path.', confidence: 82 },
  { id: '6', type: 'optimization', title: 'Network Batching', description: 'Implementing request batching could improve throughput by 15-20%. Group incoming orders into micro-batches before matching.', confidence: 91 },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'success', message: 'Alpha Matching Engine deployed successfully', timestamp: '2m ago' },
  { id: '2', type: 'info', message: 'Stress test #47 completed: 9500 TPS achieved', timestamp: '5m ago' },
  { id: '3', type: 'warning', message: 'SwiftExec container error - auto-restart triggered', timestamp: '12m ago' },
  { id: '4', type: 'success', message: 'Iron Match climbed to rank #5', timestamp: '18m ago' },
  { id: '5', type: 'error', message: 'VelocityX benchmark failed - timeout exceeded', timestamp: '25m ago' },
];

export const ASSETS = ['BTC', 'ETH', 'SOL', 'AVAX', 'DOT', 'LINK', 'MATIC', 'ARB'];

export const INITIAL_DEPLOY_STEPS = [
  { label: 'Source Uploaded', status: 'pending' as const },
  { label: 'Container Created', status: 'pending' as const },
  { label: 'Resource Allocation', status: 'pending' as const },
  { label: 'Engine Running', status: 'pending' as const },
];

export function generateOrderId(): string {
  return `ORD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
}

export function generateContainerId(): string {
  return `trade-engine-${Math.floor(Math.random() * 9000) + 1000}`;
}

export function generatePrice(asset: string): number {
  const basePrices: Record<string, number> = {
    BTC: 65000, ETH: 3400, SOL: 145, AVAX: 35, DOT: 7, LINK: 14, MATIC: 0.7, ARB: 1.1,
  };
  const base = basePrices[asset] || 100;
  return Math.round(base * (0.995 + Math.random() * 0.01) * 100) / 100;
}
