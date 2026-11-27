import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, ShieldCheck, Mail, ArrowRight, Check, Zap } from 'lucide-react';

export const WalletModal: React.FC = () => {
  const { isWalletModalOpen, setIsWalletModalOpen, connectWallet, walletConnected, disconnectWallet, walletType, walletAddress } = useApp();
  const [email, setEmail] = useState('renato.cordero@gmail.com');
  const [isEmailSubmitting, setIsEmailSubmitting] = useState(false);

  if (!isWalletModalOpen) return null;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsEmailSubmitting(true);
    setTimeout(() => {
      setIsEmailSubmitting(false);
      connectWallet('Email (Embedded)');
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl text-slate-100">
        <button
          onClick={() => setIsWalletModalOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E84142] to-rose-400 flex items-center justify-center text-white shadow-lg shadow-rose-900/30">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Conectar con PetChain</h3>
            <p className="text-xs text-slate-400">Red Avalanche Fuji Testnet (Chain ID 43113)</p>
          </div>
        </div>

        {walletConnected ? (
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/60">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span>Estado de conexión</span>
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Conectado via {walletType}
                </span>
              </div>
              <div className="font-mono text-sm text-slate-200 bg-slate-900/80 p-2.5 rounded-xl border border-slate-700/40 truncate">
                {walletAddress}
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <span>Balance simulado Fuji:</span>
                <span className="font-semibold text-white">4.85 AVAX</span>
              </div>
            </div>

            <button
              onClick={() => {
                disconnectWallet();
                setIsWalletModalOpen(false);
              }}
              className="w-full py-3 px-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 font-medium transition text-sm"
            >
              Desconectar Wallet
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Core Wallet Option */}
            <button
              onClick={() => connectWallet('Core Wallet')}
              className="group w-full p-4 rounded-2xl bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 hover:border-[#E84142]/60 transition-all flex items-center justify-between text-left shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#E84142] flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                  ▲
                </div>
                <div>
                  <div className="font-semibold text-white text-sm flex items-center gap-2">
                    Core Wallet
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-[#E84142]/20 text-[#E84142] border border-[#E84142]/30">
                      Oficial Avalanche
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Firma con extensión de navegador o app móvil Core
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
            </button>

            {/* Embedded Email Wallet Option */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                <Mail className="w-4 h-4 text-rose-400" />
                <span>Entrar con email (Wallet Embebida)</span>
              </div>
              <p className="text-xs text-slate-400 mb-3">
                Sin necesidad de instalar extensiones ni recordar frases semilla. Custodia MPC cifrada.
              </p>
              <form onSubmit={handleEmailSubmit} className="space-y-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tucorreo@ejemplo.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                  required
                />
                <button
                  type="submit"
                  disabled={isEmailSubmitting}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs tracking-wide shadow-md transition flex items-center justify-center gap-2"
                >
                  {isEmailSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Generando wallet segura...
                    </>
                  ) : (
                    <>
                      Continuar con Email
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Cero jerga técnica para el dueño · Llaves cifradas de forma no custodial</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
