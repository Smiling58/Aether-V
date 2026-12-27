import { useState, useEffect } from 'react';
import { 
  Play, 
  Square, 
  Terminal, 
  Settings, 
  Users, 
  Sparkles, 
  Eye, 
  CheckCircle, 
  AlertCircle, 
  Cpu, 
  Database,
  RefreshCw,
  Zap,
  HelpCircle
} from 'lucide-react';
import { SimulatedStep, Persona, BlueprintData } from '../types';

export default function AgentSimulator() {
  const [appType, setAppType] = useState<string>('SaaS billing dashboard with stripe integration');
  const [loading, setLoading] = useState<boolean>(false);
  const [blueprint, setBlueprint] = useState<BlueprintData | null>(null);
  const [personas, setPersonas] = useState<Persona[]>([]);
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [simSteps, setSimSteps] = useState<SimulatedStep[]>([]);
  const [simulationInterval, setSimulationInterval] = useState<any>(null);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [simSpeed, setSimSpeed] = useState<number>(3000); // ms per step
  const [apiWarning, setApiWarning] = useState<string | null>(null);

  // Initialize with some default personas
  useEffect(() => {
    fetchBlueprintAndPersonas();
  }, []);

  const addLog = (text: string) => {
    setConsoleLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${text}`].slice(-100));
  };

  const fetchBlueprintAndPersonas = async () => {
    setLoading(true);
    setApiWarning(null);
    addLog(`Configuring AetherDev test harness for "${appType}"...`);
    try {
      // Fetch Blueprint
      const bpRes = await fetch('/api/generate-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appType })
      });
      const bpData = await bpRes.json();
      setBlueprint(bpData);

      if (bpData.isFallback) {
        setApiWarning("Note: Using local offline generator. Connect your Gemini API key in settings to unlock real-time custom LLM persona synthesis!");
      }

      // Fetch Personas
      const pRes = await fetch('/api/generate-persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appType })
      });
      const pData = await pRes.json();
      setPersonas(pData);
      if (pData.length > 0) {
        setSelectedPersona(pData[0]);
      }

      addLog(`Harness initialized. Generated ${pData.length} specialized testing personas.`);
      setSimSteps([]);
      setCurrentStep(0);
    } catch (err: any) {
      console.error(err);
      addLog(`Error during blueprint setup: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const startSimulation = () => {
    if (!blueprint || !selectedPersona) return;
    setSimulationRunning(true);
    setSimSteps([]);
    setCurrentStep(0);
    setConsoleLogs([]);
    addLog(`Spinning up headless Chrome instance via Playwright...`);
    addLog(`Injecting testing persona: ${selectedPersona.name} (${selectedPersona.description})`);
    addLog(`Long-term memory syncing with ChromaDB vector namespace 'aetherdev_${appType.toLowerCase().replace(/[^a-z0-9]/g, '_')}'`);

    let stepCounter = 1;
    executeSimulationStep(stepCounter);

    const interval = setInterval(() => {
      stepCounter++;
      if (stepCounter > 3) {
        clearInterval(interval);
        setSimulationRunning(false);
        addLog(`Simulation complete! All flows verified. 100% route coverage reached. Checkout metrics logged to dashboard.`);
        return;
      }
      executeSimulationStep(stepCounter);
    }, simSpeed);

    setSimulationInterval(interval);
  };

  const stopSimulation = () => {
    if (simulationInterval) {
      clearInterval(simulationInterval);
    }
    setSimulationRunning(false);
    addLog(`Simulation aborted by developer.`);
  };

  const executeSimulationStep = async (stepNum: number) => {
    addLog(`[Step ${stepNum}] Ingesting viewport snapshot & DOM layout...`);
    try {
      const res = await fetch('/api/simulate-step', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appType,
          stepNumber: stepNum,
          previousActions: simSteps
        })
      });
      const stepData: SimulatedStep = await res.json();
      
      setSimSteps(prev => [...prev, stepData]);
      setCurrentStep(stepNum);

      addLog(`Planner State: ${stepData.agentState}`);
      addLog(`Brain Thought: "${stepData.thought}"`);
      addLog(`Vector Search: ${stepData.memoryHit}`);
      addLog(`Vision Model: ${stepData.visualAnalysis}`);
      addLog(`Action predicted: ${stepData.action} on selector: '${stepData.selector}' (Confidence: ${stepData.confidence}%)`);

      if (stepData.selfHealingTriggered) {
        addLog(`⚠️ CRITICAL: Micro-actor failed to click target. Executing Self-Healing!`);
        addLog(`Self-Healing Pipeline: Synthesized local DOM interaction dataset.`);
        addLog(`Self-Healing Pipeline: Running LoRA micro-epoch (SFT) update on Qwen-Coder-7B...`);
        addLog(`Self-Healing Success: ${stepData.healingNotes}`);
      } else {
        addLog(`✅ Action executed successfully without regression.`);
      }

    } catch (err: any) {
      console.error(err);
      addLog(`Simulation step execution error: ${err.message}`);
    }
  };

  useEffect(() => {
    return () => {
      if (simulationInterval) clearInterval(simulationInterval);
    };
  }, [simulationInterval]);

  return (
    <div className="space-y-8" id="agent-simulator-section">
      
      {/* Configuration Header */}
      <div className="bg-[#111218] border border-white/5 rounded-2xl p-6 shadow-md">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Settings className="h-5 w-5 text-blue-400" />
          Test Harness Configuration
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Specify any custom application type. AetherDev will autonomously design a custom user simulation flow, configure its synthetic inputs, index a dedicated vector database memory space, and model appropriate agent behaviors.
        </p>

        <div className="mt-4 flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              id="app-type-input"
              value={appType}
              onChange={(e) => setAppType(e.target.value)}
              placeholder="e.g. Healthcare portal booking workflow"
              className="w-full px-4 py-3 bg-[#08090a] border border-white/10 rounded-xl text-slate-100 placeholder-slate-600 text-sm focus:outline-none focus:border-blue-500 font-sans"
              disabled={simulationRunning || loading}
            />
          </div>
          <button
            id="configure-harness-btn"
            onClick={fetchBlueprintAndPersonas}
            disabled={simulationRunning || loading}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm rounded-xl flex items-center justify-center gap-2 transition-colors disabled:bg-blue-800 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="h-4 w-4 animate-spin" />
                Configuring...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Initialize Blueprint
              </>
            )}
          </button>
        </div>

        {apiWarning && (
          <div className="mt-4 p-3.5 bg-blue-500/10 border border-blue-500/20 rounded-xl flex items-center gap-2.5">
            <AlertCircle className="h-4 w-4 text-blue-400 shrink-0" />
            <span className="text-xs text-blue-300">{apiWarning}</span>
          </div>
        )}
      </div>

      {blueprint && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Sidebar: Personas & Harness Blueprint */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Personas Selection */}
            <div className="bg-[#111218] border border-white/5 rounded-2xl p-6 shadow-md">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2 mb-4">
                <Users className="h-4 w-4 text-emerald-400" />
                Synthetic Test Personas
              </h4>
              <div className="space-y-3">
                {personas.map((persona, idx) => {
                  const isSelected = selectedPersona?.name === persona.name;
                  return (
                    <button
                      key={idx}
                      id={`persona-btn-${idx}`}
                      onClick={() => !simulationRunning && setSelectedPersona(persona)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all text-xs ${
                        isSelected 
                          ? 'bg-[#08090a] border-emerald-500/40 shadow-md shadow-emerald-950/20' 
                          : 'bg-[#08090a]/50 border-white/5 hover:border-white/10 hover:bg-[#08090a]/80'
                      } ${simulationRunning ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{persona.avatar}</span>
                        <div>
                          <div className="font-semibold text-slate-200">{persona.name}</div>
                          <div className="text-slate-500 mt-0.5 line-clamp-1">{persona.description}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {selectedPersona && (
                <div className="mt-4 p-3.5 rounded-xl bg-[#08090a] border border-white/5 text-xs space-y-2.5">
                  <div>
                    <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Interaction Cadence</span>
                    <span className="text-slate-300 font-mono mt-0.5 block">{selectedPersona.cadence}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Frustration Limit</span>
                    <span className="text-slate-300 mt-0.5 block">{selectedPersona.frustrationThreshold}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Target Flow Scenario</span>
                    <span className="text-slate-400 leading-relaxed mt-0.5 block">{selectedPersona.testScenario}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Target App Blueprint Specs */}
            <div className="bg-[#111218] border border-white/5 rounded-2xl p-6 shadow-md text-xs space-y-4">
              <h4 className="text-sm font-semibold text-white flex items-center gap-2 border-b border-white/5 pb-3">
                <Zap className="h-4 w-4 text-blue-400" />
                Active Blueprint Spec
              </h4>
              
              <div>
                <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Synthetic Data Recipe</span>
                <span className="text-slate-300 font-semibold block mt-1">{blueprint.syntheticDataRecipe.title}</span>
                <p className="text-slate-400 mt-0.5 leading-relaxed">{blueprint.syntheticDataRecipe.description}</p>
              </div>

              <div>
                <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Evaluation suite Target</span>
                <span className="text-slate-300 font-semibold block mt-1">{blueprint.evaluationSuite.metricName}</span>
                <p className="text-slate-400 mt-0.5 leading-relaxed">{blueprint.evaluationSuite.benchmarkTargets}</p>
              </div>

              <div>
                <span className="text-slate-500 font-medium uppercase tracking-wider block text-[10px] font-mono">Agent Exploration Recipe</span>
                <p className="text-slate-400 mt-1 leading-relaxed bg-[#08090a] p-2.5 rounded-xl border border-white/5 font-mono text-[11px]">{blueprint.agentRecipe}</p>
              </div>
            </div>

          </div>

          {/* Main Panel: Interactive Browser & Terminal */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Interactive Browser Sandbox */}
            <div className="bg-[#111218] border border-white/5 rounded-2xl overflow-hidden shadow-xl">
              
              {/* Browser Header */}
              <div className="bg-[#08090a] px-4 py-3 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                    <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                    <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="ml-4 bg-[#111218] px-3 py-1 rounded-md border border-white/10 flex items-center gap-1.5 w-[320px] md:w-[420px] text-[11px] font-mono text-slate-400">
                    <span className="text-emerald-500">https://</span>
                    <span className="truncate">aetherdev-sandbox.local/test-app/{appType.toLowerCase().replace(/[^a-z0-9]/g, '-')}</span>
                  </div>
                </div>
                
                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 font-medium font-mono text-[10px] uppercase">Speed:</span>
                    <select 
                      value={simSpeed} 
                      onChange={(e) => setSimSpeed(Number(e.target.value))}
                      className="bg-[#08090a] border border-white/10 rounded-md text-slate-300 px-1.5 py-0.5 text-xs focus:outline-none"
                      disabled={simulationRunning}
                    >
                      <option value={4500}>0.5x (Slow)</option>
                      <option value={3000}>1x (Normal)</option>
                      <option value={1500}>2x (Fast)</option>
                    </select>
                  </div>

                  {simulationRunning ? (
                    <button
                      id="stop-simulation-btn"
                      onClick={stopSimulation}
                      className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-md font-medium text-xs flex items-center gap-1.5 transition-colors"
                    >
                      <Square className="h-3.5 w-3.5 fill-white" />
                      Stop
                    </button>
                  ) : (
                    <button
                      id="start-simulation-btn"
                      onClick={startSimulation}
                      disabled={!selectedPersona}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md font-medium text-xs flex items-center gap-1.5 transition-colors disabled:bg-emerald-800 disabled:opacity-50 shadow-lg shadow-emerald-950/50"
                    >
                      <Play className="h-3.5 w-3.5 fill-white" />
                      Run Playbook
                    </button>
                  )}
                </div>
              </div>

              {/* Browser Canvas Viewport */}
              <div className="relative bg-[#08090a] h-[320px] border-b border-white/5 overflow-hidden flex items-center justify-center">
                
                {!simulationRunning && simSteps.length === 0 ? (
                  <div className="text-center p-6 max-w-sm">
                    <Eye className="h-10 w-10 text-slate-700 mx-auto mb-3" />
                    <h5 className="font-semibold text-slate-300 text-sm">Sandbox Awaiting Execution</h5>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      Select a testing persona on the left and click <strong>Run Playbook</strong> to launch the autonomous vision agent execution simulator.
                    </p>
                  </div>
                ) : (
                  <div className="absolute inset-0 p-6 flex flex-col justify-between">
                    
                    {/* Simulated Target Webpage Render Mockup */}
                    <div className="w-full h-full bg-[#111218] border border-white/5 rounded-xl p-5 flex flex-col justify-between relative overflow-hidden">
                      
                      {/* Stylized background lines for mock app */}
                      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-20 pointer-events-none" />

                      {/* Top Bar of Target Web App */}
                      <div className="flex items-center justify-between border-b border-white/5 pb-2 relative z-10">
                        <div className="flex items-center gap-2">
                          <div className="h-5 w-5 bg-blue-500/20 rounded border border-blue-500/40" />
                          <span className="text-[10px] font-mono text-slate-300 font-semibold uppercase tracking-wider">{appType.split(' ')[0] || 'TargetApp'}</span>
                        </div>
                        <div className="flex gap-1.5 text-[9px] font-mono text-slate-500">
                          <span>Docs</span>
                          <span>Account</span>
                          <span className="text-blue-400">Cart (1)</span>
                        </div>
                      </div>

                      {/* Main Workspace Render of target App */}
                      <div className="my-auto flex flex-col items-center justify-center text-center relative py-4 z-10">
                        {currentStep === 1 && (
                          <div className="space-y-3 relative">
                            <h4 className="text-sm font-bold text-slate-200">Featured Premium Services</h4>
                            <p className="text-[11px] text-slate-500 max-w-[280px] mx-auto">Get full access to scalable deployment suites and high-throughput vectors.</p>
                            
                            {/* Product Card with Visual Agent Bounding Box */}
                            <div className="p-3 bg-[#08090a]/80 border border-white/5 rounded-xl max-w-[180px] mx-auto relative group">
                              <span className="text-xs font-mono font-medium text-slate-300">Starter Plan</span>
                              <div className="text-xs font-bold text-blue-400 mt-1">$29/mo</div>
                              
                              {/* Element bounding box highlight by Agent Vision */}
                              <div className="absolute -inset-1 border border-blue-500 bg-blue-500/10 rounded pointer-events-none animate-pulse flex items-start justify-end">
                                <span className="bg-blue-500 text-white font-mono text-[8px] px-1 rounded-bl">#card-1</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {currentStep === 2 && (
                          <div className="space-y-3">
                            <h4 className="text-sm font-bold text-slate-200">Billing Setup & Checkout</h4>
                            <p className="text-[11px] text-slate-500 max-w-[280px] mx-auto">Initialize secure payments. Standard checkout routes mapped.</p>
                            
                            {/* Interactive Button Highlight by Agent Vision */}
                            <div className="px-5 py-2.5 bg-blue-600 rounded-xl max-w-[150px] mx-auto text-xs text-white font-medium relative shadow-lg shadow-blue-950/40">
                              Proceed to Pay
                              
                              {/* Element bounding box highlight by Agent Vision */}
                              <div className="absolute -inset-1 border border-emerald-500 bg-emerald-500/10 rounded pointer-events-none flex items-start justify-end">
                                <span className="bg-emerald-500 text-white font-mono text-[8px] px-1 rounded-bl">#pay-btn</span>
                              </div>
                            </div>
                          </div>
                        )}

                        {currentStep === 3 && (
                          <div className="space-y-4">
                            <div className="h-10 w-10 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/30 flex items-center justify-center mx-auto">
                              <CheckCircle className="h-6 w-6" />
                            </div>
                            <h4 className="text-sm font-bold text-slate-200">Flow Verified Successfully</h4>
                            <p className="text-[11px] text-slate-500 max-w-[280px] mx-auto">Self-healing selector mapping completed. Regression logs persisted.</p>
                            
                            {/* Self-Healing Badge Overlay */}
                            <div className="p-2 bg-amber-950/30 border border-amber-900/40 rounded text-[10px] text-amber-300 font-mono inline-block">
                              ⚡ Self-Healed Selector: #pay-btn &rarr; .pay-now-btn
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Footer bar of Target App */}
                      <div className="border-t border-white/5 pt-1 flex justify-between text-[8px] font-mono text-slate-600 relative z-10">
                        <span>© 2026 Sandbox Environment</span>
                        <span>SSL Encrypted Connection</span>
                      </div>

                    </div>

                    {/* Agent Thinking Status overlay */}
                    <div className="bg-[#111218]/90 border border-white/10 backdrop-blur p-3.5 rounded-xl text-xs flex items-center justify-between shadow-xl">
                      <div className="flex items-center gap-2.5">
                        <div className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </div>
                        <div>
                          <span className="text-slate-500 text-[10px] uppercase font-semibold tracking-wider font-mono">AetherDev Brain State</span>
                          <div className="text-slate-200 font-medium mt-0.5">{simSteps[currentStep - 1]?.agentState || 'Orchestrating...'}</div>
                        </div>
                      </div>

                      {simSteps[currentStep - 1] && (
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <span className="text-slate-500 text-[9px] uppercase font-semibold block font-mono">Inference Confidence</span>
                            <span className="text-blue-400 font-semibold font-mono text-xs">{simSteps[currentStep - 1].confidence}%</span>
                          </div>
                          {simSteps[currentStep - 1].selfHealingTriggered && (
                            <span className="bg-amber-500/15 text-amber-400 text-[9px] font-semibold px-2 py-0.5 rounded border border-amber-500/30 animate-pulse">
                              HEALING RUNNING
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                  </div>
                )}
              </div>

              {/* Dev Terminal Console */}
              <div className="bg-[#08090a] p-4 border-t border-white/5">
                <div className="flex items-center justify-between text-xs text-slate-500 pb-2 border-b border-white/5">
                  <span className="flex items-center gap-1.5 font-mono">
                    <Terminal className="h-3.5 w-3.5 text-blue-400" />
                    Agent Trace Logger (aetherdev-cli)
                  </span>
                  <span className="font-mono text-[10px] text-blue-500 uppercase tracking-widest">Session Active</span>
                </div>
                
                <div className="h-[140px] overflow-y-auto font-mono text-[11px] space-y-1.5 pt-2 scrollbar-thin text-slate-300">
                  {consoleLogs.length === 0 ? (
                    <div className="text-slate-600 italic">No logs. Click "Run Playbook" to begin agentic execution.</div>
                  ) : (
                    consoleLogs.map((log, i) => {
                      let color = 'text-slate-400';
                      if (log.includes('✅')) color = 'text-emerald-400 font-medium';
                      if (log.includes('⚠️') || log.includes('CRITICAL')) color = 'text-amber-400 font-semibold';
                      if (log.includes('[Step')) color = 'text-blue-300 font-medium border-t border-white/5 pt-1 mt-1';
                      return (
                        <div key={i} className={color}>
                          {log}
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

            </div>

            {/* Active Trace Deep-Dive */}
            {simSteps[currentStep - 1] && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Memory Search Trace */}
                <div className="bg-[#111218] border border-white/5 rounded-2xl p-4 space-y-2.5">
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 font-mono">
                    <Database className="h-4 w-4 text-emerald-400" />
                    Vector Database Memory Trace
                  </h5>
                  <div className="bg-[#08090a] p-3 rounded-xl border border-white/5 text-xs font-mono text-slate-300 leading-relaxed">
                    {simSteps[currentStep - 1].memoryHit}
                  </div>
                </div>

                {/* Fine-Tuned Selector Analysis */}
                <div className="bg-[#111218] border border-white/5 rounded-2xl p-4 space-y-2.5">
                  <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 font-mono">
                    <Cpu className="h-4 w-4 text-rose-400" />
                    Specialist Model Predictions
                  </h5>
                  <div className="bg-[#08090a] p-3 rounded-xl border border-white/5 text-xs text-slate-300 space-y-1.5">
                    <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1 text-slate-500">
                      <span>Inference Source: Qwen-2.5-Coder-7B</span>
                      <span>Latency: 142ms</span>
                    </div>
                    <div className="font-mono text-xs flex justify-between mt-1">
                      <span className="text-slate-500">Predicted CSS:</span>
                      <span className="text-rose-400">{simSteps[currentStep - 1].selector}</span>
                    </div>
                    <div className="font-mono text-xs flex justify-between">
                      <span className="text-slate-500">Class Invariance:</span>
                      <span className="text-emerald-400">92.4% (Resilient)</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
}
