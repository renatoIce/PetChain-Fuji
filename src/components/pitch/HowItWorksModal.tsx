import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  ShieldCheck,
  Zap,
  Lock,
  Layers,
  Sparkles,
  Users,
  Building2,
  HeartHandshake,
  CheckCircle2,
  FileText,
  AlertOctagon,
  ArrowRight,
  TrendingDown,
} from 'lucide-react';

export const HowItWorksModal: React.FC = () => {
  const { isPitchOpen, setIsPitchOpen, triggerGuidedDemoStep } = useApp();

  if (!isPitchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-8 shadow-2xl text-slate-100 my-8">
        <button
          onClick={() => setIsPitchOpen(false)}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E84142] to-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-900/40">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white tracking-tight">PetChain</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E84142]/20 text-[#E84142] border border-[#E84142]/30 uppercase tracking-wider">
                  Avalanche Fuji L1
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                La historia clínica universal, soberana y de por vida de las mascotas
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setIsPitchOpen(false);
              triggerGuidedDemoStep(1);
            }}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs shadow-md transition flex items-center gap-2 self-start sm:self-auto"
          >
            <span>Iniciar Tour Demo Guiado</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Content sections */}
        <div className="mt-6 space-y-8">
          {/* El Problema vs La Solución */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-red-950/20 border border-red-900/40">
              <div className="flex items-center gap-2 text-red-400 font-semibold text-sm mb-2">
                <AlertOctagon className="w-4 h-4" />
                <span>El problema actual</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Historial fragmentado:</strong> Cada clínica usa un software aislado que no conversa con otros centros.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Registros de papel que se pierden:</strong> El carnet físico se rompe, se extravía y no sirve ante emergencias nocturnas o viajes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 font-bold">•</span>
                  <span><strong>Riesgo de fraude y recetas dudosas:</strong> Sin firma criptográfica comprobable ni respaldo de colegios veterinarios.</span>
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40">
              <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>La solución PetChain</span>
              </div>
              <ul className="text-xs text-slate-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Registro único e inmutable:</strong> Toda la vida de la mascota en un pasaporte de salud verificable sobre Avalanche.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Soberanía del dueño:</strong> El tutor decide quién lee qué (solo vacunas a la guardería, cirugías al seguro).</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Transferible en adopción o venta:</strong> El historial viaja con la mascota sin perder un solo tratamiento previo.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Diagrama de Arquitectura */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#E84142]" />
              <span>Cómo funciona la arquitectura técnica</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 relative">
              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold text-sm mb-2">
                  1
                </div>
                <h4 className="font-semibold text-xs text-white">Veterinario Firma</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Valida con credencial Colmevet y sella el diagnóstico
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-[#E84142]/20 text-[#E84142] flex items-center justify-center font-bold text-sm mb-2">
                  2
                </div>
                <h4 className="font-semibold text-xs text-white">Avalanche Fuji</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Finalidad en ~1.2s y fee &lt; $0.01 por registro
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold text-sm mb-2">
                  3
                </div>
                <h4 className="font-semibold text-xs text-white">IPFS Cifrado</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Radiografías y exámenes pesados bajo llave privada
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-sm mb-2">
                  4
                </div>
                <h4 className="font-semibold text-xs text-white">Dueño Controla</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Smart contract de permisos granulares (ERC-5192)
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-center flex flex-col items-center">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-sm mb-2">
                  5
                </div>
                <h4 className="font-semibold text-xs text-white">Terceros Consultan</h4>
                <p className="text-[11px] text-slate-400 mt-1">
                  Reembolsos en USDC o acceso de guarderías con QR
                </p>
              </div>
            </div>
          </div>

          {/* Por qué Avalanche */}
          <div className="p-5 rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-700">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E84142]"></span>
              <h3 className="font-bold text-base text-white">¿Por qué construimos sobre Avalanche?</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-rose-400 font-bold mb-1">
                  <Zap className="w-4 h-4" />
                  <span>Finalidad ~1.2s</span>
                </div>
                <p className="text-slate-400">
                  Consenso Snowman ultra rápido. El veterinario no espera minutos en la consulta; la receta queda lista al instante.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-emerald-400 font-bold mb-1">
                  <TrendingDown className="w-4 h-4" />
                  <span>Costos &lt; $0.01 USD</span>
                </div>
                <p className="text-slate-400">
                  Gas de apenas 0.0004 AVAX por consulta. 99.8% más económico que registrar en redes legacy como Ethereum.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-blue-400 font-bold mb-1">
                  <Layers className="w-4 h-4" />
                  <span>Subnet / L1 Propia</span>
                </div>
                <p className="text-slate-400">
                  Escalable a una Subnet institucional permisionada donde los validadores son Colegios Veterinarios y el SAG.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                <div className="flex items-center gap-2 text-purple-400 font-bold mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>100% EVM Nativo</span>
                </div>
                <p className="text-slate-400">
                  Compatible con Core Wallet, Metamask y herramientas estándar web3, facilitando integraciones con aseguradoras.
                </p>
              </div>
            </div>
          </div>

          {/* Para Quién */}
          <div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Users className="w-4 h-4 text-[#E84142]" />
              <span>Ecosistema de usuarios beneficiados</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="font-semibold text-white mb-1 flex items-center gap-2">
                  <HeartHandshake className="w-4 h-4 text-rose-400" />
                  <span>Dueños y Tutores</span>
                </div>
                <p className="text-slate-400">
                  Toda la vida de su mascota en su bolsillo, recordatorios de dosis, sin depender de fichas clínicas perdidas.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="font-semibold text-white mb-1 flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-400" />
                  <span>Veterinarios</span>
                </div>
                <p className="text-slate-400">
                  Historial previo al instante ante urgencias. Protección contra fraudes y prestigio profesional verificado.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="font-semibold text-white mb-1 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Refugios y Rescate</span>
                </div>
                <p className="text-slate-400">
                  Entrega de animales con certificado on-chain de esterilización y vacunas, incentivando la adopción responsable.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/60">
                <div className="font-semibold text-white mb-1 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-amber-400" />
                  <span>Aseguradoras</span>
                </div>
                <p className="text-slate-400">
                  Liquidación paramétrica automática en USDC. Cero papelería manual y reducción de costos operativos en un 70%.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-8 pt-5 border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-mono">
            PetChain Smart Contracts: 0x42f7...89e2 (Avalanche Fuji)
          </span>
          <button
            onClick={() => setIsPitchOpen(false)}
            className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition"
          >
            Cerrar Presentación
          </button>
        </div>
      </div>
    </div>
  );
};
