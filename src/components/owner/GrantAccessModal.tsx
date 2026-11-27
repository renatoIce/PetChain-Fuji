import React, { useState } from 'react';
import { Pet, PermissionAccess } from '../../types';
import { X, ShieldCheck, KeyRound, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

interface GrantAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  pet: Pet;
}

const PRESET_ENTITIES = [
  {
    name: 'Hospital Veterinario Central',
    type: 'clinica' as const,
    wallet: '0x2c7104b901a8ef83921094038190382901a8ef83',
    recommendedLevel: 'lectura_completa' as const,
  },
  {
    name: 'Guardería CanHogar Las Condes',
    type: 'guarderia' as const,
    wallet: '0x77Fa91B824E6D24A2b91024bEa81F0d418193021',
    recommendedLevel: 'solo_vacunas' as const,
  },
  {
    name: 'MascotaSegura Chile SpA',
    type: 'aseguradora' as const,
    wallet: '0x3cD45920F99e71A21bEc87e834Fa571bCe0688a1',
    recommendedLevel: 'facturacion_seguro' as const,
  },
];

export const GrantAccessModal: React.FC<GrantAccessModalProps> = ({ isOpen, onClose, pet }) => {
  const { grantPermission, walletAddress } = useApp();
  const [entityName, setEntityName] = useState(PRESET_ENTITIES[0].name);
  const [entityType, setEntityType] = useState<'clinica' | 'veterinario' | 'aseguradora' | 'guarderia' | 'rescatista'>('clinica');
  const [wallet, setWallet] = useState(PRESET_ENTITIES[0].wallet);
  const [accessLevel, setAccessLevel] = useState<'lectura_completa' | 'solo_vacunas' | 'lectura_escritura' | 'facturacion_seguro'>('lectura_completa');
  const [expiresAt, setExpiresAt] = useState('2027-10-16');

  const [isSigningOpen, setIsSigningOpen] = useState(false);

  if (!isOpen) return null;

  const handleSelectPreset = (preset: typeof PRESET_ENTITIES[0]) => {
    setEntityName(preset.name);
    setEntityType(preset.type);
    setWallet(preset.wallet);
    setAccessLevel(preset.recommendedLevel);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entityName || !wallet) return;
    setIsSigningOpen(true);
  };

  const handleConfirmOnChain = async () => {
    const tx = await grantPermission(pet.id, {
      entityName,
      entityType,
      walletAddress: wallet,
      accessLevel,
      expiresAt,
    });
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
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Otorgar Acceso Autorizado</h3>
              <p className="text-xs text-slate-400">
                Control de acceso soberano mediante Smart Contract en Avalanche
              </p>
            </div>
          </div>

          {/* Quick presets */}
          <div className="mb-4">
            <label className="block text-xs font-semibold text-slate-400 mb-2">
              Sugerencias de entidades frecuentes:
            </label>
            <div className="grid grid-cols-1 gap-2">
              {PRESET_ENTITIES.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={`p-2.5 rounded-xl border text-left text-xs transition flex items-center justify-between ${
                    entityName === p.name
                      ? 'bg-slate-800 border-[#E84142] text-white'
                      : 'bg-slate-800/40 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-slate-400" />
                    <span className="font-semibold">{p.name}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">
                    {p.recommendedLevel.replace('_', ' ')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Nombre de la Entidad o Profesional *
              </label>
              <input
                type="text"
                required
                value={entityName}
                onChange={(e) => setEntityName(e.target.value)}
                placeholder="ej. Dra. Claudia Pérez / Clínica Los Andes"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Tipo de Entidad
                </label>
                <select
                  value={entityType}
                  onChange={(e) => setEntityType(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                >
                  <option value="clinica">Clínica Veterinaria</option>
                  <option value="veterinario">Veterinario Individual</option>
                  <option value="aseguradora">Aseguradora</option>
                  <option value="guarderia">Guardería / Hotel Canino</option>
                  <option value="rescatista">Refugio / Rescate</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nivel de Permisos
                </label>
                <select
                  value={accessLevel}
                  onChange={(e) => setAccessLevel(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                >
                  <option value="solo_vacunas">Solo Vacunas (Para guarderías)</option>
                  <option value="lectura_completa">Lectura Completa (Para interconsultas)</option>
                  <option value="lectura_escritura">Lectura + Escritura (Para clínica de cabecera)</option>
                  <option value="facturacion_seguro">Facturación y Seguro (Para liquidación)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Dirección Wallet en Avalanche Fuji *
              </label>
              <input
                type="text"
                required
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
                placeholder="0x..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Fecha de Expiración del Permiso
              </label>
              <input
                type="date"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
              />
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
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-lg shadow-emerald-900/30 transition flex items-center gap-1.5"
              >
                <span>Firmar Autorización en Avalanche</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Otorgar Acceso en Smart Contract"
        actionDescription={`Autorizar acceso tipo "${accessLevel}" a "${entityName}" para la historia de ${pet.name}`}
        signerName="Renato Cordero (Dueño)"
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
