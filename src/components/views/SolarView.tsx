import React from 'react';
import { Sun, Zap, ArrowRight, ShieldCheck, BatteryCharging } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { SimulationBadge } from '../common/SimulationBadge';

interface SolarViewProps {
  currentReading: any;
  history24h: any[];
}

export const SolarView: React.FC<SolarViewProps> = ({ currentReading, history24h }) => {
  const chartData = history24h.map((item) => ({
    time: `${item.hour % 12 === 0 ? 12 : item.hour % 12} ${item.hour >= 12 ? 'PM' : 'AM'}`,
    solarGen: item.solarGenKwh,
    irradiance: item.solarIrradianceWm2,
  }));

  const solarGen = currentReading?.solarGenKwh || 5.18;
  const grossDemand = currentReading?.grossDemandKwh || 8.42;
  const netDemand = currentReading?.netDemandKwh || 3.24;
  const irradiance = currentReading?.solarIrradianceWm2 || 680;
  const penetrationPct = Math.min(100, Math.round((solarGen / Math.max(0.1, grossDemand)) * 100));

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Solar & Renewable Energy Intelligence</h1>
            <SimulationBadge type="simulation" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Rooftop solar PV generation, irradiance tracking, and Net Demand derivation
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 px-4 py-2.5 rounded-xl border border-slate-200">
          <Sun className="h-5 w-5 text-amber-500" />
          <div>
            <div className="text-[10px] text-slate-500 uppercase font-bold">Solar Irradiance</div>
            <div className="text-sm font-extrabold text-slate-900">{irradiance} W/m²</div>
          </div>
        </div>
      </div>

      {/* Visual Equation Card: DEMAND - SOLAR = NET DEMAND */}
      <div className="p-6 rounded-2xl bg-white border border-indigo-200 shadow-sm">
        <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-700 mb-4">
          Core Research Net Demand Equation
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 items-center gap-4 text-center">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-medium">Gross Demand</div>
            <div className="text-2xl font-extrabold text-amber-600 mt-1">{grossDemand} kWh</div>
          </div>

          <div className="text-xl font-bold text-slate-400">-</div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-xs text-slate-500 font-medium">Solar Generation</div>
            <div className="text-2xl font-extrabold text-emerald-600 mt-1">{solarGen} kWh</div>
          </div>

          <div className="text-xl font-bold text-slate-400">=</div>

          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
            <div className="text-xs text-indigo-700 font-bold">Net Grid Demand</div>
            <div className="text-2xl font-extrabold text-indigo-900 mt-1">{netDemand} kWh</div>
          </div>
        </div>
      </div>

      {/* Solar Generation Curve */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-4">
          24-Hour Solar PV Generation & Irradiance Curve
        </h2>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorSolarView" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="solarGen" name="Solar Gen (kWh)" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSolarView)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
