import React from 'react';
import { useApp } from '../../context/AppContext';
import { ExternalLink, Layers, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  const { currentBlock, gasPrice } = useApp();

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-30 bg-slate-950/95 border-t border-slate-800/80 backdrop-blur-md px-4 py-2 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 font-mono">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-slate-200">
            <span className="w-2 h-2 rounded-full bg-[#E84142] animate-ping"></span>
            <span className="font-semibold text-white">Red: Avalanche Fuji</span>
            <span className="text-slate-500 text-[11px]">(Chain ID: 43113)</span>
          </div>

          <span className="text-slate-700 hidden sm:inline">|</span>

          <div className="flex items-center gap-1.5 text-slate-300">
            <Layers className="w-3.5 h-3.5 text-rose-400" />
            <span>Bloque: #{currentBlock.toLocaleString()}</span>
          </div>

          <span className="text-slate-700 hidden md:inline">|</span>

          <div className="hidden md:flex items-center gap-1.5 text-emerald-400">
            <Activity className="w-3.5 h-3.5" />
            <span>Gas: {gasPrice} nAVAX (~$0.009)</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px]">
          <span className="text-slate-500 hidden lg:inline">
            Contrato Registrador: 0x42f7...89e2 (ERC-5192 Soulbound)
          </span>
          <a
            href="https://subnets-test.avax.network/c-chain"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#E84142] hover:text-[#ff5c5d] font-medium"
          >
            <span>Snowtrace Fuji Explorer</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </footer>
  );
};
