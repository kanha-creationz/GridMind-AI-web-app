import React from 'react';
import { Cpu, ArrowDown, ShieldCheck, Zap, Server } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface FogArchitectureViewProps {
  fogNodes: any[];
}

export const FogArchitectureView: React.FC<FogArchitectureViewProps> = ({ fogNodes }) => {
  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Fog / Edge Layer Network Architecture</h1>
            <SimulationBadge type="research" label="Sub-5ms Latency" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Hierarchical research architecture dividing smart grid compute into Data Edge, Fog Node, and Heavy Cloud
          </p>
        </div>
      </div>

      {/* 3-Tier Layer Diagram */}
      <div className="space-y-4">
        {/* Tier 3: Cloud Heavy Compute */}
        <div className="p-6 rounded-2xl bg-white border border-indigo-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
              Tier 3: Cloud / Heavy Computation Layer
            </span>
            <span className="text-[10px] font-mono text-slate-500 font-bold">Latency: ~12-15 ms</span>
          </div>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            Executes heavy Genetic Algorithm tariff optimization, multi-algorithm ML forecasting (LSTM, XGBoost), and K-Means consumer clustering.
          </p>
        </div>

        <div className="flex justify-center">
          <ArrowDown className="h-5 w-5 text-slate-400 animate-bounce" />
        </div>

        {/* Tier 2: Fog Nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fogNodes.map((node) => (
            <div key={node.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-900 uppercase">{node.name}</span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-bold">
                  {node.latencyMs} ms Latency
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">{node.role}</h3>
              <div className="space-y-1 text-xs text-slate-500 font-medium">
                <div>Active Features: <span className="text-slate-700 font-semibold">{node.activeFeatures.join(', ')}</span></div>
                <div>Telemetry Processed: <span className="text-slate-700 font-semibold">{node.processedCount.toLocaleString()} packets</span></div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <ArrowDown className="h-5 w-5 text-slate-400 animate-bounce" />
        </div>

        {/* Tier 1: Data Collection Edge Layer */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Tier 1: Data Collection Edge Layer
            </span>
            <span className="text-[10px] font-mono text-slate-500 font-bold">Sampling Rate: 1s</span>
          </div>
          <p className="text-xs text-slate-600 font-medium leading-relaxed">
            Rooftop Solar PV Sensors, Ambient Temperature Sensors, Solar Irradiance Pyranometers, and Smart Meters.
          </p>
        </div>
      </div>
    </div>
  );
};
