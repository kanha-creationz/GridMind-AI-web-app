import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit?: string;
  subtitle?: string;
  trend?: string;
  trendType?: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  isSimulated?: boolean;
  highlight?: boolean;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  unit,
  subtitle,
  trend,
  trendType = 'neutral',
  icon,
  isSimulated = true,
  highlight = false,
}) => {
  return (
    <div
      className={`relative p-5 rounded-2xl border transition-all duration-200 ${
        highlight
          ? 'bg-white border-indigo-200 shadow-md ring-1 ring-indigo-500/20'
          : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500">{title}</span>
        <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100 shadow-xs">{icon}</div>
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-2xl font-extrabold tracking-tight text-slate-900">{value}</span>
        {unit && <span className="text-sm font-semibold text-slate-500">{unit}</span>}
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
        {subtitle ? (
          <span className="text-slate-500 text-[11px] font-medium">{subtitle}</span>
        ) : trend ? (
          <span
            className={`font-semibold text-[11px] ${
              trendType === 'positive'
                ? 'text-indigo-600'
                : trendType === 'negative'
                ? 'text-amber-600'
                : 'text-slate-500'
            }`}
          >
            {trend}
          </span>
        ) : (
          <span />
        )}

        {isSimulated && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-slate-50 text-slate-500 border border-slate-200">
            Simulation
          </span>
        )}
      </div>
    </div>
  );
};
