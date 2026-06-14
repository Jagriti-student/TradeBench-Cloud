import { useState } from 'react';
import { Brain, Sparkles, AlertTriangle, CheckCircle2, Info, Wrench, ChevronRight } from 'lucide-react';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import { MOCK_AI_INSIGHTS } from '../../data/mockData';
import type { AIInsight } from '../../types';

const typeConfig: Record<AIInsight['type'], { icon: React.ReactNode; color: string; border: string; label: string }> = {
  optimization: { icon: <Wrench size={18} />, color: 'text-neon-blue', border: 'border-neon-blue/20', label: 'Optimization' },
  warning: { icon: <AlertTriangle size={18} />, color: 'text-neon-yellow', border: 'border-neon-yellow/20', label: 'Warning' },
  info: { icon: <Info size={18} />, color: 'text-neon-blue', border: 'border-neon-blue/20', label: 'Info' },
  success: { icon: <CheckCircle2 size={18} />, color: 'text-neon-green', border: 'border-neon-green/20', label: 'Success' },
};

export default function AIAdvisorPage() {
  const [insights] = useState<AIInsight[]>(MOCK_AI_INSIGHTS);
  const [selectedInsight, setSelectedInsight] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(true);

  const runAnalysis = () => {
    setAnalyzing(true);
    setAnalyzed(false);
    setTimeout(() => {
      setAnalyzing(false);
      setAnalyzed(true);
    }, 2500);
  };

  return (
    <div>
      <Header title="AI Trading Engine Advisor" subtitle="Machine learning-powered performance analysis" />

      <div className="mt-6 space-y-6">
        <GlassCard className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500 to-neon-blue flex items-center justify-center">
                <Brain size={24} className="text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-surface-100">Performance Analyzer</h3>
                <p className="text-sm text-surface-400">Analyze benchmark results and generate recommendations</p>
              </div>
            </div>
            <button
              onClick={runAnalysis}
              disabled={analyzing}
              className="btn-primary flex items-center gap-2 disabled:opacity-50"
            >
              <Sparkles size={16} className={analyzing ? 'animate-spin' : ''} />
              {analyzing ? 'Analyzing...' : 'Run Analysis'}
            </button>
          </div>

          {analyzing && (
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-surface-400">
                <div className="w-4 h-4 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
                Scanning telemetry data...
              </div>
              <div className="flex items-center gap-3 text-sm text-surface-400">
                <div className="w-4 h-4 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
                Identifying performance patterns...
              </div>
              <div className="flex items-center gap-3 text-sm text-surface-400">
                <div className="w-4 h-4 border-2 border-neon-green border-t-transparent rounded-full animate-spin" />
                Generating recommendations...
              </div>
              <div className="w-full h-1.5 bg-surface-800 rounded-full overflow-hidden mt-4">
                <div
                  className="h-full bg-gradient-to-r from-neon-blue via-accent-500 to-neon-green rounded-full transition-[width] duration-[2400ms] ease-linear"
                  style={{ width: '100%' }}
                />
              </div>
            </div>
          )}
        </GlassCard>

        {analyzed && (
          <div className="animate-fade-in space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <div className="lg:col-span-1 space-y-3">
                {insights.map((insight) => {
                  const config = typeConfig[insight.type];
                  const isSelected = selectedInsight === insight.id;
                  return (
                    <div
                      key={insight.id}
                      onClick={() => setSelectedInsight(isSelected ? null : insight.id)}
                      className={`glass-card glass-card-hover p-4 cursor-pointer border ${config.border} ${
                        isSelected ? 'ring-1 ring-accent-500/30' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <span className={config.color}>{config.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-[10px] uppercase tracking-wider font-medium ${config.color}`}>{config.label}</span>
                          </div>
                          <h4 className="text-sm font-medium text-surface-200 truncate">{insight.title}</h4>
                        </div>
                        <ChevronRight size={14} className={`text-surface-500 transition-transform ${isSelected ? 'rotate-90' : ''}`} />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-2">
                {selectedInsight ? (
                  (() => {
                    const insight = insights.find((i) => i.id === selectedInsight)!;
                    const config = typeConfig[insight.type];
                    return (
                      <div className="glass-card p-6 h-full animate-fade-in">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={config.color}>{config.icon}</span>
                          <span className={`text-xs uppercase tracking-wider font-medium ${config.color}`}>{config.label}</span>
                        </div>
                        <h3 className="text-xl font-semibold text-surface-100 mb-4">{insight.title}</h3>
                        <p className="text-sm text-surface-300 leading-relaxed mb-6">{insight.description}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-surface-500">Confidence:</span>
                          <div className="flex-1 h-2 bg-surface-800 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-accent-500 to-neon-green rounded-full transition-[width] duration-700 ease-out"
                              style={{ width: `${insight.confidence}%` }}
                            />
                          </div>
                          <span className="terminal-text text-xs text-neon-green">{insight.confidence}%</span>
                        </div>
                      </div>
                    );
                  })()
                ) : (
                  <div className="glass-card p-8 h-full flex flex-col items-center justify-center text-center">
                    <Brain size={40} className="text-surface-600 mb-4" />
                    <h3 className="text-lg text-surface-400 font-medium">Select an insight to view details</h3>
                    <p className="text-sm text-surface-500 mt-2">Click on any recommendation card to see the full analysis</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
