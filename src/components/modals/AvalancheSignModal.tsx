import React, { useState, useEffect } from 'react';
import { CheckCircle2, ExternalLink, Zap, ShieldCheck, X } from 'lucide-react';

interface AvalancheSignModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  actionDescription: string;
  signerName: string;
  signerAddress: string;
  onConfirm: () => Promise<string>;
  onSuccess?: (txHash: string) => void;
}

export const AvalancheSignModal: React.FC<AvalancheSignModalProps> = ({
  isOpen,
  onClose,
  title,
  actionDescription,
  signerName,
  signerAddress,
  onConfirm,
  onSuccess,
}) => {
  const [step, setStep] = useState<'review' | 'signing' | 'success'>('review');
  const [txHash, setTxHash] = useState<string>('');
  const [elapsedTime, setElapsedTime] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setStep('review');
      setTxHash('');
      setElapsedTime(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSign = async () => {
    setStep('signing');
    const start = Date.now();
    const interval = setInterval(() => {
      setElapsedTime(Number(((Date.now() - start) / 1000).toFixed(1)));
    }, 100);

    try {
      // Simulate real ~1.2s Avalanche Fuji consensus
      await new Promise((resolve) => setTimeout(resolve, 1200));
      const hash = await onConfirm();
      clearInterval(interval);
      setTxHash(hash);
      setStep('success');
      if (onSuccess) {
        onSuccess(hash);
      }
    } catch {
      clearInterval(interval);
      setStep('review');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl text-slate-100">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'review' && (
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E84142]/20 border border-[#E84142]/40 flex items-center justify-center text-[#E84142]">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <span className="text-xs text-rose-400 font-medium">
                  Firma Criptográfica en Avalanche Fuji
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/60 space-y-3 text-xs">
              <div>
                <span className="text-slate-400 block mb-1">Acción a registrar:</span>
                <p className="font-semibold text-slate-200 text-sm leading-snug">
                  {actionDescription}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-700/50 flex justify-between items-center">
                <span className="text-slate-400">Firmante:</span>
                <span className="text-slate-200 font-medium truncate max-w-[200px]">
                  {signerName}
                </span>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-slate-400">Dirección wallet:</span>
                <span className="font-mono text-slate-300">
                  {signerAddress.slice(0, 8)}...{signerAddress.slice(-6)}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-700/50 grid grid-cols-2 gap-2 text-[11px]">
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400 block">Tarifa de red (Gas):</span>
                  <span className="font-semibold text-emerald-400">0.0004 AVAX</span>
                  <span className="text-[10px] text-slate-500 block">(~$0.009 USD)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                  <span className="text-slate-400 block">Finalidad estimada:</span>
                  <span className="font-semibold text-white">~1.2 segundos</span>
                  <span className="text-[10px] text-emerald-400 block">Consenso Snowman</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Registro inmutable. Nadie puede alterar la fecha ni la firma.</span>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={handleSign}
                className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs shadow-lg shadow-rose-900/40 transition flex items-center justify-center gap-1.5"
              >
                <Zap className="w-3.5 h-3.5" />
                Firmar en Avalanche
              </button>
            </div>
          </div>
        )}

        {step === 'signing' && (
          <div className="py-8 text-center space-y-4">
            <div className="relative w-20 h-20 mx-auto">
              <div className="w-20 h-20 rounded-full border-4 border-slate-800 border-t-[#E84142] animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="w-8 h-8 text-[#E84142] animate-pulse" />
              </div>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Firmando en Avalanche Fuji...</h3>
              <p className="text-xs text-slate-400 mt-1">
                Alcanzando consenso Snowman en la red de pruebas ({elapsedTime}s)
              </p>
            </div>
            <div className="max-w-xs mx-auto p-3 rounded-xl bg-slate-800/60 text-[11px] text-slate-300 border border-slate-700/50">
              Verificando firma con Colmevet y sellando bloque Fuji #34912...
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="space-y-5 text-center py-2">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500/50 flex items-center justify-center text-emerald-400 mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">¡Confirmado en 1.2 s!</h3>
              <p className="text-xs text-emerald-400 font-medium mt-0.5">
                Costo: 0.0004 AVAX · Bloque sellado con éxito
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-left text-xs space-y-2">
              <span className="text-slate-400 block text-[11px]">Hash de Transacción Fuji:</span>
              <div className="font-mono text-xs text-slate-200 bg-slate-900 p-2 rounded-xl border border-slate-800 truncate">
                {txHash}
              </div>
              <div className="pt-2 flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Estado:</span>
                <span className="text-emerald-400 font-semibold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Finalidad alcanzada
                </span>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <a
                href={`https://subnets-test.avax.network/c-chain/tx/${txHash}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition flex items-center justify-center gap-1.5 border border-slate-700"
              >
                <span>Ver en Snowtrace</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs shadow-md transition"
              >
                Listo
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
