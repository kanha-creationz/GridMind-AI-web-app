import React from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, ShieldAlert } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface AlertsViewProps {
  alerts: any[];
  onMarkRead: (alertId: string) => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ alerts, onMarkRead }) => {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Low-Latency Grid Alerts & Events</h1>
            <SimulationBadge type="simulation" label="Fog Node Threshold Triggers" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Real-time threshold triggers issued by Fog Node 2 edge processors (&lt;5ms edge response)
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {alerts.map((a) => {
          const isHigh = a.severity === 'high' || a.severity === 'critical';
          const isMedium = a.severity === 'medium';

          return (
            <div
              key={a.id}
              className={`p-6 rounded-2xl border transition-all ${
                isHigh
                  ? 'bg-amber-50/60 border-amber-200 shadow-xs'
                  : isMedium
                  ? 'bg-indigo-50/60 border-indigo-200 shadow-xs'
                  : 'bg-white border-slate-200 shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2.5 rounded-xl mt-0.5 ${
                      isHigh
                        ? 'bg-amber-100 text-amber-700 border border-amber-200'
                        : isMedium
                        ? 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                        : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900">{a.title}</h2>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-600">
                        {a.category}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 font-medium">{a.message}</p>
                    {a.actionableRecommendation && (
                      <div className="mt-3 p-3.5 rounded-xl bg-white border border-slate-200 text-xs text-indigo-800 font-semibold shadow-2xs">
                        💡 Actionable Recommendation: {a.actionableRecommendation}
                      </div>
                    )}
                  </div>
                </div>

                {!a.read && (
                  <button
                    onClick={() => onMarkRead(a.id)}
                    className="shrink-0 px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-bold text-white transition-all shadow-xs"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
