import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShelterPet } from '../../types';
import {
  Home,
  HeartHandshake,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Syringe,
  Scissors,
  FileCheck2,
  Download,
  Sparkles,
  ArrowRight,
  User,
  QrCode,
  X,
} from 'lucide-react';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

export const ShelterPanel: React.FC = () => {
  const { shelterPets, adoptPetFromShelter, walletAddress, setCurrentRole, setSelectedPetId } = useApp();

  const [selectedShelterPet, setSelectedShelterPet] = useState<ShelterPet | null>(shelterPets[0] || null);
  const [isAdoptionModalOpen, setIsAdoptionModalOpen] = useState(false);
  const [isCertificateOpen, setIsCertificateOpen] = useState(false);

  const [adopterName, setAdopterName] = useState('Renato Cordero (Tutor Verificado)');
  const [adopterWallet, setAdopterWallet] = useState('0x7a3Fe28190FdBd8E4E98E6B7A68407B4f114c91D');
  const [isSigningOpen, setIsSigningOpen] = useState(false);

  const handleOpenAdoption = (item: ShelterPet) => {
    setSelectedShelterPet(item);
    setIsAdoptionModalOpen(true);
  };

  const handleConfirmOnChain = async () => {
    if (!selectedShelterPet) return '';
    const tx = await adoptPetFromShelter(
      selectedShelterPet.pet.id,
      adopterWallet,
      adopterName
    );
    return tx;
  };

  return (
    <div className="space-y-6">
      {/* Shelter Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-700/80 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <Home className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-white">Refugio Patitas Libres</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Refugio Acreditado en Fuji</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Peñalolén, Santiago · Protocolo Cero Papel On-Chain · Wallet: 0x4fE2...d23a
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 text-xs text-slate-300">
            En adopción: <strong className="text-white">{shelterPets.length} rescatados</strong>
          </div>
        </div>
      </div>

      {/* Shelter Animals List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <span>Animales Rescatados con Historial Verificado</span>
          </h3>
          <span className="text-xs text-slate-400">
            Cada animal incluye esterilización, chip y vacunas selladas
          </span>
        </div>

        {shelterPets.length === 0 ? (
          <div className="p-10 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-white">¡Todos los animales han sido adoptados!</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Las historias clínicas fueron transferidas exitosamente a las wallets de los nuevos dueños. Puedes cambiar al rol "Dueño" para verlas activas.
            </p>
            <button
              onClick={() => setCurrentRole('owner')}
              className="mt-3 px-4 py-2 rounded-xl bg-gradient-to-r from-[#E84142] to-rose-600 text-white font-semibold text-xs shadow-md"
            >
              Ir a la vista de Dueño
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {shelterPets.map((item) => {
              const { pet } = item;
              return (
                <div
                  key={pet.id}
                  className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-4">
                      <img
                        src={pet.photo}
                        alt={pet.name}
                        className="w-20 h-20 rounded-2xl object-cover ring-2 ring-slate-800 shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <h4 className="text-lg font-bold text-white">{pet.name}</h4>
                          <span className="text-xs font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
                            {pet.onChainId}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300">
                          {pet.breed} · {pet.ageYears} años {pet.ageMonths} meses
                        </p>
                        <p className="text-[11px] text-slate-400">
                          Rescatado en: {item.rescueLocation} ({item.intakeDate})
                        </p>
                      </div>
                    </div>

                    {/* Shelter badges */}
                    <div className="flex flex-wrap gap-2 text-[11px]">
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                        <Scissors className="w-3 h-3" />
                        <span>Esterilizado on-chain</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center gap-1">
                        <Syringe className="w-3 h-3" />
                        <span>Vacunas al día</span>
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20 flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Chip {pet.microchip}</span>
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80 leading-relaxed">
                      "{item.shelterNotes}"
                    </p>

                    {/* Health events timeline preview */}
                    <div className="text-xs space-y-1.5 pt-1">
                      <span className="text-slate-400 text-[11px] font-semibold block">
                        Eventos clínicos firmados en refugio:
                      </span>
                      {pet.events.map((ev) => (
                        <div key={ev.id} className="flex items-center justify-between text-[11px] text-slate-300">
                          <span className="truncate">• {ev.title}</span>
                          <span className="text-slate-500 font-mono shrink-0 ml-2">{ev.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setSelectedShelterPet(item);
                        setIsCertificateOpen(true);
                      }}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-300 text-xs font-semibold transition flex items-center gap-1.5"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Ver Certificado</span>
                    </button>

                    <button
                      onClick={() => handleOpenAdoption(item)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/30 transition flex items-center gap-1.5"
                    >
                      <HeartHandshake className="w-4 h-4" />
                      <span>Entregar en Adopción</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Adoption Transfer Modal */}
      {isAdoptionModalOpen && selectedShelterPet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-3xl p-6 sm:p-7 shadow-2xl text-slate-100 my-8">
            <button
              onClick={() => setIsAdoptionModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Entregar en Adopción</h3>
                <p className="text-xs text-slate-400">
                  Transferir historia clínica completa de {selectedShelterPet.pet.name} al adoptante
                </p>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700 flex items-center gap-3">
                <img
                  src={selectedShelterPet.pet.photo}
                  alt={selectedShelterPet.pet.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{selectedShelterPet.pet.name}</h4>
                  <p className="text-slate-400">
                    ID On-Chain: {selectedShelterPet.pet.onChainId} · Chip: {selectedShelterPet.pet.microchip}
                  </p>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Nombre Completo del Adoptante *
                </label>
                <input
                  type="text"
                  value={adopterName}
                  onChange={(e) => setAdopterName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Billetera del Adoptante en Avalanche Fuji (Chain ID 43113) *
                </label>
                <input
                  type="text"
                  value={adopterWallet}
                  onChange={(e) => setAdopterWallet(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs font-mono text-white focus:outline-none focus:border-[#E84142]"
                />
              </div>

              <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  El adoptante recibirá un Soulbound Health Certificate verificado con todos los procedimientos realizados durante el rescate.
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAdoptionModalOpen(false)}
                  className="py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={() => setIsSigningOpen(true)}
                  className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg transition flex items-center gap-1.5"
                >
                  <span>Firmar Traspaso de Adopción</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Verified Certificate Modal */}
      {isCertificateOpen && selectedShelterPet && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-md bg-white text-slate-900 rounded-3xl p-6 shadow-2xl my-8">
            <button
              onClick={() => setIsCertificateOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Certificate Template */}
            <div className="border-4 border-double border-slate-300 p-5 rounded-2xl text-center space-y-4">
              <div className="flex items-center justify-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#E84142]"></span>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
                  PetChain · Red Avalanche Fuji
                </span>
              </div>

              <div>
                <h3 className="text-xl font-black text-slate-900 tracking-tight">
                  CERTIFICADO DE SALUD Y ADOPCIÓN
                </h3>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  Registro Inmutable en Smart Contract ERC-5192
                </p>
              </div>

              <div className="py-2">
                <img
                  src={selectedShelterPet.pet.photo}
                  alt={selectedShelterPet.pet.name}
                  className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-rose-100 shadow-md"
                />
                <h4 className="text-lg font-extrabold text-slate-900 mt-2">
                  {selectedShelterPet.pet.name}
                </h4>
                <p className="text-xs text-slate-600">
                  ID On-Chain: <strong>{selectedShelterPet.pet.onChainId}</strong> · Microchip: <strong>{selectedShelterPet.pet.microchip}</strong>
                </p>
              </div>

              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-left space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-slate-500">Especie y Raza:</span>
                  <span className="font-semibold text-slate-800">{selectedShelterPet.pet.breed}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Esterilización Quirúrgica:</span>
                  <span className="font-semibold text-emerald-700">Acreditada On-Chain ✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Vacunación Antirrábica:</span>
                  <span className="font-semibold text-emerald-700">SAG Certificado ✓</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Refugio Emisor:</span>
                  <span className="font-semibold text-slate-800">Patitas Libres (Peñalolén)</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-mono">Hash: 0xaa11bb22cc33...</span>
                <span className="text-emerald-700 font-bold">100% Verificado</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
              >
                <Download className="w-4 h-4" />
                <span>Imprimir Certificado</span>
              </button>
              <button
                onClick={() => setIsCertificateOpen(false)}
                className="py-2.5 px-4 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold text-xs transition"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Signature Modal */}
      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Traspaso On-Chain de Adopción"
        actionDescription={`Acreditar entrega en adopción de ${selectedShelterPet?.pet.name} a ${adopterName} (${adopterWallet.slice(0, 6)}...${adopterWallet.slice(-4)})`}
        signerName="Refugio Patitas Libres (Peñalolén)"
        signerAddress={walletAddress}
        onConfirm={handleConfirmOnChain}
        onSuccess={() => {
          setIsSigningOpen(false);
          setIsAdoptionModalOpen(false);
          setCurrentRole('owner');
        }}
      />
    </div>
  );
};
