import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  PawPrint,
  Plus,
  ShieldCheck,
  Calendar,
  Pill,
  Scale,
  ChevronRight,
  Sparkles,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { RegisterPetModal } from './RegisterPetModal';
import { PetDetailView } from './PetDetailView';

export const OwnerDashboard: React.FC = () => {
  const { pets, selectedPetId, setSelectedPetId, selectedPet } = useApp();
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'detail'>('detail');

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Mis Mascotas
            </h2>
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
              {pets.length} Registradas On-Chain
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Pasaportes clínicos portables, soberanos e inmutables sobre Avalanche Fuji
          </p>
        </div>

        <button
          onClick={() => setIsRegisterOpen(true)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-semibold text-xs shadow-lg shadow-rose-900/30 transition flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Registrar Mascota</span>
        </button>
      </div>

      {/* Pet Selection Cards Carousel / Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {pets.map((pet) => {
          const isSelected = pet.id === selectedPetId;
          return (
            <div
              key={pet.id}
              onClick={() => {
                setSelectedPetId(pet.id);
                setViewMode('detail');
              }}
              className={`group cursor-pointer p-4 rounded-3xl border transition-all duration-200 relative overflow-hidden flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-900 border-[#E84142] ring-2 ring-[#E84142]/30 shadow-xl shadow-rose-950/20'
                  : 'bg-slate-900/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
              }`}
            >
              <div>
                {/* Header row */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={pet.photo}
                      alt={pet.name}
                      className="w-14 h-14 rounded-2xl object-cover ring-2 ring-slate-800 group-hover:scale-105 transition-transform"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-base text-white group-hover:text-rose-400 transition-colors">
                          {pet.name}
                        </h3>
                        <span className="text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 px-1.5 py-0.2 rounded border border-rose-500/20">
                          {pet.onChainId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400">
                        {pet.breed} · {pet.ageYears} {pet.ageYears === 1 ? 'año' : 'años'}
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 p-1 rounded-full bg-emerald-500/20 text-emerald-400" title="Historia Verificada On-Chain">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                </div>

                {/* Health snapshot */}
                <div className="space-y-1.5 text-xs pt-2 border-t border-slate-800/80">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{pet.healthSummary.nextCheckup}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-300">
                    <Pill className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="truncate">{pet.healthSummary.activeTreatment}</span>
                  </div>

                  <div className="flex items-center gap-2 text-slate-300">
                    <Scale className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span>Último peso: <strong>{pet.healthSummary.lastWeight} kg</strong></span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-semibold text-rose-400">
                <span>{isSelected ? 'Mascota activa' : 'Seleccionar'}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'translate-x-1' : 'group-hover:translate-x-1'}`} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Pet Detail Component */}
      {selectedPet && (
        <div className="pt-2">
          <PetDetailView pet={selectedPet} />
        </div>
      )}

      {/* Register Pet Modal */}
      <RegisterPetModal
        isOpen={isRegisterOpen}
        onClose={() => setIsRegisterOpen(false)}
      />
    </div>
  );
};
