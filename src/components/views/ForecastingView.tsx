import React, { useState } from 'react';
import { TrendingUp, Cpu, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { SimulationBadge } from '../common/SimulationBadge';

interface ForecastingViewProps {
  activeModelId: string;
  onSelectModel: (modelId: 'arx-wma' | 'ann' | 'lstm' | 'gru' | 'xgboost') => void;
  benchmarks: any[];
  forecastData: any[];
}

export const ForecastingView: React.FC<ForecastingViewProps> = ({
  activeModelId,
  onSelectModel,
  benchmarks,
  forecastData,
}) => {
  const [selectedModel, setSelectedModel] = useState<string>(activeModelId);

  const handleModelChange = (id: 'arx-wma' | 'ann' | 'lstm' | 'gru' | 'xgboost') => {
    setSelectedModel(id);
    onSelectModel(id);
  };

  const chartData = forecastData.map((item) => ({
    time: `${item.hour % 12 === 0 ? 12 : item.hour % 12} ${item.hour >= 12 ? 'PM' : 'AM'}`,
    grossDemand: item.grossDemandKwh,
    solarGen: item.solarGenKwh,
    netDemand: item.netDemandKwh,
  }));

  const currentBenchmark = benchmarks.find((b) => b.id === selectedModel) || benchmarks[0];

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Load & Net Demand Forecasting Engine</h1>
            <SimulationBadge type="research" label="Research Benchmarked" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Predictive modeling with ARX-WMA, ANN, LSTM, GRU, and XGBoost machine learning algorithms
          </p>
        </div>
      </div>

      {/* Model Selector Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {benchmarks.map((m) => {
          const isSelected = selectedModel === m.id;
          return (
            <button
              key={m.id}
              onClick={() => handleModelChange(m.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-sm'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-xs tracking-wide uppercase">{m.name}</span>
                {isSelected && <CheckCircle2 className="h-4 w-4 text-indigo-600" />}
              </div>
              <div className="mt-2 text-[11px] font-mono font-bold text-indigo-700">NRMSE: {m.nrmse}</div>
              <div className="text-[10px] text-slate-500 font-medium">MAE: {m.maeWh} Wh</div>
            </button>
          );
        })}
      </div>

      {/* Active Model Benchmark Details */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">{currentBenchmark.fullName}</h2>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">{currentBenchmark.description}</p>
          </div>
          <SimulationBadge type="research" label="Research Paper Evaluation" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">NRMSE Error</div>
            <div className="text-lg font-bold text-indigo-700 font-mono mt-1">{currentBenchmark.nrmse}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">MAE Accuracy</div>
            <div className="text-lg font-bold text-slate-900 font-mono mt-1">{currentBenchmark.maeWh} Wh</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">sMAPE Error</div>
            <div className="text-lg font-bold text-amber-600 font-mono mt-1">{currentBenchmark.smapePercent}%</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Inference Latency</div>
            <div className="text-lg font-bold text-indigo-600 font-mono mt-1">{currentBenchmark.latencyMs} ms</div>
          </div>
        </div>
      </div>

      {/* 24-Hour Forecast Curve */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <h3 className="text-sm font-bold text-slate-900 mb-4">
          24-Hour Forecasted Load & Net Demand ({currentBenchmark.name})
        </h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
              <Line type="monotone" dataKey="grossDemand" name="Forecast Gross Load (kWh)" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="solarGen" name="Forecast Solar Gen (kWh)" stroke="#10b981" strokeWidth={2} />
              <Line type="monotone" dataKey="netDemand" name="Forecast Net Demand (kWh)" stroke="#4f46e5" strokeWidth={2.5} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Complete Paper Model Comparison Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900">
          Research Paper Evaluation Matrix (Exact Results)
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200 font-bold">
              <tr>
                <th className="py-3 px-3">Algorithm</th>
                <th className="py-3 px-3">NRMSE</th>
                <th className="py-3 px-3">MAE (Wh)</th>
                <th className="py-3 px-3">sMAPE (%)</th>
                <th className="py-3 px-3">Latency (ms)</th>
                <th className="py-3 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {benchmarks.map((b) => (
                <tr key={b.id} className={b.id === selectedModel ? 'bg-indigo-50/60 font-bold text-indigo-900' : 'hover:bg-slate-50'}>
                  <td className="py-3 px-3 font-semibold text-slate-900">{b.fullName} ({b.name})</td>
                  <td className="py-3 px-3 font-mono font-bold text-indigo-700">{b.nrmse}</td>
                  <td className="py-3 px-3 font-mono">{b.maeWh}</td>
                  <td className="py-3 px-3 font-mono">{b.smapePercent}%</td>
                  <td className="py-3 px-3 font-mono">{b.latencyMs} ms</td>
                  <td className="py-3 px-3">
                    <SimulationBadge type="research" label="Paper Verified" />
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
