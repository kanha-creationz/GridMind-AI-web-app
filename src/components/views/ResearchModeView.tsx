import React from 'react';
import { BookOpen, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface ResearchModeViewProps {
  benchmarks: any[];
}

export const ResearchModeView: React.FC<ResearchModeViewProps> = ({ benchmarks }) => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <BookOpen className="h-6 w-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-slate-900">Research Paper Foundation & Mapping</h1>
              <SimulationBadge type="research" label="Academic Grounding" />
            </div>
            <p className="mt-1 text-xs text-indigo-700 font-bold">
              Title: "RE-Aware Personalized Dynamic Pricing Framework for Next Generation Smartgrid"
            </p>
          </div>
        </div>
      </div>

      {/* Abstract & Objectives */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <h2 className="text-sm font-bold text-slate-900">Research Abstract & Framework Objectives</h2>
        <p className="text-xs text-slate-600 font-medium leading-relaxed">
          The next-generation smart grid faces critical challenges balancing intermittent rooftop renewable energy (RE) generation with peak consumer demand profiles. This research introduces a <strong className="text-slate-900 font-bold">Renewable-Energy-Aware (RE-Aware) Personalized Dynamic Pricing Framework</strong> operating across a 3-tier Fog-Cloud architecture. The framework integrates Machine Learning load forecasting (ARX-WMA, ANN, LSTM, GRU, XGBoost), K-Means consumer segment clustering, and a Genetic Algorithm (GA) dynamic tariff optimizer utilizing a renewable relaxation factor ($\alpha$) to incentivize daytime load shifting and lower peak grid stress.
        </p>
      </div>

      {/* Core Formulas */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Core Mathematical Formulations</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-indigo-900">1. Net Demand Equation</div>
            <div className="font-mono text-slate-900 font-bold text-sm bg-white p-2 rounded-lg border border-slate-200 mt-1">
              NetDemand_t = max(0, GrossDemand_t - RenewableGen_t)
            </div>
            <p className="text-slate-500 font-medium text-[11px] mt-2">
              Determines net electricity required from the main utility grid after accounting for self-consumed rooftop solar.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
            <div className="font-bold text-indigo-900">2. GA Tariff Fitness Function</div>
            <div className="font-mono text-slate-900 font-bold text-[11px] bg-white p-2 rounded-lg border border-slate-200 mt-1">
              Fitness = w1·(Cost) + w2·(PAR) - w3·$\alpha$·(RE_Penetration)
            </div>
            <p className="text-slate-500 font-medium text-[11px] mt-2">
              Evaluates tariff schedules; penalizes peak demand while rewarding low tariffs during high solar availability.
            </p>
          </div>
        </div>
      </div>

      {/* Exact Research Benchmark Results Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-900">Exact Paper Model Comparison Results</h2>
          <SimulationBadge type="research" label="Strict Research Numbers" />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] border-b border-slate-200 font-bold">
              <tr>
                <th className="py-3 px-3">Model</th>
                <th className="py-3 px-3">NRMSE</th>
                <th className="py-3 px-3">MAE (Wh)</th>
                <th className="py-3 px-3">sMAPE (%)</th>
                <th className="py-3 px-3">Latency (ms)</th>
                <th className="py-3 px-3">Classification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700 font-mono">
              {benchmarks.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50">
                  <td className="py-3 px-3 font-sans font-bold text-slate-900">{b.name}</td>
                  <td className="py-3 px-3 font-extrabold text-emerald-600">{b.nrmse}</td>
                  <td className="py-3 px-3 font-medium">{b.maeWh}</td>
                  <td className="py-3 px-3 font-medium">{b.smapePercent}%</td>
                  <td className="py-3 px-3 text-indigo-700 font-bold">{b.latencyMs} ms</td>
                  <td className="py-3 px-3 font-sans">
                    <SimulationBadge type="research" label="Research Paper Result" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
