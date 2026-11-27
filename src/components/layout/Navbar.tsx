import React from 'react';
import { useApp, ROLE_WALLETS } from '../../context/AppContext';
import { UserRole } from '../../types';
import {
  PawPrint,
  Zap,
  HelpCircle,
  PlayCircle,
  Wallet,
  ShieldCheck,
  ChevronDown,
  User,
  Stethoscope,
  Home,
  Building2,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentRole,
    setCurrentRole,
    walletConnected,
    walletAddress,
    setIsPitchOpen,
    setIsWalletModalOpen,
    triggerGuidedDemoStep,
    activeDemoStep,
  } = useApp();

  const roles: Array<{ id: UserRole; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'owner', label: 'Dueño', icon: <User className="w-3.5 h-3.5" />, badge: 'Principal' },
    { id: 'veterinarian', label: 'Veterinario', icon: <Stethoscope className="w-3.5 h-3.5" /> },
    { id: 'shelter', label: 'Refugio', icon: <Home className="w-3.5 h-3.5" /> },
    { id: 'third_party', label: 'Tercero', icon: <Building2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80">
      {/* Interactive Tour Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/60 px-3 py-1.5 text-xs text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 font-semibold text-rose-400">
              <PlayCircle className="w-3.5 h-3.5" />
              <span>Flujo Demo Rápido:</span>
            </span>
            <span className="text-slate-400 hidden sm:inline">Pruébalo en 5 pasos interactivos:</span>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-0.5 no-scrollbar">
            <button
              onClick={() => triggerGuidedDemoStep(1)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition flex items-center gap-1 ${
                activeDemoStep === 1
                  ? 'bg-[#E84142] text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>1. Refugio Adopción</span>
            </button>
            <button
              onClick={() => triggerGuidedDemoStep(2)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition flex items-center gap-1 ${
                activeDemoStep === 2
                  ? 'bg-[#E84142] text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>2. Dueño Recibe</span>
            </button>
            <button
              onClick={() => triggerGuidedDemoStep(3)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition flex items-center gap-1 ${
                activeDemoStep === 3
                  ? 'bg-[#E84142] text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>3. Vet Firma</span>
            </button>
            <button
              onClick={() => triggerGuidedDemoStep(4)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition flex items-center gap-1 ${
                activeDemoStep === 4
                  ? 'bg-[#E84142] text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>4. Revocar Acceso</span>
            </button>
            <button
              onClick={() => triggerGuidedDemoStep(5)}
              className={`px-2 py-0.5 rounded-lg text-[11px] font-medium transition flex items-center gap-1 ${
                activeDemoStep === 5
                  ? 'bg-[#E84142] text-white shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <span>5. Seguro USDC</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#E84142] to-rose-500 flex items-center justify-center text-white shadow-lg shadow-[#E84142]/30 ring-2 ring-[#E84142]/20">
            <PawPrint className="w-5 h-5 fill-white/20" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white tracking-tight">PetChain</span>
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#E84142]/20 text-[#E84142] border border-[#E84142]/40 uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E84142] animate-ping"></span>
                Avalanche Fuji
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden md:block">
              Historia clínica universal y de por vida para mascotas
            </p>
          </div>
        </div>

        {/* Roles selector tabs */}
        <div className="flex items-center p-1 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
          {roles.map((role) => {
            const isActive = currentRole === role.id;
            return (
              <button
                key={role.id}
                onClick={() => setCurrentRole(role.id)}
                className={`relative px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-slate-800 text-white shadow-md border border-slate-700'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                {role.icon}
                <span className="hidden sm:inline">{role.label}</span>
                {role.badge && !isActive && (
                  <span className="hidden md:inline text-[9px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">
                    {role.badge}
                  </span>
                )}
                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E84142] shadow-sm"></span>
                )}
              </button>
            );
          })}
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Pitch How it works button */}
          <button
            onClick={() => setIsPitchOpen(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition"
          >
            <HelpCircle className="w-3.5 h-3.5 text-rose-400" />
            <span>Cómo funciona</span>
          </button>

          {/* Wallet Connection Chip */}
          <button
            onClick={() => setIsWalletModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700/80 text-xs font-mono transition shadow-sm hover:border-[#E84142]/40"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
            <span className="font-semibold">
              {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
            </span>
            <div className="hidden lg:flex items-center gap-1 text-[10px] text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded border border-rose-500/20 font-sans font-medium">
              Fuji
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
