import { useState, useEffect } from 'react';
import { 
  Terminal, 
  Layers, 
  Play, 
  Settings, 
  Database, 
  Cpu, 
  Calculator, 
  HelpCircle, 
  Sparkles, 
  ArrowUpRight, 
  GitBranch, 
  Workflow, 
  AlertCircle,
  FileCode,
  Github
} from 'lucide-react';
import { ActiveTab } from './types';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import AgentSimulator from './components/AgentSimulator';
import PipelineDetails from './components/PipelineDetails';
import CodeBlueprintExporter from './components/CodeBlueprintExporter';
import CostCalculator from './components/CostCalculator';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('architecture');
  const [serverStatus, setServerStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [geminiKeyConfigured, setGeminiKeyConfigured] = useState<boolean>(false);

  // Check backend server health status
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.status === 'ok') {
          setServerStatus('online');
          setGeminiKeyConfigured(data.hasGeminiKey);
        } else {
          setServerStatus('offline');
        }
      })
      .catch((err) => {
        console.error("Health check failed:", err);
        setServerStatus('offline');
      });
  }, []);

  return (
    <div className="min-h-screen bg-[#08090a] text-slate-300 flex flex-col font-sans selection:bg-blue-500 selection:text-white">
      
      {/* Upper Navigation & Branding */}
      <header className="bg-[#08090a] border-b border-white/5 px-6 py-5 flex flex-wrap items-center justify-between gap-4 sticky top-0 z-50 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/10">
            <Workflow className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tighter text-white">PROJECT <span className="text-blue-500">AETHER-V</span></h1>
              <span className="bg-blue-500/10 text-blue-400 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-blue-500/20 uppercase tracking-wider font-mono">
                AetherDev Studio
              </span>
            </div>
            <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold mt-1">The Autonomous Multimodal Agentic Framework with Neural Memory</p>
          </div>
        </div>

        {/* Global Control Stats / Bento metric boxes */}
        <div className="flex flex-wrap items-center gap-4 text-xs font-mono">
          <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md text-xs">
            <span className="text-[10px] block text-slate-500 font-semibold tracking-wider font-mono uppercase">BACKEND STATUS</span>
            {serverStatus === 'checking' && (
              <span className="text-base font-mono text-slate-400 animate-pulse">CHECKING...</span>
            )}
            {serverStatus === 'online' && (
              <span className="text-base font-mono text-green-400 font-bold flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-green-500" />
                ONLINE
              </span>
            )}
            {serverStatus === 'offline' && (
              <span className="text-base font-mono text-rose-400 font-bold flex items-center gap-1.5 animate-pulse">
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                OFFLINE
              </span>
            )}
          </div>

          <div className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-md text-xs">
            <span className="text-[10px] block text-slate-500 font-semibold tracking-wider font-mono uppercase">LLM GENERATION</span>
            {geminiKeyConfigured ? (
              <span className="text-base font-mono text-blue-400 font-bold">LIVE GEMINI API</span>
            ) : (
              <span className="text-base font-mono text-amber-400 font-bold">OFFLINE MOCK</span>
            )}
          </div>

          <a 
            href="#codebase-blueprint-section" 
            onClick={() => setActiveTab('codebase')}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-3.5 py-3 rounded-md transition-colors cursor-pointer text-xs font-semibold uppercase tracking-wider font-mono"
          >
            <Github className="h-4 w-4 text-blue-400" />
            <span>GITHUB SPEC</span>
            <ArrowUpRight className="h-3 w-3 text-slate-500" />
          </a>
        </div>
      </header>

      {/* Main Content Workspace Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 xl:grid-cols-4 gap-8">
        
        {/* Left Workspace Panel: Multi-tab navigation & Roadmap info */}
        <div className="xl:col-span-3 space-y-8">
          
          {/* Main Action Tabs */}
          <div className="flex gap-2 p-1.5 bg-[#111218] border border-white/5 rounded-2xl overflow-x-auto">
            <button
              id="tab-architecture"
              onClick={() => setActiveTab('architecture')}
              className={`px-4 py-2.5 font-medium text-sm flex items-center gap-2 rounded-xl transition-all ${
                activeTab === 'architecture'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Layers className="h-4 w-4" />
              Blueprint & Roadmap
            </button>
            <button
              id="tab-simulator"
              onClick={() => setActiveTab('simulator')}
              className={`px-4 py-2.5 font-medium text-sm flex items-center gap-2 rounded-xl transition-all ${
                activeTab === 'simulator'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Play className="h-4 w-4" />
              Autonomous Agent Simulator
            </button>
            <button
              id="tab-pipelines"
              onClick={() => setActiveTab('pipelines')}
              className={`px-4 py-2.5 font-medium text-sm flex items-center gap-2 rounded-xl transition-all ${
                activeTab === 'pipelines'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Cpu className="h-4 w-4" />
              Machine Learning Pipelines
            </button>
            <button
              id="tab-codebase"
              onClick={() => setActiveTab('codebase')}
              className={`px-4 py-2.5 font-medium text-sm flex items-center gap-2 rounded-xl transition-all ${
                activeTab === 'codebase'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <FileCode className="h-4 w-4" />
              Codebase Exporter
            </button>
            <button
              id="tab-calculator"
              onClick={() => setActiveTab('calculator')}
              className={`px-4 py-2.5 font-medium text-sm flex items-center gap-2 rounded-xl transition-all ${
                activeTab === 'calculator'
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-950/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              <Calculator className="h-4 w-4" />
              Economics & Costs
            </button>
          </div>

          {/* Active Panel View */}
          <div className="transition-all duration-300">
            {activeTab === 'architecture' && <ArchitectureDiagram />}
            {activeTab === 'simulator' && <AgentSimulator />}
            {activeTab === 'pipelines' && <PipelineDetails />}
            {activeTab === 'codebase' && <CodeBlueprintExporter />}
            {activeTab === 'calculator' && <CostCalculator />}
          </div>

        </div>

        {/* Right Workspace Panel: Static 3-Month Roadmap Checklist & Timeline */}
        <div className="xl:col-span-1 space-y-6">
          
          <div className="bg-[#111218] border border-white/5 rounded-2xl p-5 shadow-lg">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-white/5 pb-3">
              <GitBranch className="h-4.5 w-4.5 text-blue-400" />
              3-Month Roadmap
            </h3>
            <p className="text-[11px] text-slate-500 mt-2 leading-relaxed">
              An ambitious single-developer timeline structured to maintain extreme code craftsmanship, compile flawless SFT pipelines, and achieve massive traction on GitHub.
            </p>

            {/* Timeline Steps styled similarly to the design mock */}
            <div className="mt-5 space-y-4">
              
              {/* Month 1 */}
              <div className="border-l-2 border-blue-500 pl-4">
                <div className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">MONTH 1: Foundation (W1-4)</div>
                <h4 className="text-[11px] font-medium text-slate-400 mt-0.5">Ingestion & Orchestration</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                  Setup Playwright element mapping, and implement Gemini-3.5-Flash agent routing loops.
                </p>
              </div>

              {/* Month 2 */}
              <div className="border-l-2 border-purple-500 pl-4">
                <div className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">MONTH 2: The Agentic Brain (W5-8)</div>
                <h4 className="text-[11px] font-medium text-slate-400 mt-0.5">Memory & SFT Fine-Tuning</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                  Integrate long-term memory via ChromaDB visual graphs. Fine-tune local Qwen-7B specialist adapters.
                </p>
              </div>

              {/* Month 3 */}
              <div className="border-l-2 border-emerald-500 pl-4">
                <div className="text-[11px] font-bold text-white uppercase tracking-wider font-mono">MONTH 3: Scale & Eval (W9-12)</div>
                <h4 className="text-[11px] font-medium text-slate-400 mt-0.5">Self-Healing & Benchmark</h4>
                <p className="text-[10px] text-slate-500 mt-0.5 leading-relaxed">
                  Synthesize SFT data flywheels from run failures. Launch continuous eval dashboards on GitHub.
                </p>
              </div>

            </div>
          </div>

          {/* Quick FAQ / Interview Helper */}
          <div className="bg-[#111218] border border-white/5 rounded-2xl p-5 shadow-lg space-y-3.5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2 border-b border-white/5 pb-3">
              <HelpCircle className="h-4.5 w-4.5 text-blue-400" />
              Interview Talk Tracks
            </h3>
            
            <div className="space-y-3 text-xs text-slate-400">
              <div className="space-y-1">
                <span className="font-semibold text-blue-400 block font-mono text-[10px] uppercase">Why decoupled models?</span>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  "Using a heavy model for orchestrating is slow and expensive. We use Gemini for high-level goals, but offload localized selector predictions to a 7B local Qwen-Coder model. This cuts latency from 3s to 120ms."
                </p>
              </div>

              <div className="space-y-1">
                <span className="font-semibold text-purple-400 block font-mono text-[10px] uppercase">How does self-healing occur?</span>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  "When clicks fail, we trigger an immediate SFT dataset synthesizer. A specialized QLoRA training run runs inside our GPU container, merging weights back into the actor in 300ms to immediately retry with perfect accuracy."
                </p>
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* Persistent Applet Footer */}
      <footer className="bg-[#08090a] border-t border-white/5 py-6 px-6 mt-12 text-center text-[10px] text-slate-600 space-y-2 uppercase tracking-wider font-mono">
        <div className="flex flex-wrap justify-center items-center gap-6">
          <span>SCHEMA: POSTGRESQL + CHROMADB_VECTOR_V4</span>
          <span>•</span>
          <span>EVAL: RAGAS_V2.1 + WEBARENA_EIM</span>
          <span>•</span>
          <span>DEPLOY: CLUSTER-AETHER-PROD-01</span>
        </div>
        <p className="text-[10px] text-slate-700 leading-relaxed normal-case tracking-normal font-sans">
          AetherDev Studio is a production blueprint simulator. Designed for startup MVP engineering, machine learning interviews, and advanced AI R&D. Generated Prototype // Build Ready
        </p>
      </footer>

    </div>
  );
}
