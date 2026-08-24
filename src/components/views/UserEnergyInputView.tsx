import React, { useState } from 'react';
import { Sliders, Zap, Sun, Thermometer, CheckCircle2, ArrowRight, Play } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface UserEnergyInputViewProps {
  onSubmitInput: (data: { grossDemand: number; solarGen: number; temperature: number; irradiance: number }) => Promise<any>;
  onSelectView: (view: string) => void;
}

export const UserEnergyInputView: React.FC<UserEnergyInputViewProps> = ({
  onSubmitInput,
  onSelectView,
}) => {
  const [grossDemand, setGrossDemand] = useState(8.4);
  const [solarGen, setSolarGen] = useState(5.1);
  const [temperature, setTemperature] = useState(31);
  const [irradiance, setIrradiance] = useState(650);
  const [homeType, setHomeType] = useState('Smart Solar Residential');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await onSubmitInput({
        grossDemand,
        solarGen,
        temperature,
        irradiance,
      });
      setResult(res);
    } catch (err) {
      console.error('Pipeline failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Custom Smart Grid Energy Calculator</h1>
            <SimulationBadge type="simulation" label="Pipeline Trigger" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Submit custom smart meter parameters to execute the complete automated GridMind pipeline
          </p>
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="text-slate-700 font-bold flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-amber-500" />
              <span>Daily Gross Consumption (kWh):</span>
            </label>
            <input
              type="number"
              step="0.1"
              value={grossDemand}
              onChange={(e) => setGrossDemand(parseFloat(e.target.value) || 0.1)}
              className="mt-1.5 w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold flex items-center gap-1.5">
              <Sun className="h-4 w-4 text-emerald-600" />
              <span>Rooftop Solar PV Generation (kWh):</span>
            </label>
            <input
              type="number"
              step="0.1"
              value={solarGen}
              onChange={(e) => setSolarGen(parseFloat(e.target.value) || 0)}
              className="mt-1.5 w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold flex items-center gap-1.5">
              <Thermometer className="h-4 w-4 text-rose-500" />
              <span>Ambient Temperature (°C):</span>
            </label>
            <input
              type="number"
              value={temperature}
              onChange={(e) => setTemperature(parseFloat(e.target.value) || 20)}
              className="mt-1.5 w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold flex items-center gap-1.5">
              <Sun className="h-4 w-4 text-amber-500" />
              <span>Solar Irradiance Level (W/m²):</span>
            </label>
            <input
              type="number"
              value={irradiance}
              onChange={(e) => setIrradiance(parseFloat(e.target.value) || 0)}
              className="mt-1.5 w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 shadow-sm shadow-indigo-100"
        >
          <Play className="h-4 w-4 fill-white" />
          <span>{loading ? 'Executing Automated GridMind Pipeline...' : 'Execute Automated Pipeline'}</span>
        </button>
      </form>

      {/* Pipeline Output Result */}
      {result && (
        <div className="p-6 rounded-2xl bg-white border border-indigo-200 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-indigo-700 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-indigo-600" />
              <span>Pipeline Execution Complete</span>
            </h2>
            <SimulationBadge type="simulation" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Calculated Net Demand</div>
              <div className="text-lg font-extrabold text-indigo-700 mt-1">{result.input.netDemand} kWh</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Assigned Cluster</div>
              <div className="text-xs font-extrabold text-slate-900 mt-1 truncate">{result.assignedCluster.cluster.name}</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">GA Dynamic Rate</div>
              <div className="text-lg font-extrabold text-emerald-600 mt-1">₹{result.gaOptimization.bestIndividual.avgPrice}/kWh</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Pipeline Latency</div>
              <div className="text-lg font-extrabold text-amber-600 mt-1">{result.forecast.executionTimeMs} ms</div>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => onSelectView('dashboard')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm shadow-indigo-100"
            >
              <span>View Dashboard Update</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
