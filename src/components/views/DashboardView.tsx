import React from 'react';
import {
  DollarSign,
  Zap,
  Sun,
  TrendingDown,
  Clock,
  PieChart,
  Bot,
  AlertTriangle,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { StatCard } from '../common/StatCard';
import { SimulationBadge } from '../common/SimulationBadge';

interface DashboardViewProps {
  currentReading: any;
  history24h: any[];
  userProfile: any;
  onSelectView: (view: string) => void;
  onOpenUserInput: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentReading,
  history24h,
  userProfile,
  onSelectView,
  onOpenUserInput,
}) => {
  const chartData = history24h.map((item) => ({
    time: `${item.hour % 12 === 0 ? 12 : item.hour % 12} ${item.hour >= 12 ? 'PM' : 'AM'}`,
    grossDemand: item.grossDemandKwh,
    solarGen: item.solarGenKwh,
    netDemand: item.netDemandKwh,
    tariff: item.pricePerKwh,
  }));

  const latestReading = currentReading || {
    grossDemandKwh: 8.42,
    solarGenKwh: 5.18,
    netDemandKwh: 3.24,
    pricePerKwh: 4.26,
    solarIrradianceWm2: 680,
  };

  return (
    <div className="space-y-6">
      {/* Executive Welcome & Mode Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900">Smart Grid Energy Command Center</h1>
            <SimulationBadge type="simulation" label="PROTOTYPE SIMULATION" />
          </div>
          <p className="mt-1 text-xs text-slate-500 font-medium">
            Research Architecture: <span className="text-slate-800 font-semibold">RE-Aware Personalized Dynamic Pricing Framework</span>
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenUserInput}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 border border-slate-200 transition-all"
          >
            Run Custom Energy Pipeline
          </button>
          <button
            onClick={() => onSelectView('ai-assistant')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all shadow-sm shadow-indigo-100"
          >
            <Bot className="h-4 w-4" />
            <span>Ask GridMind AI</span>
          </button>
        </div>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Current Dynamic Price"
          value={`₹${latestReading.pricePerKwh}`}
          unit="/ kWh"
          subtitle={latestReading.pricePerKwh <= 3.5 ? 'High Solar Discount Applied' : 'Standard Rate'}
          trend="Genetic Algorithm Optimized"
          trendType="positive"
          icon={<DollarSign className="h-5 w-5" />}
          highlight={true}
        />
        <StatCard
          title="Gross Load Consumption"
          value={latestReading.grossDemandKwh}
          unit="kWh"
          subtitle="Instantaneous Total Demand"
          icon={<Zap className="h-5 w-5" />}
        />
        <StatCard
          title="Solar PV Generation"
          value={latestReading.solarGenKwh}
          unit="kWh"
          subtitle={`Irradiance: ${latestReading.solarIrradianceWm2 || 680} W/m²`}
          trend={`${Math.round((latestReading.solarGenKwh / Math.max(0.1, latestReading.grossDemandKwh)) * 100)}% Self-Coverage`}
          trendType="positive"
          icon={<Sun className="h-5 w-5 text-amber-500" />}
        />
        <StatCard
          title="Net Grid Demand"
          value={latestReading.netDemandKwh}
          unit="kWh"
          subtitle="Equation: Demand - Solar = Net"
          trend="Grid Reliance Offset"
          trendType="neutral"
          icon={<TrendingDown className="h-5 w-5 text-indigo-600" />}
        />
      </div>

      {/* Main Real-time Energy Chart & Tariff Curve */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold tracking-tight text-slate-900">
                  24-Hour Diurnal Load vs Solar Generation & Net Demand
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Real-time edge telemetry processed via Fog Node 1 & Fog Node 2
                </p>
              </div>
              <SimulationBadge type="simulation" />
            </div>

            <div className="h-72 mt-6">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorGross" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorSolar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorNet" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="grossDemand" name="Gross Demand (kWh)" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#colorGross)" />
                  <Area type="monotone" dataKey="solarGen" name="Solar Gen (kWh)" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSolar)" />
                  <Area type="monotone" dataKey="netDemand" name="Net Demand (kWh)" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorNet)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="flex items-center justify-around pt-4 mt-2 border-t border-slate-100 text-xs text-slate-600 font-medium">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-amber-500" />
              <span>Gross Load</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-emerald-500" />
              <span>Solar PV Generation</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded bg-indigo-600" />
              <span>Net Demand (Grid Load)</span>
            </div>
          </div>
        </div>

        {/* Tariff Curve & Recommendations */}
        <div className="space-y-6 flex flex-col">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex-1">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900">24-Hour GA Dynamic Tariff Curve</h3>
              <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100">
                GA Optimized
              </span>
            </div>

            <div className="h-44 mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData.slice(0, 12)} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
                  <XAxis dataKey="time" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '11px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="tariff" name="Tariff (₹/kWh)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="mt-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-indigo-700 flex items-center justify-between">
                <span>Recommended Window:</span>
                <span>11:00 AM - 2:00 PM</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">
                Tariff drops to <strong>₹2.80/kWh</strong> due to peak renewable availability. Save up to <strong>₹42.60</strong> on heavy loads.
              </p>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
                <PieChart className="h-4 w-4 text-indigo-600" />
                <span>Assigned Consumer Segment</span>
              </div>
              <button
                onClick={() => onSelectView('clustering')}
                className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1"
              >
                <span>View K-Means</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-800 font-bold">
              Cluster 2: Balanced Residential Prosumer
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              Euclidean Centroid Distance: 0.18 | Solar Penetration: 42%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
