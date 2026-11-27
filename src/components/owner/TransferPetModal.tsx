import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Pet } from '../../types';
import { X, ArrowRightLeft, ShieldAlert, CheckCircle2, HeartHandshake } from 'lucide-react';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

interface TransferPetModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet: Pet;
}

export const TransferPetModal: React.FC<TransferPetModalProps> = ({ isOpen, onClose, pet }) => {
  const { transferPet, walletAddress } = useApp();
  const [recipientName, setRecipientName] = useState('Sofía Valenzuela');
  const [recipientWallet, setRecipientWallet] = useState('0x9a4F817B23eDa58e09f4820934Bbfa39218d6e90');
  const [transferReason, setTransferReason] = useState<'adopcion' | 'venta' | 'traspaso_familiar'>('adopcion');
  const [confirmUnderstood, setConfirmUnderstood] = useState(false);
  const [isSigningOpen, setIsSigningOpen] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientWallet || !confirmUnderstood) return;
    setIsSigningOpen(true);
  };

  const handleConfirmOnChain = async () => {
    const tx = await transferPet(pet.id, recipientWallet, recipientName);
    return tx;
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
        <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-100 my-8">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-lg">
              <ArrowRightLeft className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Transferir Historia Clínica</h3>
              <p className="text-xs text-slate-400">
                Traspaso oficial de custodia y pasaporte de salud on-chain
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/70 mb-5 flex items-center gap-3.5">
            <img
              src={pet.photo}
              alt={pet.name}
              className="w-14 h-14 rounded-xl object-cover ring-2 ring-slate-700"
            />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-white text-base">{pet.name}</h4>
                <span className="text-xs font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                  {pet.onChainId}
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {pet.breed} · {pet.ageYears} años · Microchip: {pet.microchip}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Motivo del traspaso
              </label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setTransferReason('adopcion')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    transferReason === 'adopcion'
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  Adopción 🐾
                </button>
                <button
                  type="button"
                  onClick={() => setTransferReason('venta')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    transferReason === 'venta'
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  Venta legal
                </button>
                <button
                  type="button"
                  onClick={() => setTransferReason('traspaso_familiar')}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                    transferReason === 'traspaso_familiar'
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                      : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                  }`}
                >
                  Familiar
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Nombre del Nuevo Tutor / Adoptante *
              </label>
              <input
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="ej. Sofía Valenzuela"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Dirección Wallet del Nuevo Dueño en Avalanche *
              </label>
              <input
                type="text"
                required
                value={recipientWallet}
                onChange={(e) => setRecipientWallet(e.target.value)}
                placeholder="0x..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
              />
              <p className="text-[11px] text-slate-400 mt-1">
                Acepta billeteras Core Wallet, MetaMask o Wallet Embebida por Email.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-amber-400">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>Confirmación de soberanía e inmutabilidad</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Al transferir la historia, el nuevo tutor recibirá el control total sobre los permisos. Los {pet.events.length} eventos clínicos pasados, vacunas y cirugías permanecerán intactos e infalsificables.
              </p>
              <label className="flex items-start gap-2 pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmUnderstood}
                  onChange={(e) => setConfirmUnderstood(e.target.checked)}
                  className="mt-0.5 rounded text-[#E84142] focus:ring-[#E84142]"
                />
                <span className="text-white font-medium text-[11px]">
                  Entiendo que estoy transfiriendo la titularidad on-chain de {pet.name}.
                </span>
              </label>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!confirmUnderstood}
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 hover:from-amber-600 hover:to-rose-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold text-xs shadow-lg shadow-rose-900/30 transition flex items-center gap-1.5"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
                <span>Firmar Traspaso On-Chain</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Traspaso de Custodia On-Chain"
        actionDescription={`Transferir historial de "${pet.name}" (${pet.onChainId}) a ${recipientName} (${recipientWallet.slice(0, 6)}...${recipientWallet.slice(-4)})`}
        signerName="Renato Cordero (Tutor Actual)"
        signerAddress={walletAddress}
        onConfirm={handleConfirmOnChain}
        onSuccess={() => {
          setIsSigningOpen(false);
          onClose();
        }}
      />
    </>
  );
};
