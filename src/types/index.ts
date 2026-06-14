export interface TradingEngine {
  id: string;
  name: string;
  developer: string;
  language: 'C++' | 'Rust' | 'Go' | 'Python';
  containerId: string;
  cpuCores: number;
  memoryMB: number;
  status: 'pending' | 'deploying' | 'running' | 'stopped' | 'error';
  securityStatus: 'scanning' | 'secure' | 'vulnerable';
  submittedAt: string;
  deploySteps: DeployStep[];
}

export interface DeployStep {
  label: string;
  status: 'pending' | 'running' | 'complete' | 'error';
}

export interface BotOrder {
  id: string;
  botId: number;
  type: 'BUY' | 'SELL' | 'CANCEL';
  asset: string;
  price: number;
  quantity: number;
  timestamp: string;
}

export interface WorkerNode {
  id: number;
  name: string;
  status: 'active' | 'idle' | 'error';
  botCount: number;
  requestsPerSec: number;
}

export interface StressTestConfig {
  totalBots: number;
  durationSec: number;
  orderTypes: string[];
  targetRps: number;
}

export interface StressTestState {
  running: boolean;
  activeBots: number;
  requestsPerSec: number;
  ordersProcessed: number;
  elapsed: number;
  workers: WorkerNode[];
  recentOrders: BotOrder[];
}

export interface LatencyMetrics {
  p50: number;
  p90: number;
  p99: number;
  avg: number;
}

export interface TelemetryData {
  latency: LatencyMetrics;
  tps: number;
  successfulMatches: number;
  failedOrders: number;
  invalidTrades: number;
  accuracy: number;
  latencyHistory: { time: string; p50: number; p90: number; p99: number }[];
  tpsHistory: { time: string; tps: number }[];
  txHistory: { time: string; success: number; failed: number }[];
}

export interface LeaderboardEntry {
  rank: number;
  engineName: string;
  developer: string;
  language: string;
  tps: number;
  latency: number;
  accuracy: number;
  score: number;
  trend: 'up' | 'down' | 'stable';
  change: number;
}

export interface AIInsight {
  id: string;
  type: 'optimization' | 'warning' | 'info' | 'success';
  title: string;
  description: string;
  confidence: number;
}

export interface ContainerInfo {
  id: string;
  engineName: string;
  status: 'running' | 'stopped' | 'error';
  cpu: number;
  memory: number;
  uptime: string;
}

export interface SystemHealth {
  cpu: number;
  memory: number;
  network: number;
  disk: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'warning' | 'error' | 'info';
  message: string;
  timestamp: string;
}
