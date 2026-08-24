import React, { useState } from 'react';
import { DollarSign, Sliders, Zap, CheckCircle2, TrendingDown, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { SimulationBadge } from '../common/SimulationBadge';

interface DynamicPricingViewProps {
  gaOptimization: any;
  onRunGa: (params?: any) => void;
}

export const DynamicPricingView: React.FC<DynamicPricingViewProps> = ({ gaOptimization, onRunGa }) => {
  const [wholesaleCost, setWholesaleCost] = useState(2.50);
  const [maxRetailPrice, setMaxRetailPrice] = useState(8.50);
  const [relaxationAlpha, setRelaxationAlpha] = useState(0.35);

  const optimization = gaOptimization || {
    bestIndividual: { fitness: 842.5, avgPrice: 3.82, peakDemandReductionPct: 18.6 },
    history: [
      { generation: 1, bestFitness: 620, avgFitness: 450, bestAvgPrice: 4.8 },
      { generation: 10, bestFitness: 780, avgFitness: 680, bestAvgPrice: 4.1 },
      { generation: 20, bestFitness: 820, avgFitness: 790, bestAvgPrice: 3.9 },
      { generation: 30, bestFitness: 842.5, avgFitness: 830, bestAvgPrice: 3.82 },
    ],
    optimized24hSchedule: Array.from({ length: 24 }).map((_, h) => ({
      hour: h,
      tariffRs: Number((3.2 + Math.sin((h / 24) * 2 * Math.PI) * 1.5).toFixed(2)),
      netDemandKwh: 3.5,
      solarKwh: 2.0,
      incentiveLabel: h >= 11 && h <= 14 ? 'HIGH SOLAR DISCOUNT' : h >= 18 && h <= 21 ? 'PEAK SURCHARGE' : 'STANDARD TARIFF',
    })),
    totalSavingsPct: 22.4,
    executionTimeMs: 12.4,
  };

  const scheduleData = optimization.optimized24hSchedule.map((s: any) => ({
    time: `${s.hour % 12 === 0 ? 12 : s.hour % 12} ${s.hour >= 12 ? 'PM' : 'AM'}`,
    tariff: s.tariffRs,
    netDemand: s.netDemandKwh,
    solar: s.solarKwh,
  }));

  const handleApplyParams = () => {
    onRunGa({
      wholesaleCostRs: wholesaleCost,
      maxRetailPriceRs: maxRetailPrice,
      renewableRelaxationFactorAlpha: relaxationAlpha,
    });
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Genetic Algorithm (GA) Dynamic Pricing Engine</h1>
            <SimulationBadge type="simulation" label="GA Tariff Engine" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Personalized dynamic tariff optimization incorporating renewable relaxation factor ($\alpha$) and consumer fairness
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleApplyParams}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all shadow-sm shadow-indigo-100"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Re-Run GA Optimization</span>
          </button>
        </div>
      </div>

      {/* GA Parameters & Result Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <Sliders className="h-4 w-4 text-indigo-600" />
            <span>GA Optimization Parameters</span>
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-700 font-bold mb-1.5">
                <span>Wholesale Generation Cost:</span>
                <span className="text-indigo-700">₹{wholesaleCost.toFixed(2)}/kWh</span>
              </div>
              <input
                type="range"
                min="1.50"
                max="4.00"
                step="0.10"
                value={wholesaleCost}
                onChange={(e) => setWholesaleCost(parseFloat(e.target.value))}
                className="w-full accent-indigo-600 bg-slate-100 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-bold mb-1.5">
                <span>Max Retail Tariff Cap (MRP):</span>
                <span className="text-amber-600">₹{maxRetailPrice.toFixed(2)}/kWh</span>
              </div>
              <input
                type="range"
                min="6.00"
                max="12.00"
                step="0.25"
                value={maxRetailPrice}
                onChange={(e) => setMaxRetailPrice(parseFloat(e.target.value))}
                className="w-full accent-amber-500 bg-slate-100 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-slate-700 font-bold mb-1.5">
                <span>RE Relaxation Factor ($\alpha$):</span>
                <span className="text-emerald-700">{relaxationAlpha.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min="0.10"
                max="0.80"
                step="0.05"
                value={relaxationAlpha}
                onChange={(e) => setRelaxationAlpha(parseFloat(e.target.value))}
                className="w-full accent-emerald-600 bg-slate-100 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* GA Results */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm items-center">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">GA Best Fitness</div>
            <div className="text-xl font-extrabold text-indigo-700 mt-1">{optimization.bestIndividual.fitness}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Avg Dynamic Rate</div>
            <div className="text-xl font-extrabold text-slate-900 mt-1">₹{optimization.bestIndividual.avgPrice}/kWh</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Bill Savings</div>
            <div className="text-xl font-extrabold text-emerald-600 mt-1">{optimization.totalSavingsPct}%</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[10px] text-slate-500 uppercase font-bold">Peak Demand Cut</div>
            <div className="text-xl font-extrabold text-amber-600 mt-1">{optimization.peakReductionPct}%</div>
          </div>
        </div>
      </div>

      {/* 24-Hour Tariff Chart */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          Optimized 24-Hour Dynamic Tariff Schedule
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={scheduleData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="tariff" name="Tariff (₹/kWh)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Schedule Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <h3 className="text-sm font-bold text-slate-900">24-Hour Hourly Tariff Breakdown</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] border-b border-slate-200 font-bold">
              <tr>
                <th className="py-3 px-3">Hour Window</th>
                <th className="py-3 px-3">Net Demand (kWh)</th>
                <th className="py-3 px-3">Solar Gen (kWh)</th>
                <th className="py-3 px-3">Dynamic Tariff (₹/kWh)</th>
                <th className="py-3 px-3">Incentive Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {optimization.optimized24hSchedule.map((s: any) => (
                <tr key={s.hour} className={s.tariffRs <= 3.20 ? 'bg-emerald-50/50' : s.tariffRs >= 6.50 ? 'bg-amber-50/50' : 'hover:bg-slate-50'}>
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    {s.hour % 12 === 0 ? 12 : s.hour % 12}:00 {s.hour >= 12 ? 'PM' : 'AM'}
                  </td>
                  <td className="py-2.5 px-3 font-mono">{s.netDemandKwh}</td>
                  <td className="py-2.5 px-3 font-mono">{s.solarKwh}</td>
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-900">₹{s.tariffRs}</td>
                  <td className="py-2.5 px-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        s.tariffRs <= 3.20
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : s.tariffRs >= 6.50
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}
                    >
                      {s.incentiveLabel}
                    </span>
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
