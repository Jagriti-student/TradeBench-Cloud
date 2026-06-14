import { useState, useEffect } from 'react';
import { Trophy, TrendingUp, TrendingDown, Minus, Medal } from 'lucide-react';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import { MOCK_LEADERBOARD } from '../../data/mockData';
import type { LeaderboardEntry } from '../../types';

const rankColors: Record<number, string> = {
  1: 'text-neon-yellow',
  2: 'text-surface-300',
  3: 'text-neon-orange',
};

const rankBg: Record<number, string> = {
  1: 'bg-neon-yellow/10 border-neon-yellow/30',
  2: 'bg-surface-300/10 border-surface-300/30',
  3: 'bg-neon-orange/10 border-neon-orange/30',
};

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>(MOCK_LEADERBOARD);
  const [prevRanks, setPrevRanks] = useState<Record<string, number>>({});

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevRanks(() => {
        const map: Record<string, number> = {};
        entries.forEach((e) => { map[e.engineName] = e.rank; });
        return map;
      });

      setEntries((prev) =>
        prev
          .map((e) => ({
            ...e,
            tps: Math.max(1000, e.tps + Math.floor(Math.random() * 600 - 300)),
            latency: Math.max(5, e.latency + Math.floor(Math.random() * 6 - 3)),
            accuracy: Math.min(100, Math.max(80, +(e.accuracy + (Math.random() * 0.4 - 0.2)).toFixed(1))),
          }))
          .map((e) => {
            const score = Math.round(
              (e.tps / 100) * 0.4 +
              (100 - e.latency) * 0.35 +
              e.accuracy * 0.25
            );
            return { ...e, score };
          })
          .sort((a, b) => b.score - a.score)
          .map((e, i) => {
            const prevRank = prevRanks[e.engineName] || e.rank;
            const change = prevRank - (i + 1);
            return {
              ...e,
              rank: i + 1,
              trend: change > 0 ? 'up' : change < 0 ? 'down' : 'stable',
              change,
            } as LeaderboardEntry;
          })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [entries]);

  return (
    <div>
      <Header title="Benchmark Leaderboard" subtitle="Real-time ranking of trading infrastructure performance" />

      <div className="mt-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {entries.slice(0, 3).map((entry) => (
            <div key={entry.engineName} className="transition-all duration-300">
              <GlassCard className={`p-5 ${rankBg[entry.rank] || ''}`} glow={entry.rank === 1 ? 'green' : 'none'}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Medal size={20} className={rankColors[entry.rank] || 'text-surface-400'} />
                    <span className={`text-2xl font-bold terminal-text ${rankColors[entry.rank] || 'text-surface-400'}`}>
                      #{entry.rank}
                    </span>
                  </div>
                  {entry.trend === 'up' && <TrendingUp size={16} className="text-neon-green" />}
                  {entry.trend === 'down' && <TrendingDown size={16} className="text-neon-red" />}
                  {entry.trend === 'stable' && <Minus size={16} className="text-surface-500" />}
                </div>
                <h4 className="text-sm font-semibold text-surface-100 mb-1">{entry.engineName}</h4>
                <p className="text-xs text-surface-400 mb-3">{entry.developer} | {entry.language}</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-[10px] text-surface-500">TPS</p>
                    <p className="terminal-text text-xs text-neon-blue">{entry.tps.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-surface-500">Latency</p>
                    <p className="terminal-text text-xs text-neon-green">{entry.latency}ms</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-surface-500">Score</p>
                    <p className="terminal-text text-xs text-neon-yellow">{entry.score}</p>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>

        <GlassCard className="overflow-hidden">
          <div className="p-5 border-b border-surface-700/30 flex items-center gap-2">
            <Trophy size={18} className="text-neon-yellow" />
            <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider">Full Rankings</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-surface-500 uppercase tracking-wider">
                  <th className="text-left p-4">Rank</th>
                  <th className="text-left p-4">Engine Name</th>
                  <th className="text-left p-4">Developer</th>
                  <th className="text-left p-4">Language</th>
                  <th className="text-right p-4">TPS</th>
                  <th className="text-right p-4">Latency</th>
                  <th className="text-right p-4">Accuracy</th>
                  <th className="text-right p-4">Score</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr
                    key={entry.engineName}
                    className="border-t border-surface-800/30 hover:bg-surface-900/30 transition-colors"
                  >
                    <td className="p-4">
                      <span className={`terminal-text font-bold ${rankColors[entry.rank] || 'text-surface-400'}`}>
                        #{entry.rank}
                      </span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-surface-200 font-medium">{entry.engineName}</span>
                        {entry.trend === 'up' && <TrendingUp size={12} className="text-neon-green" />}
                        {entry.trend === 'down' && <TrendingDown size={12} className="text-neon-red" />}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-surface-400">{entry.developer}</td>
                    <td className="p-4">
                      <span className="text-xs terminal-text px-2 py-1 rounded bg-surface-800/50 text-surface-300">
                        {entry.language}
                      </span>
                    </td>
                    <td className="p-4 text-right terminal-text text-sm text-neon-blue">{entry.tps.toLocaleString()}</td>
                    <td className="p-4 text-right terminal-text text-sm text-neon-green">{entry.latency}ms</td>
                    <td className="p-4 text-right terminal-text text-sm text-neon-yellow">{entry.accuracy}%</td>
                    <td className="p-4 text-right">
                      <span className="terminal-text text-lg font-bold text-accent-400">{entry.score}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-3">Score Formula</h3>
          <div className="terminal-text text-xs text-surface-400 bg-surface-900/50 p-4 rounded-lg leading-relaxed">
            <p className="text-neon-green mb-1">Overall Score = (TPS / 100) x 0.4 + (100 - Latency) x 0.35 + Accuracy x 0.25</p>
            <p className="text-surface-500 mt-2">Higher TPS = Better | Lower Latency = Better | Higher Accuracy = Better</p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
