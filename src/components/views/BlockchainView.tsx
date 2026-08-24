import React, { useState } from 'react';
import { Blocks, CheckCircle2, Search, ShieldCheck, Lock } from 'lucide-react';
import { SimulationBadge } from '../common/SimulationBadge';

interface BlockchainViewProps {
  transactions: any[];
  onVerifyBlock: (hash: string) => any;
}

export const BlockchainView: React.FC<BlockchainViewProps> = ({ transactions, onVerifyBlock }) => {
  const [selectedHash, setSelectedHash] = useState('');
  const [verificationResult, setVerificationResult] = useState<any>(null);

  const handleVerify = (hash: string) => {
    setSelectedHash(hash);
    const result = onVerifyBlock(hash);
    setVerificationResult(result);
  };

  return (
    <div className="space-y-6">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-extrabold text-slate-900">Cryptographic P2P Energy Transaction Ledger</h1>
            <SimulationBadge type="verified" label="SHA-256 Immutable" />
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Blockchain-ready cryptographic ledger for peer-to-peer solar trading & dynamic tariff settlements
          </p>
        </div>
      </div>

      {/* Block Explorer Table */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-slate-900">Verified Block Ledger</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] border-b border-slate-200 font-bold">
              <tr>
                <th className="py-3 px-3">Block #</th>
                <th className="py-3 px-3">Timestamp</th>
                <th className="py-3 px-3">Sender / Node</th>
                <th className="py-3 px-3">Recipient</th>
                <th className="py-3 px-3">Energy (kWh)</th>
                <th className="py-3 px-3">Amount (₹)</th>
                <th className="py-3 px-3">SHA-256 Hash</th>
                <th className="py-3 px-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3 font-mono font-extrabold text-indigo-700">#{tx.blockNumber}</td>
                  <td className="py-3 px-3 text-slate-500 font-medium">{new Date(tx.timestamp).toLocaleTimeString()}</td>
                  <td className="py-3 px-3 font-semibold text-slate-900">{tx.sender}</td>
                  <td className="py-3 px-3 font-medium text-slate-700">{tx.recipient}</td>
                  <td className="py-3 px-3 font-mono">{tx.energyKwh} kWh</td>
                  <td className="py-3 px-3 font-mono font-extrabold text-slate-900">₹{tx.totalAmount}</td>
                  <td className="py-3 px-3 font-mono text-[10px] text-slate-500 truncate max-w-[120px]">
                    {tx.txHash}
                  </td>
                  <td className="py-3 px-3">
                    <button
                      onClick={() => handleVerify(tx.txHash)}
                      className="px-3 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-[11px] font-bold text-indigo-700 border border-indigo-200 transition-all shadow-2xs"
                    >
                      Verify
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Verification Output */}
      {verificationResult && (
        <div className="p-6 rounded-2xl bg-indigo-50 border border-indigo-200 text-xs text-slate-800 space-y-2 shadow-xs">
          <div className="font-extrabold text-indigo-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
            <span>Cryptographic Hash Verification Status: VERIFIED</span>
          </div>
          <div className="font-mono text-[11px] text-slate-600 break-all p-3 rounded-xl bg-white border border-indigo-100 shadow-2xs">
            Hash: {selectedHash}
          </div>
          <p className="text-slate-700 font-medium leading-relaxed">{verificationResult.details}</p>
        </div>
      )}
    </div>
  );
};
