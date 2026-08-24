import React from 'react';
import { Play, Pause, FastForward, Sliders, Zap, AlertTriangle } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface HeaderProps {
  currentView: string;
  onSelectView: (view: string) => void;
  simulationRunning: boolean;
  onToggleSimulation: () => void;
  onAdvanceHour: () => void;
  unreadAlertsCount: number;
  onOpenUserInput: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onSelectView,
  simulationRunning,
  onToggleSimulation,
  onAdvanceHour,
  unreadAlertsCount,
  onOpenUserInput,
}) => {
  const navLinks = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'monitoring', label: 'Monitoring' },
    { id: 'solar', label: 'Solar & RE' },
    { id: 'forecasting', label: 'Forecasting' },
    { id: 'dynamic-pricing', label: 'Dynamic Pricing' },
    { id: 'clustering', label: 'Clustering' },
    { id: 'appliance-scheduler', label: 'Appliance Scheduler' },
    { id: 'ai-assistant', label: 'GridMind AI' },
    { id: 'alerts', label: 'Alerts' },
    { id: 'research-mode', label: 'Research Mode' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md px-4 lg:px-8 shadow-xs">
      <div className="flex h-16 items-center justify-between gap-4">
        {/* Zone 1: Brand Title */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-sm shadow-indigo-200">
              <Zap className="h-5 w-5 fill-white" />
            </div>
            <span
              onClick={() => onSelectView('dashboard')}
              className="text-xl font-bold tracking-tight text-slate-900 cursor-pointer whitespace-nowrap"
            >
              GRIDMIND<span className="text-indigo-600">.AI</span>
            </span>
          </div>
          <SimulationBadge type="simulation" label="LIVE SIMULATION" />
        </div>

        {/* Zone 2: Navigation Links */}
        <nav className="hidden xl:flex items-center gap-1.5 overflow-x-auto py-1 no-scrollbar">
          {navLinks.slice(0, 6).map((link) => {
            const isActive = currentView === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onSelectView(link.id)}
                className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          <button
            onClick={() => onSelectView('alerts')}
            className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
              currentView === 'alerts'
                ? 'bg-indigo-50 text-indigo-700 border border-indigo-100 shadow-xs'
                : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-600'
            }`}
          >
            Alerts
            {unreadAlertsCount > 0 && (
              <span className="ml-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white shadow-xs">
                {unreadAlertsCount}
              </span>
            )}
          </button>
        </nav>

        {/* Zone 3: Primary Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="hidden sm:flex items-center gap-1 bg-slate-50 rounded-lg p-1 border border-slate-200">
            <button
              onClick={onToggleSimulation}
              title={simulationRunning ? 'Pause Simulation' : 'Start Simulation'}
              className="p-1.5 rounded hover:bg-white text-slate-600 transition-colors shadow-xs"
            >
              {simulationRunning ? (
                <Pause className="h-4 w-4 text-indigo-600 fill-indigo-600" />
              ) : (
                <Play className="h-4 w-4 text-slate-500 fill-slate-500" />
              )}
            </button>
            <button
              onClick={onAdvanceHour}
              title="Advance Simulation Clock +1 Hour"
              className="p-1.5 rounded hover:bg-white text-slate-600 transition-colors shadow-xs"
            >
              <FastForward className="h-4 w-4 text-indigo-600" />
            </button>
          </div>

          <button
            onClick={onOpenUserInput}
            className="flex items-center gap-2 whitespace-nowrap rounded-lg bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-bold text-white transition-all shadow-md shadow-indigo-100"
          >
            <Sliders className="h-3.5 w-3.5" />
            <span>Energy Calculator</span>
          </button>
        </div>
      </div>
    </header>
  );
};
