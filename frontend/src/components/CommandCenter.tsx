import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from './ui/Card';
import { Activity, Cpu, Server, Network } from 'lucide-react';

interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  activeAgents: number;
  tokensProcessed: number;
  latencyMs: number;
}

export const CommandCenter: React.FC = () => {
  const [metrics, setMetrics] = useState<SystemMetrics>({
    cpuUsage: 45,
    memoryUsage: 62,
    activeAgents: 3,
    tokensProcessed: 125000,
    latencyMs: 120
  });

  useEffect(() => {
    // Simulate real-time metric updates
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpuUsage: Math.min(100, Math.max(0, prev.cpuUsage + (Math.random() * 10 - 5))),
        memoryUsage: Math.min(100, Math.max(0, prev.memoryUsage + (Math.random() * 4 - 2))),
        activeAgents: Math.floor(Math.random() * 3) + 2,
        tokensProcessed: prev.tokensProcessed + Math.floor(Math.random() * 500),
        latencyMs: Math.max(50, prev.latencyMs + (Math.random() * 20 - 10))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="command-center" className="py-24 relative overflow-hidden">
      {/* Background Tech Elements */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0iIzAwRTVGRiIvPjwvc3ZnPg==')]" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-between mb-12 border-b border-white/10 pb-6">
          <div>
            <h2 className="text-3xl font-bold flex items-center gap-3">
              <Activity className="text-accent animate-pulse" />
              AI Command <span className="text-gradient">Center</span>
            </h2>
            <p className="text-text-secondary mt-2 font-mono text-sm">System Diagnostics & Active Architecture</p>
          </div>
          <div className="hidden md:flex items-center gap-2">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
            </span>
            <span className="text-sm font-mono text-accent">SYSTEM ONLINE</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Metrics Column */}
          <div className="flex flex-col gap-6">
            <Card className="bg-card/80 border-l-4 border-l-accent p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-text-secondary font-mono">CPU Allocation</span>
                <Cpu className="text-accent w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{metrics.cpuUsage.toFixed(1)}%</div>
              <div className="w-full bg-background rounded-full h-2">
                <motion.div 
                  className="bg-accent h-2 rounded-full"
                  animate={{ width: `${metrics.cpuUsage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </Card>

            <Card className="bg-card/80 border-l-4 border-l-purple-500 p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm text-text-secondary font-mono">Memory Load</span>
                <Server className="text-purple-500 w-5 h-5" />
              </div>
              <div className="text-3xl font-bold text-white mb-2">{metrics.memoryUsage.toFixed(1)}%</div>
              <div className="w-full bg-background rounded-full h-2">
                <motion.div 
                  className="bg-purple-500 h-2 rounded-full"
                  animate={{ width: `${metrics.memoryUsage}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
               <Card className="bg-card/80 p-4 text-center">
                  <div className="text-text-secondary text-xs font-mono mb-2">LATENCY</div>
                  <div className="text-xl font-bold text-accent">{metrics.latencyMs.toFixed(0)}ms</div>
               </Card>
               <Card className="bg-card/80 p-4 text-center">
                  <div className="text-text-secondary text-xs font-mono mb-2">AGENTS</div>
                  <div className="text-xl font-bold text-accent">{metrics.activeAgents}</div>
               </Card>
            </div>
          </div>

          {/* Architecture Visualizer Column */}
          <div className="lg:col-span-2">
            <Card className="h-full bg-card/80 flex flex-col p-6 overflow-hidden relative">
              <div className="flex items-center gap-2 mb-6">
                <Network className="text-text-secondary w-5 h-5" />
                <h3 className="font-mono text-text-secondary text-sm">RAG Pipeline Topology</h3>
              </div>
              
              <div className="flex-1 relative flex items-center justify-center min-h-[300px]">
                {/* Visualizer Mockup - In a real app this would use a Canvas or SVG library */}
                <div className="absolute w-full h-full flex items-center justify-between px-8">
                  <motion.div className="w-16 h-16 rounded-lg border border-accent/50 bg-accent/10 flex items-center justify-center shadow-[0_0_15px_rgba(0,229,255,0.2)] z-10 relative">
                     <span className="text-xs font-mono">User</span>
                     <motion.div className="absolute right-[-60px] top-1/2 h-[2px] bg-accent" animate={{ width: [0, 60], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2 }} />
                  </motion.div>
                  
                  <motion.div className="w-20 h-20 rounded-full border border-purple-500/50 bg-purple-500/10 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.2)] z-10 relative">
                     <span className="text-xs font-mono text-center">Router<br/>Agent</span>
                     <motion.div className="absolute right-[-60px] top-1/4 h-[2px] bg-purple-500" animate={{ width: [0, 60], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.5 }} />
                     <motion.div className="absolute right-[-60px] bottom-1/4 h-[2px] bg-purple-500" animate={{ width: [0, 60], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 0.8 }} />
                  </motion.div>

                  <div className="flex flex-col gap-8 z-10 relative">
                    <motion.div className="w-24 h-16 rounded border border-blue-500/50 bg-blue-500/10 flex items-center justify-center">
                      <span className="text-xs font-mono text-center">Vector<br/>DB</span>
                      <motion.div className="absolute right-[-60px] top-1/2 h-[2px] bg-blue-500" animate={{ width: [0, 60], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1 }} />
                    </motion.div>
                    <motion.div className="w-24 h-16 rounded border border-green-500/50 bg-green-500/10 flex items-center justify-center">
                      <span className="text-xs font-mono text-center">Web<br/>Search</span>
                      <motion.div className="absolute right-[-60px] top-1/2 h-[2px] bg-green-500" animate={{ width: [0, 60], opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 2, delay: 1.3 }} />
                    </motion.div>
                  </div>

                  <motion.div className="w-20 h-20 rounded-lg border border-accent/50 bg-accent/20 flex items-center justify-center shadow-[0_0_25px_rgba(0,229,255,0.3)] z-10">
                     <span className="text-sm font-bold font-mono">LLM</span>
                  </motion.div>
                </div>

                {/* Simulated token stream */}
                <div className="absolute bottom-0 w-full text-xs font-mono text-text-secondary/50 overflow-hidden whitespace-nowrap">
                  <motion.div 
                    animate={{ x: [0, -1000] }} 
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                  >
                    01001000 01100101 01101100 01101100 01101111 00100000 01010111 01101111 01110010 01101100 01100100 {metrics.tokensProcessed} TOKENS 01010011 01011001 01010011 01010100 01000101 01001101
                  </motion.div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
