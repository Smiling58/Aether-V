import { useState } from 'react';
import { 
  Calculator, 
  DollarSign, 
  Server, 
  Cpu, 
  Activity, 
  HelpCircle,
  TrendingUp,
  Sliders,
  Settings
} from 'lucide-react';

export default function CostCalculator() {
  const [agents, setAgents] = useState<number>(3);
  const [runs, setRuns] = useState<number>(500);
  const [fineTuneFreq, setFineTuneFreq] = useState<'weekly' | 'daily' | 'per_run'>('daily');
  const [memorySize, setMemorySize] = useState<number>(10000); // elements stored in ChromaDB

  // Cost configurations
  const GEMINI_INPUT_COST_PER_MILLION = 0.075; // Gemini 3.5 Flash pricing
  const GEMINI_OUTPUT_COST_PER_MILLION = 0.30;
  const TOKENS_PER_STEP = 6000; // avg token budget including DOM and screenshots

  // Compute Gemini Costs
  const totalTokens = runs * agents * 4 * TOKENS_PER_STEP; // avg 4 steps per run
  const geminiCost = ((totalTokens * 0.7) / 1000000) * GEMINI_INPUT_COST_PER_MILLION + 
                     ((totalTokens * 0.3) / 1000000) * GEMINI_OUTPUT_COST_PER_MILLION;

  // Compute GPU SFT Costs
  // AWS EC2 spot instance with A10G (g5.xlarge) is ~$1.00/hr. 
  // Fine tuning on synthetic takes ~15 minutes (weekly: 1hr/mo, daily: 7.5hrs/mo, per_run: 0.1hr * runs)
  let trainingHours = 0;
  if (fineTuneFreq === 'weekly') trainingHours = 4;
  else if (fineTuneFreq === 'daily') trainingHours = 30;
  else trainingHours = runs * 0.1; // 6 mins per adapter adapt

  const gpuCost = trainingHours * 1.00; // $1.00 per hour on Spot instances

  // Compute Vector Database Persistent Hosting Costs
  const storageCost = 15.00; // Serverless ChromaDB or Cloud SQL storage micro instance

  // Total Costs
  const totalCost = geminiCost + gpuCost + storageCost;

  return (
    <div className="space-y-6" id="cost-calculator-section">
      
      <div>
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Calculator className="h-5 w-5 text-blue-400" />
          MVP Economics & Scaling Estimator
        </h3>
        <p className="text-xs text-slate-500 mt-1 max-w-3xl">
          Fine-tune the operational metrics of your 3-month MVP to estimate real-world pricing. Balancing cloud models, local GPUs, and vector indexes is crucial for architecting cost-efficient startup services.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sliders Panel */}
        <div className="lg:col-span-2 bg-[#111218] border border-white/5 rounded-2xl p-6 space-y-6">
          <h4 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-white/5 pb-3">
            <Sliders className="h-4 w-4 text-blue-400" />
            Operational Parameters
          </h4>

          <div className="space-y-5 text-xs text-slate-300">
            {/* Slider 1: Active Agents */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-300">Parallel Agents Running:</span>
                <span className="text-blue-400 font-bold font-mono">{agents} concurrent workers</span>
              </div>
              <input 
                type="range" 
                min={1} 
                max={10} 
                step={1} 
                value={agents} 
                onChange={(e) => setAgents(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1 Agent (Slow)</span>
                <span>10 Agents (Enterprise)</span>
              </div>
            </div>

            {/* Slider 2: Test Runs per Month */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-300">Test Runs / Month:</span>
                <span className="text-blue-400 font-bold font-mono">{runs} runs</span>
              </div>
              <input 
                type="range" 
                min={100} 
                max={5000} 
                step={100} 
                value={runs} 
                onChange={(e) => setRuns(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>100 Runs (MVP Sandbox)</span>
                <span>5,000 Runs (Production CI/CD)</span>
              </div>
            </div>

            {/* Selector: SFT adapter update frequency */}
            <div className="space-y-2">
              <span className="font-semibold text-slate-300 block">SFT Adapter Tuning Frequency:</span>
              <div className="grid grid-cols-3 gap-3 mt-1.5">
                <button
                  id="freq-weekly"
                  onClick={() => setFineTuneFreq('weekly')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                    fineTuneFreq === 'weekly'
                      ? 'bg-[#08090a] border-blue-500/40 text-slate-100 shadow-md shadow-blue-950/20'
                      : 'bg-[#08090a]/50 border-white/5 text-slate-500 hover:border-white/10 hover:bg-[#08090a]/80'
                  }`}
                >
                  Weekly Sync
                </button>
                <button
                  id="freq-daily"
                  onClick={() => setFineTuneFreq('daily')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                    fineTuneFreq === 'daily'
                      ? 'bg-[#08090a] border-blue-500/40 text-slate-100 shadow-md shadow-blue-950/20'
                      : 'bg-[#08090a]/50 border-white/5 text-slate-500 hover:border-white/10 hover:bg-[#08090a]/80'
                  }`}
                >
                  Daily Batch
                </button>
                <button
                  id="freq-per-run"
                  onClick={() => setFineTuneFreq('per_run')}
                  className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                    fineTuneFreq === 'per_run'
                      ? 'bg-[#08090a] border-blue-500/40 text-slate-100 shadow-md shadow-blue-950/20'
                      : 'bg-[#08090a]/50 border-white/5 text-slate-500 hover:border-white/10 hover:bg-[#08090a]/80'
                  }`}
                >
                  Real-time merge
                </button>
              </div>
              <span className="text-[10px] text-slate-500 leading-relaxed block mt-1.5 font-sans">
                Updates selector adapters with recorded failure reinforcement. Weekly uses minimal serverless resources. Real-time updates utilize micro LoRA merges per run.
              </span>
            </div>

            {/* Slider 3: Vector Index Sizing */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="font-semibold text-slate-300">ChromaDB Vector Elements Stored:</span>
                <span className="text-blue-400 font-bold font-mono">{memorySize.toLocaleString()} states</span>
              </div>
              <input 
                type="range" 
                min={1000} 
                max={50000} 
                step={1000} 
                value={memorySize} 
                onChange={(e) => setMemorySize(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>1,000 layouts</span>
                <span>50,000 layouts</span>
              </div>
            </div>

          </div>
        </div>

        {/* Cost Summary Sheet */}
        <div className="lg:col-span-1 bg-[#111218] border border-white/5 rounded-2xl p-6 flex flex-col justify-between shadow-xl">
          
          <div className="space-y-5">
            <h4 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-white/5 pb-3">
              <Activity className="h-4 w-4 text-emerald-400" />
              Monthly Cost Estimate
            </h4>

            <div className="space-y-3">
              {/* Cost Item 1: LLM tokens */}
              <div className="flex items-center justify-between text-xs border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5 font-mono">
                  <DollarSign className="h-3.5 w-3.5 text-blue-400" />
                  Gemini API Fee
                </span>
                <span className="text-slate-200 font-mono font-medium">${geminiCost.toFixed(2)}</span>
              </div>

              {/* Cost Item 2: GPU compute */}
              <div className="flex items-center justify-between text-xs border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5 font-mono">
                  <Cpu className="h-3.5 w-3.5 text-rose-400" />
                  GPU Training (AWS Spot)
                </span>
                <span className="text-slate-200 font-mono font-medium">${gpuCost.toFixed(2)}</span>
              </div>

              {/* Cost Item 3: Vector storage */}
              <div className="flex items-center justify-between text-xs border-b border-white/5 pb-2">
                <span className="text-slate-400 flex items-center gap-1.5 font-mono">
                  <Server className="h-3.5 w-3.5 text-blue-400" />
                  Vector storage (GCP)
                </span>
                <span className="text-slate-200 font-mono font-medium">${storageCost.toFixed(2)}</span>
              </div>
            </div>

            {/* Total Budget card */}
            <div className="p-4 bg-[#08090a] border border-white/5 rounded-xl text-center space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider font-mono">Total MVP Costs / Month</span>
              <div className="text-2xl font-bold font-mono text-emerald-400">${totalCost.toFixed(2)}</div>
              <span className="text-[9px] text-slate-500 block leading-relaxed font-sans">
                Using cost-efficient Gemini 3.5 Flash and EC2 spot instances.
              </span>
            </div>
          </div>

          <div className="p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-xl text-[10px] text-blue-300 mt-4 leading-relaxed font-sans">
            <span className="font-semibold block mb-0.5">Scale Recommendation:</span>
            To reduce Gemini token usage, configure DOM stripping in Playwright to omit head, script, and non-interactive meta nodes before passing snapshots.
          </div>

        </div>

      </div>

    </div>
  );
}
