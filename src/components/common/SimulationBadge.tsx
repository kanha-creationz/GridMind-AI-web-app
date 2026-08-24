import React from 'react';

interface SimulationBadgeProps {
  type?: 'simulation' | 'research' | 'verified';
  label?: string;
}

export const SimulationBadge: React.FC<SimulationBadgeProps> = ({ type = 'simulation', label }) => {
  if (type === 'research') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
        {label || 'Research Result'}
      </span>
    );
  }

  if (type === 'verified') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
        {label || 'Verified Block'}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-slate-100 text-slate-700 border border-slate-200">
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
      {label || 'Prototype Simulation'}
    </span>
  );
};
