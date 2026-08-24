import React, { useState } from 'react';
import { PieChart, Users, CheckCircle2, ArrowRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { SimulationBadge } from '../common/SimulationBadge';

interface ClusteringViewProps {
  clusters: any[];
  elbowData: any[];
  onClassifyConsumer: (netDemand: number, solarGen: number) => any;
}

export const ClusteringView: React.FC<ClusteringViewProps> = ({
  clusters,
  elbowData,
  onClassifyConsumer,
}) => {
  const [testNetDemand, setTestNetDemand] = useState(3.2);
  const [testSolar, setTestSolar] = useState(5.1);
  const [testResult, setTestResult] = useState<any>(null);

  const handleClassify = () => {
    const res = onClassifyConsumer(testNetDemand, testSolar);
    setTestResult(res);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">K-Means Consumer Segmentation Engine</h1>
            <SimulationBadge type="research" label="Elbow Method K=3" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Unsupervised clustering based on Net Demand and Renewable Penetration profiles
          </p>
        </div>
      </div>

      {/* Cluster Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {clusters.map((c) => (
          <div key={c.id} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Cluster {c.id}</span>
              <span
                className="w-3 h-3 rounded-full ring-2 ring-slate-100"
                style={{ backgroundColor: c.color }}
              />
            </div>
            <h2 className="text-base font-extrabold text-slate-900">{c.name}</h2>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">{c.description}</p>

            <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-slate-500 text-[10px] font-bold uppercase">Avg Net Demand</span>
                <div className="font-extrabold text-slate-900 mt-0.5">{c.avgNetDemandKwh} kWh</div>
              </div>
              <div>
                <span className="text-slate-500 text-[10px] font-bold uppercase">Solar Coverage</span>
                <div className="font-extrabold text-emerald-600 mt-0.5">{c.solarPenetration}</div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Elbow Method Inertia Curve */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-1">
          Elbow Method Inertia (WCSS) Curve for Optimal K Selection
        </h2>
        <p className="text-xs text-slate-500 mb-4">
          Optimal elbow point observed at <strong className="text-indigo-600 font-bold">$K = 3$</strong> with minimal within-cluster variance.
        </p>

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={elbowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <XAxis dataKey="k" stroke="#94a3b8" fontSize={11} label={{ value: 'Number of Clusters (K)', position: 'insideBottom', offset: -5, fill: '#64748b', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', borderRadius: '0.75rem', fontSize: '12px', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="inertia" name="WCSS Inertia" stroke="#4f46e5" strokeWidth={3} dot={{ r: 6, fill: '#4f46e5' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Interactive Classifier Test Tool */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-bold text-slate-900">Test Consumer Cluster Classification</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-700 font-bold">Test Net Demand (kWh):</label>
            <input
              type="number"
              step="0.1"
              value={testNetDemand}
              onChange={(e) => setTestNetDemand(parseFloat(e.target.value) || 0)}
              className="mt-1 w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="text-xs text-slate-700 font-bold">Test Solar Gen (kWh):</label>
            <input
              type="number"
              step="0.1"
              value={testSolar}
              onChange={(e) => setTestSolar(parseFloat(e.target.value) || 0)}
              className="mt-1 w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={handleClassify}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-xs font-bold text-white transition-all shadow-sm shadow-indigo-100"
        >
          Classify Consumer Segment
        </button>

        {testResult && (
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-slate-800 space-y-1">
            <div className="font-bold text-indigo-900">Assigned: {testResult.cluster.name}</div>
            <div className="text-indigo-700 font-semibold">Match Confidence: {testResult.matchScorePercent}%</div>
            <div className="text-slate-600 leading-normal">{testResult.reason}</div>
          </div>
        )}
      </div>
    </div>
  );
};
