import React, { useState } from 'react';
import { Pet } from '../../types';
import { X, QrCode, Copy, Check, Share2, Shield, Calendar, Eye } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface ShareSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet: Pet;
}

export const ShareSummaryModal: React.FC<ShareSummaryModalProps> = ({ isOpen, onClose, pet }) => {
  const { addToast } = useApp();
  const [includeVaccines, setIncludeVaccines] = useState(true);
  const [includeAllergies, setIncludeAllergies] = useState(true);
  const [includeSurgeries, setIncludeSurgeries] = useState(false);
  const [includeFullHistory, setIncludeFullHistory] = useState(false);
  const [duration, setDuration] = useState<'24h' | '7d' | '30d'>('7d');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const shareToken = `ptch_${pet.tokenId}_${duration}_${Date.now().toString(36)}`;
  const shareUrl = `https://petchain.health/share/${pet.onChainId.replace('#', '')}?token=${shareToken}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    addToast({
      title: 'Enlace copiado al portapapeles',
      message: 'El enlace con permisos temporales ya puede ser compartido.',
      type: 'success',
    });
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-100 my-8">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#E84142]/20 border border-[#E84142]/40 flex items-center justify-center text-[#E84142]">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white tracking-tight">Compartir Resumen Sanitario</h3>
            <p className="text-xs text-slate-400">
              Genera un QR o enlace temporal con consentimiento soberano
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/70 mb-5 flex flex-col sm:flex-row items-center gap-4">
          {/* QR visual */}
          <div className="p-3 bg-white rounded-2xl shadow-md shrink-0 flex flex-col items-center">
            {/* SVG QR Code Simulation */}
            <svg className="w-28 h-28" viewBox="0 0 100 100" fill="none">
              <rect width="100" height="100" fill="white" />
              <rect x="10" y="10" width="24" height="24" fill="#0F172A" />
              <rect x="14" y="14" width="16" height="16" fill="white" />
              <rect x="18" y="18" width="8" height="8" fill="#E84142" />

              <rect x="66" y="10" width="24" height="24" fill="#0F172A" />
              <rect x="70" y="14" width="16" height="16" fill="white" />
              <rect x="74" y="18" width="8" height="8" fill="#E84142" />

              <rect x="10" y="66" width="24" height="24" fill="#0F172A" />
              <rect x="14" y="70" width="16" height="16" fill="white" />
              <rect x="18" y="74" width="8" height="8" fill="#E84142" />

              {/* Data blocks */}
              <rect x="42" y="12" width="6" height="6" fill="#0F172A" />
              <rect x="52" y="12" width="6" height="6" fill="#0F172A" />
              <rect x="42" y="24" width="6" height="12" fill="#0F172A" />
              <rect x="52" y="24" width="6" height="6" fill="#E84142" />

              <rect x="12" y="42" width="8" height="6" fill="#0F172A" />
              <rect x="24" y="42" width="12" height="6" fill="#0F172A" />
              <rect x="40" y="42" width="8" height="8" fill="#0F172A" />
              <rect x="52" y="42" width="6" height="6" fill="#0F172A" />
              <rect x="64" y="42" width="12" height="6" fill="#0F172A" />
              <rect x="80" y="42" width="8" height="12" fill="#0F172A" />

              <rect x="42" y="56" width="6" height="12" fill="#0F172A" />
              <rect x="54" y="56" width="12" height="6" fill="#E84142" />
              <rect x="70" y="56" width="6" height="14" fill="#0F172A" />

              <rect x="42" y="74" width="10" height="10" fill="#0F172A" />
              <rect x="56" y="74" width="8" height="6" fill="#0F172A" />
              <rect x="70" y="74" width="14" height="8" fill="#0F172A" />
              <rect x="86" y="74" width="6" height="14" fill="#0F172A" />
            </svg>
            <span className="text-[10px] font-mono font-bold text-slate-800 mt-1">
              PetChain ID {pet.onChainId}
            </span>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <h4 className="font-bold text-white text-base">{pet.name} · Resumen Sanitario</h4>
            <p className="text-xs text-slate-400 mt-1">
              Ideal para mostrar en guarderías caninas, controles de viaje o al ingresar a un hotel de mascotas.
            </p>
            <div className="mt-3 flex flex-wrap gap-2 justify-center sm:justify-start">
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <Shield className="w-3 h-3" />
                Firma On-Chain
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-700 text-slate-300 flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Vigencia: {duration}
              </span>
            </div>
          </div>
        </div>

        {/* Scope selector */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Datos a compartir en este enlace (Permisos Granulares):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <label className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-2 cursor-pointer hover:bg-slate-800">
                <input
                  type="checkbox"
                  checked={includeVaccines}
                  onChange={(e) => setIncludeVaccines(e.target.checked)}
                  className="rounded text-[#E84142] focus:ring-[#E84142]"
                />
                <span className="text-white font-medium">Carnet de Vacunas al día</span>
              </label>

              <label className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-2 cursor-pointer hover:bg-slate-800">
                <input
                  type="checkbox"
                  checked={includeAllergies}
                  onChange={(e) => setIncludeAllergies(e.target.checked)}
                  className="rounded text-[#E84142] focus:ring-[#E84142]"
                />
                <span className="text-white font-medium">Alergias y Alimentos</span>
              </label>

              <label className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-2 cursor-pointer hover:bg-slate-800">
                <input
                  type="checkbox"
                  checked={includeSurgeries}
                  onChange={(e) => setIncludeSurgeries(e.target.checked)}
                  className="rounded text-[#E84142] focus:ring-[#E84142]"
                />
                <span className="text-white font-medium">Cirugías y Esterilización</span>
              </label>

              <label className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-center gap-2 cursor-pointer hover:bg-slate-800">
                <input
                  type="checkbox"
                  checked={includeFullHistory}
                  onChange={(e) => setIncludeFullHistory(e.target.checked)}
                  className="rounded text-[#E84142] focus:ring-[#E84142]"
                />
                <span className="text-white font-medium">Historial Clínico Completo</span>
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Tiempo de expiración del enlace:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setDuration('24h')}
                className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                  duration === '24h'
                    ? 'bg-[#E84142]/20 border-[#E84142] text-rose-300'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                24 horas
              </button>
              <button
                type="button"
                onClick={() => setDuration('7d')}
                className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                  duration === '7d'
                    ? 'bg-[#E84142]/20 border-[#E84142] text-rose-300'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                7 días (Recomendado)
              </button>
              <button
                type="button"
                onClick={() => setDuration('30d')}
                className={`py-2 px-3 rounded-xl text-xs font-medium border transition ${
                  duration === '30d'
                    ? 'bg-[#E84142]/20 border-[#E84142] text-rose-300'
                    : 'bg-slate-800/60 border-slate-700 text-slate-400'
                }`}
              >
                30 días
              </button>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-slate-300 truncate">
              {shareUrl}
            </span>
            <button
              onClick={handleCopy}
              className="py-1.5 px-3 rounded-lg bg-[#E84142] hover:bg-rose-600 text-white font-semibold text-xs transition flex items-center gap-1.5 shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="py-2.5 px-5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
