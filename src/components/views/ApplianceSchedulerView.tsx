import React, { useState } from 'react';
import { Clock, Zap, DollarSign, CheckCircle2, ArrowRight } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface ApplianceSchedulerViewProps {
  onOptimizeSchedule: (appliance: string, powerKw: number, durationHours: number) => any;
}

export const ApplianceSchedulerView: React.FC<ApplianceSchedulerViewProps> = ({ onOptimizeSchedule }) => {
  const [selectedAppliance, setSelectedAppliance] = useState('Washing Machine');
  const [powerKw, setPowerKw] = useState(1.8);
  const [durationHours, setDurationHours] = useState(2);
  const [result, setResult] = useState<any>(null);

  const appliances = [
    { name: 'Washing Machine', defaultPowerKw: 1.8, defaultDurationHours: 2 },
    { name: 'EV Charger', defaultPowerKw: 7.2, defaultDurationHours: 4 },
    { name: 'Heat Pump HVAC', defaultPowerKw: 3.5, defaultDurationHours: 3 },
    { name: 'Dishwasher', defaultPowerKw: 1.5, defaultDurationHours: 2 },
  ];

  const handleSelectAppliance = (app: typeof appliances[0]) => {
    setSelectedAppliance(app.name);
    setPowerKw(app.defaultPowerKw);
    setDurationHours(app.defaultDurationHours);
  };

  const handleCalculate = () => {
    const res = onOptimizeSchedule(selectedAppliance, powerKw, durationHours);
    setResult(res);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Personalized Appliance Load Scheduler</h1>
            <SimulationBadge type="simulation" label="Solar Window Optimizer" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Automated load shifting to peak solar generation windows to minimize grid tariffs
          </p>
        </div>
      </div>

      {/* Appliance Preset Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {appliances.map((app) => (
          <button
            key={app.name}
            onClick={() => handleSelectAppliance(app)}
            className={`p-4 rounded-xl border text-left transition-all ${
              selectedAppliance === app.name
                ? 'bg-indigo-50 border-indigo-500 text-indigo-900 shadow-xs'
                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            <div className="font-extrabold text-xs truncate">{app.name}</div>
            <div className="text-[10px] text-slate-500 font-medium mt-1">{app.defaultPowerKw} kW | {app.defaultDurationHours} hrs</div>
          </button>
        ))}
      </div>

      {/* Inputs Form */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Schedule Parameters</h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="text-slate-700 font-bold">Appliance Name:</label>
            <input
              type="text"
              value={selectedAppliance}
              onChange={(e) => setSelectedAppliance(e.target.value)}
              className="mt-1 w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-slate-700 font-bold">Power Rating (kW):</label>
            <input
              type="number"
              step="0.1"
              value={powerKw}
              onChange={(e) => setPowerKw(parseFloat(e.target.value) || 0.1)}
              className="mt-1 w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-slate-700 font-bold">Duration (Hours):</label>
            <input
              type="number"
              min="1"
              max="12"
              value={durationHours}
              onChange={(e) => setDurationHours(parseInt(e.target.value) || 1)}
              className="mt-1 w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleCalculate}
          className="px-4 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all shadow-sm shadow-indigo-100 flex items-center gap-2"
        >
          <Clock className="h-4 w-4" />
          <span>Find Optimal Running Window</span>
        </button>
      </div>

      {/* Optimization Result Card */}
      {result && (
        <div className="p-6 rounded-2xl bg-white border border-indigo-200 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="text-sm font-bold text-indigo-700 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-indigo-600" />
              <span>Optimization Recommendation Complete</span>
            </h3>
            <SimulationBadge type="simulation" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Recommended Start Time</div>
              <div className="text-xl font-extrabold text-slate-900 mt-1">
                {result.optimalStartHour % 12 === 0 ? 12 : result.optimalStartHour % 12}:00 {result.optimalStartHour >= 12 ? 'PM' : 'AM'}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] text-slate-500 uppercase font-bold">Optimized Cycle Cost</div>
              <div className="text-xl font-extrabold text-emerald-600 mt-1">₹{result.optimizedCost}</div>
              <div className="text-[10px] text-slate-500 font-medium mt-0.5">vs Standard Peak ₹{result.standardCost}</div>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
              <div className="text-[10px] text-indigo-700 uppercase font-bold">Estimated Net Savings</div>
              <div className="text-2xl font-extrabold text-indigo-900 mt-1">₹{result.savingsAmount}</div>
              <div className="text-[10px] text-indigo-700 font-bold mt-0.5">({result.savingsPercentage}% Reduction)</div>
            </div>
          </div>

          <p className="text-xs text-slate-700 p-3.5 rounded-xl bg-slate-50 border border-slate-200 leading-normal font-medium">
            {result.reason}
          </p>
        </div>
      )}
    </div>
  );
};
