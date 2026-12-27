import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  Brain, 
  Database, 
  Cpu, 
  ShieldCheck, 
  Wrench, 
  Layers, 
  ArrowRight,
  TrendingUp,
  Award,
  BookOpen
} from 'lucide-react';

interface ArchitectureNode {
  id: string;
  title: string;
  role: string;
  icon: any;
  color: string;
  description: string;
  timeline: string;
  viralityFactor: string;
  interviewTip: string;
  techStack: string[];
}

export default function ArchitectureDiagram() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('agent_brain');

  const nodes: ArchitectureNode[] = [
    {
      id: 'multimodal_ingestion',
      title: 'Multimodal Ingestion Engine',
      role: 'Headless Browser Sandbox & Vision Encoder',
      icon: Eye,
      color: 'from-blue-500 to-indigo-600',
      description: 'Spins up a sandboxed Chrome instance via Playwright/Puppeteer. Automatically takes screenshots and parses DOM state trees concurrently, aligning physical bounding boxes of HTML elements with screen coordinate grids.',
      timeline: 'Week 1-2: Core Playwright setup, element coordinate mapping, and base screenshot alignment helper.',
      viralityFactor: 'Open-source developers love plug-and-play visual testing. Giving them a simple API to extract annotated interactive maps from any webpage is highly shareable.',
      interviewTip: 'Explain how you resolved coordinate scaling offsets (retina screen multiplier) and element occlusion (checking document.elementFromPoint) when verifying selector clickability.',
      techStack: ['Playwright', 'Puppeteer', 'TypeScript', 'Node.js', 'Sharp']
    },
    {
      id: 'agent_brain',
      title: 'Orchestrator & Action Planner',
      role: 'Gemini 3.5 Flash / Pro Planner Loop',
      icon: Brain,
      color: 'from-purple-500 to-fuchsia-600',
      description: 'The master agent brain. Accepts the target user goal (e.g., "sign up and verify cart checkout"), analyzes the current state against memory, plans the next 3 steps, and predicts appropriate structural inputs.',
      timeline: 'Week 3-4: Agent chain-of-thought planning loop, tool definitions, and system instructions.',
      viralityFactor: 'Agentic AI is at the peak of GitHub trends. Showing a fully autonomous terminal-visual loop that "thinks" out loud on screen makes for outstanding demo GIFs/videos.',
      interviewTip: 'Discuss your use of Gemini 3.5 Flash with structured response schemas (responseMimeType: JSON) to enforce schema compliance, minimizing execution failures.',
      techStack: ['Gemini 3.5 Flash', '@google/genai', 'JSON Schema', 'LangChain-like Router']
    },
    {
      id: 'memory_engine',
      title: 'Memory & State-Graph Store',
      role: 'Vector Database & Graph Network',
      icon: Database,
      color: 'from-emerald-500 to-teal-600',
      description: 'Combines semantic visual vector search with classic Directed Acyclic Graph (DAG) state transitions. Visual screenshots are embedded via an image model and stored in ChromaDB, enabling the agent to recognize "login screen" or "checkout success" even if colors or headers have changed.',
      timeline: 'Week 5-6: ChromaDB local integration, sentence-transformers for text embeddings, and state similarity threshold tuning.',
      viralityFactor: 'Provides true long-term memory for browser agents, solving the "stuck in infinite redirects" loop common in other open-source browser bots.',
      interviewTip: 'Detail the distance metric choice (Cosine Similarity vs. L2) and how you design the state visual hash algorithm to index page states without heavy computation.',
      techStack: ['ChromaDB', 'Sentence-Transformers', 'NetworkX', 'SQLite', 'Cosine Similarity']
    },
    {
      id: 'selector_model',
      title: 'Local Specialist Model',
      role: 'Fine-tuned Qwen-2.5-Coder-7B',
      icon: Cpu,
      color: 'from-rose-500 to-pink-600',
      description: 'While Gemini handles global orchestration, this locally running small model acts as a precision micro-actor. It is fine-tuned to map messy, obfuscated production DOM trees (like React/Webpack build classes) into highly stable, resilient CSS selector paths.',
      timeline: 'Week 7-8: Collect DOM-Selector SFT training data, configure Unsloth, and fine-tune a LoRA adapter.',
      viralityFactor: 'GitHub stars rocket when you show a model fine-tuned on real-world edge cases. Fine-tuning is a highly sought-after ML engineering skill.',
      interviewTip: 'Focus on how fine-tuning a small model (7B/3B) locally reduces inference latency from 2500ms (cloud LLM) to 120ms, and preserves 100% data privacy for test suites.',
      techStack: ['PyTorch', 'HuggingFace PEFT', 'Unsloth', 'QLoRA', 'Qwen-2.5-Coder']
    },
    {
      id: 'self_healing',
      title: 'Self-Healing & Training Loop',
      role: 'Synthetic Trace Generator & Local SFT Booster',
      icon: Wrench,
      color: 'from-amber-500 to-orange-600',
      description: 'When the specialist model predicts a selector that fails to click (element shifted or ID regenerated), this loop activates. It synthesizes alternative paths, tests them, collects the positive reinforcement path, packages it as an SFT training sample, and appends it to the fine-tuning pool.',
      timeline: 'Week 9-10: SFT dataset formatting, reinforcement log capture, and dynamic model weight merging.',
      viralityFactor: 'Self-healing code is the ultimate developer dream. A framework that learns from its own interaction mistakes is a magnet for open-source contributors.',
      interviewTip: 'Explain your SFT dataset synthesis template, and how you prevent model over-fitting or catastrophic forgetting of general HTML parsing during custom training.',
      techStack: ['LoRA Weight Merging', 'Synthetic DOM Generators', 'Reinforcement Learning from Task Feedback']
    },
    {
      id: 'benchmark_suite',
      title: 'Continuous Evaluation Benchmark',
      role: 'Automated Regression & Coverage Tracker',
      icon: ShieldCheck,
      color: 'from-cyan-500 to-sky-600',
      description: 'Continuous evaluation metric panel. Runs regression suites across popular mock applications (e.g., TodoMVC, HackerNews, standard Stripe carts) and returns structured performance scorecards (success rate, node coverage, self-healing speed).',
      timeline: 'Week 11-12: Target app integration, CI/CD pipeline template, and markdown metric reporter.',
      viralityFactor: 'Open-source projects succeed when they back up claims with solid, reproducible numbers. An integrated evaluation suite acts as a trustworthy badge of honor.',
      interviewTip: 'Describe how you built a deterministic regression benchmark using static mock app servers, ensuring that agent planning updates do not degrade locator accuracy.',
      techStack: ['GitHub Actions', 'Jest', 'HuggingFace LightEval', 'Mock-Service-Worker']
    }
  ];

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];

  return (
    <div id="architecture-diagram-section" className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-3">
          <Layers className="h-6 w-6 text-blue-400" />
          AetherDev Architecture & Flow Blueprint
        </h2>
        <p className="mt-2 text-slate-500 text-sm max-w-3xl">
          Click on any architectural block to inspect its technical details, development roadmap, and high-impact strategies to ace tech interviews or maximize GitHub virality.
        </p>
      </div>

      {/* Visual Pipeline Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        
        {/* Connection arrows for screen width larger than mobile */}
        <div className="hidden md:block absolute top-[50%] left-[30%] right-[30%] -z-10 h-0.5 border-t border-dashed border-white/5 pointer-events-none" />

        {/* Column 1: Ingestion & Planning */}
        <div className="space-y-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 px-1 font-mono">Phase 1: Ingest & Plan</div>
          
          <div className="space-y-4">
            {nodes.slice(0, 2).map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  id={`node-btn-${node.id}`}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    isSelected 
                      ? 'bg-[#111218] border-blue-500/40 shadow-lg shadow-blue-500/5' 
                      : 'bg-[#111218]/60 border-white/5 hover:border-white/10 hover:bg-[#111218]/90'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${node.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                        {node.title}
                        {isSelected && <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{node.role}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 2: Memory & Local Actor */}
        <div className="space-y-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 px-1 font-mono">Phase 2: Remember & Execute</div>
          
          <div className="space-y-4">
            {nodes.slice(2, 4).map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  id={`node-btn-${node.id}`}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    isSelected 
                      ? 'bg-[#111218] border-blue-500/40 shadow-lg shadow-blue-500/5' 
                      : 'bg-[#111218]/60 border-white/5 hover:border-white/10 hover:bg-[#111218]/90'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${node.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                        {node.title}
                        {isSelected && <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{node.role}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Column 3: Self-Healing & Eval */}
        <div className="space-y-4">
          <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500 px-1 font-mono">Phase 3: Heal & Benchmark</div>
          
          <div className="space-y-4">
            {nodes.slice(4, 6).map((node) => {
              const Icon = node.icon;
              const isSelected = selectedNodeId === node.id;
              return (
                <button
                  key={node.id}
                  id={`node-btn-${node.id}`}
                  onClick={() => setSelectedNodeId(node.id)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                    isSelected 
                      ? 'bg-[#111218] border-blue-500/40 shadow-lg shadow-blue-500/5' 
                      : 'bg-[#111218]/60 border-white/5 hover:border-white/10 hover:bg-[#111218]/90'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${node.color} text-white`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
                        {node.title}
                        {isSelected && <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />}
                      </h4>
                      <p className="text-xs text-slate-400 mt-1 line-clamp-2">{node.role}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Dynamic Detail Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedNode.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.2 }}
          className="bg-[#111218] border border-white/5 rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/5 bg-[#08090a]/50 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`p-4 rounded-xl bg-gradient-to-br ${selectedNode.color} text-white shadow-lg`}>
                <selectedNode.icon className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest">{selectedNode.role}</span>
                <h3 className="text-xl font-bold text-white mt-0.5">{selectedNode.title}</h3>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {selectedNode.techStack.map((tech) => (
                <span key={tech} className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-white/5 text-slate-300 border border-white/10">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Body Panels */}
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Core Description & Implementation */}
            <div className="md:col-span-2 space-y-5">
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2 mb-2">
                  <Layers className="h-3.5 w-3.5 text-slate-400" />
                  Core Subsystem Purpose
                </h5>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {selectedNode.description}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#08090a]/50 border border-white/5">
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-2">
                  <BookOpen className="h-3.5 w-3.5 text-blue-400" />
                  3-Month Roadmap Goal ({selectedNode.timeline.split(':')[0]})
                </h5>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {selectedNode.timeline.split(':').slice(1).join(':').trim()}
                </p>
              </div>
            </div>

            {/* Virality & Interview Strategy */}
            <div className="space-y-5 border-t md:border-t-0 md:border-l border-white/5 pt-5 md:pt-0 md:pl-6">
              <div>
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 flex items-center gap-2 mb-2">
                  <TrendingUp className="h-3.5 w-3.5" />
                  GitHub Virality Trigger
                </h5>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {selectedNode.viralityFactor}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-blue-500/5 border border-blue-500/15">
                <h5 className="text-[10px] font-bold uppercase tracking-widest text-blue-400 flex items-center gap-2 mb-2">
                  <Award className="h-3.5 w-3.5 text-blue-400" />
                  Interview Pivot Strategy
                </h5>
                <p className="text-slate-300 text-xs leading-relaxed font-sans">
                  {selectedNode.interviewTip}
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
