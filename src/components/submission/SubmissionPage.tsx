import { useState, useCallback } from 'react';
import { Upload, FileCode, Cpu, MemoryStick, Shield, Container, CheckCircle2, Loader2, ArrowRight } from 'lucide-react';
import Header from '../layout/Header';
import GlassCard from '../common/GlassCard';
import StatusBadge from '../common/StatusBadge';
import { INITIAL_DEPLOY_STEPS, generateContainerId } from '../../data/mockData';
import type { TradingEngine, DeployStep } from '../../types';

const LANGUAGES = ['C++', 'Rust', 'Go', 'Python'] as const;

export default function SubmissionPage() {
  const [engineName, setEngineName] = useState('');
  const [developerName, setDeveloperName] = useState('');
  const [language, setLanguage] = useState<string>('');
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [engine, setEngine] = useState<TradingEngine | null>(null);
  const [deploySteps, setDeploySteps] = useState<DeployStep[]>(INITIAL_DEPLOY_STEPS);

  const simulateDeployment = useCallback(() => {
    const steps = [...INITIAL_DEPLOY_STEPS];
    const newEngine: TradingEngine = {
      id: crypto.randomUUID(),
      name: engineName,
      developer: developerName,
      language: language as TradingEngine['language'],
      containerId: generateContainerId(),
      cpuCores: 2,
      memoryMB: 512,
      status: 'deploying',
      securityStatus: 'scanning',
      submittedAt: new Date().toISOString(),
      deploySteps: steps,
    };
    setEngine(newEngine);
    setDeploySteps(steps);

    const delays = [800, 1500, 2200, 3000];
    delays.forEach((delay, i) => {
      setTimeout(() => {
        setDeploySteps((prev) => {
          const updated = [...prev];
          updated[i] = { ...updated[i], status: 'complete' };
          return updated;
        });
      }, delay);
    });

    setTimeout(() => {
      setEngine((prev) => prev ? { ...prev, status: 'running', securityStatus: 'secure' } : null);
    }, 3500);
  }, [engineName, developerName, language]);

  const handleSubmit = () => {
    if (!engineName || !developerName || !language) return;
    setSubmitted(true);
    simulateDeployment();
  };

  const handleReset = () => {
    setSubmitted(false);
    setEngine(null);
    setEngineName('');
    setDeveloperName('');
    setLanguage('');
    setFile(null);
    setDeploySteps(INITIAL_DEPLOY_STEPS);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  return (
    <div>
      <Header title="Trading Engine Submission" subtitle="Upload and deploy your trading infrastructure code" />

      <div className="mt-6 max-w-4xl mx-auto">
        {!submitted ? (
          <GlassCard className="p-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center">
                <Upload size={20} className="text-accent-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-surface-100">Submit Trading Engine</h3>
                <p className="text-sm text-surface-400">Your code will be deployed in an isolated sandbox container</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
              <div>
                <label className="block text-xs text-surface-400 uppercase tracking-wider mb-2 font-medium">Engine Name</label>
                <input
                  type="text"
                  value={engineName}
                  onChange={(e) => setEngineName(e.target.value)}
                  placeholder="e.g. Alpha Matching Engine"
                  className="input-dark"
                />
              </div>
              <div>
                <label className="block text-xs text-surface-400 uppercase tracking-wider mb-2 font-medium">Developer Name</label>
                <input
                  type="text"
                  value={developerName}
                  onChange={(e) => setDeveloperName(e.target.value)}
                  placeholder="e.g. Dr. Sarah Chen"
                  className="input-dark"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-xs text-surface-400 uppercase tracking-wider mb-2 font-medium">Programming Language</label>
              <div className="grid grid-cols-4 gap-3">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`p-3 rounded-lg border text-center transition-all ${
                      language === lang
                        ? 'border-accent-500/50 bg-accent-500/10 text-accent-400'
                        : 'border-surface-700/50 bg-surface-900/50 text-surface-400 hover:border-surface-600'
                    }`}
                  >
                    <FileCode size={20} className="mx-auto mb-1" />
                    <span className="text-xs font-medium">{lang}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-xs text-surface-400 uppercase tracking-wider mb-2 font-medium">Source Code / Binary</label>
              <label className="flex items-center justify-center gap-3 p-6 rounded-lg border-2 border-dashed border-surface-700/50 hover:border-accent-500/30 transition-colors cursor-pointer bg-surface-900/30">
                <Upload size={24} className="text-surface-500" />
                <div className="text-center">
                  <p className="text-sm text-surface-300">
                    {file ? file.name : 'Drop file or click to upload'}
                  </p>
                  <p className="text-xs text-surface-500 mt-1">.cpp, .rs, .go, .py, or compiled binary</p>
                </div>
                <input type="file" className="hidden" onChange={handleFileChange} />
              </label>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleSubmit}
                disabled={!engineName || !developerName || !language}
                className="btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Deploy to Sandbox
                <ArrowRight size={16} />
              </button>
            </div>
          </GlassCard>
        ) : (
          <div className="space-y-6 animate-fade-in">
            <GlassCard className="p-8" glow={engine?.status === 'running' ? 'green' : 'blue'}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-surface-100">Deployment Pipeline</h3>
                <StatusBadge status={engine?.status || 'deploying'} />
              </div>

              <div className="space-y-4">
                {deploySteps.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      step.status === 'complete' ? 'bg-neon-green/20' : step.status === 'running' ? 'bg-neon-blue/20' : 'bg-surface-800'
                    }`}>
                      {step.status === 'complete' ? (
                        <CheckCircle2 size={16} className="text-neon-green" />
                      ) : step.status === 'running' ? (
                        <Loader2 size={16} className="text-neon-blue animate-spin" />
                      ) : (
                        <span className="w-2 h-2 rounded-full bg-surface-600" />
                      )}
                    </div>
                    <span className={`text-sm ${step.status === 'complete' ? 'text-neon-green' : 'text-surface-400'}`}>
                      Step {i + 1}: {step.label}
                    </span>
                    {step.status === 'complete' && <span className="text-xs text-neon-green ml-auto terminal-text">OK</span>}
                  </div>
                ))}
              </div>
            </GlassCard>

            {engine && (
              <GlassCard className="p-8">
                <h3 className="text-lg font-semibold text-surface-100 mb-6">Sandbox Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <InfoRow icon={<Container size={16} />} label="Container ID" value={engine.containerId} />
                  <InfoRow icon={<Cpu size={16} />} label="CPU Allocation" value={`${engine.cpuCores} cores`} />
                  <InfoRow icon={<MemoryStick size={16} />} label="Memory Limit" value={`${engine.memoryMB} MB`} />
                  <InfoRow icon={<Shield size={16} />} label="Security Status" value="">
                    <StatusBadge status={engine.securityStatus} />
                  </InfoRow>
                </div>

                <div className="mt-6 p-4 rounded-lg bg-surface-900/50 border border-surface-700/30">
                  <p className="text-xs text-surface-400 terminal-text leading-relaxed">
                    This simulates isolated execution similar to containerized deployment. Your engine runs in a secure sandbox
                    with resource limits enforced by the orchestrator. Network access is restricted to the benchmark harness only.
                  </p>
                </div>

                <div className="mt-6 flex justify-end">
                  <button onClick={handleReset} className="btn-primary">
                    Submit Another Engine
                  </button>
                </div>
              </GlassCard>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value, children }: { icon: React.ReactNode; label: string; value: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 p-3 rounded-lg bg-surface-900/30 border border-surface-700/20">
      <span className="text-accent-500">{icon}</span>
      <div>
        <p className="text-xs text-surface-500 uppercase tracking-wider">{label}</p>
        {value && <p className="text-sm text-surface-200 terminal-text">{value}</p>}
        {children}
      </div>
    </div>
  );
}
