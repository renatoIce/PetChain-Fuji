import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, PawPrint, Sparkles } from 'lucide-react';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';
import { Pet } from '../../types';

interface RegisterPetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PHOTO_PRESETS = [
  { label: 'Golden / Labrador', url: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80' },
  { label: 'Gatito Atigrado', url: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80' },
  { label: 'Perrito Mestizo', url: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80' },
  { label: 'Conejo', url: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80' },
  { label: 'Bulldog Francés', url: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80' },
  { label: 'Gato Siamés', url: 'https://images.unsplash.com/photo-1513360309081-38f0762b80a4?auto=format&fit=crop&w=800&q=80' },
];

export const RegisterPetModal: React.FC<RegisterPetModalProps> = ({ isOpen, onClose }) => {
  const { registerPet, walletAddress } = useApp();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState<'perro' | 'gato' | 'conejo' | 'otro'>('perro');
  const [breed, setBreed] = useState('');
  const [birthDate, setBirthDate] = useState('2023-06-15');
  const [gender, setGender] = useState<'hembra' | 'macho'>('hembra');
  const [microchip, setMicrochip] = useState('');
  const [photo, setPhoto] = useState(PHOTO_PRESETS[0].url);
  const [weight, setWeight] = useState(12.5);

  const [isSigningOpen, setIsSigningOpen] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !breed) return;
    setIsSigningOpen(true);
  };

  const handleConfirmOnChain = async () => {
    const ageYears = Math.max(1, new Date().getFullYear() - new Date(birthDate).getFullYear());
    const tx = await registerPet({
      name,
      species,
      breed,
      birthDate,
      gender,
      photo,
      microchip: microchip || undefined,
      ageYears,
      healthSummary: {
        lastWeight: weight,
        weightUnit: 'kg',
        nextCheckup: 'Control inicial en 30 días',
        nextCheckupDate: '2026-11-16',
        activeTreatment: 'Sin tratamientos activos',
      },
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

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#E84142] to-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-900/30">
              <PawPrint className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white tracking-tight">Registrar Nueva Mascota</h3>
              <p className="text-xs text-slate-400">
                Acuña un pasaporte de salud único e inmutable en Avalanche Fuji
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nombre de la Mascota *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="ej. Luna, Thor, Misi"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Especie *
                </label>
                <select
                  value={species}
                  onChange={(e) => setSpecies(e.target.value as any)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                >
                  <option value="perro">Perro 🐶</option>
                  <option value="gato">Gato 🐱</option>
                  <option value="conejo">Conejo 🐰</option>
                  <option value="otro">Otro animal 🐾</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Raza o Cruce *
                </label>
                <input
                  type="text"
                  required
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                  placeholder="ej. Golden Retriever, Mestizo"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Sexo *
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setGender('hembra')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                      gender === 'hembra'
                        ? 'bg-rose-500/20 border-rose-500 text-rose-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Hembra ♀
                  </button>
                  <button
                    type="button"
                    onClick={() => setGender('macho')}
                    className={`py-2 px-3 rounded-xl text-xs font-semibold border transition ${
                      gender === 'macho'
                        ? 'bg-blue-500/20 border-blue-500 text-blue-300'
                        : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-white'
                    }`}
                  >
                    Macho ♂
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Fecha de Nacimiento
                </label>
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  N° Microchip (Opcional)
                </label>
                <input
                  type="text"
                  value={microchip}
                  onChange={(e) => setMicrochip(e.target.value)}
                  placeholder="ej. 981098104829104"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 flex items-center justify-between">
                <span>Foto de perfil (Elige un preset o pega URL)</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-2">
                {PHOTO_PRESETS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPhoto(p.url)}
                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition ${
                      photo === p.url
                        ? 'border-[#E84142] ring-2 ring-[#E84142]/40'
                        : 'border-slate-700 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p.url} alt={p.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
              <input
                type="url"
                value={photo}
                onChange={(e) => setPhoto(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-1.5 rounded-xl bg-slate-800/50 border border-slate-700/80 text-xs text-slate-300 placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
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
                className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs shadow-lg shadow-rose-900/30 transition flex items-center gap-1.5"
              >
                <span>Siguiente: Firmar en Avalanche</span>
              </button>
            </div>
          </form>
        </div>
      </div>

      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Acuñar Pasaporte de Mascota"
        actionDescription={`Registrar a "${name}" (${breed}) con ID on-chain perpetuo sobre Avalanche Fuji`}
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
