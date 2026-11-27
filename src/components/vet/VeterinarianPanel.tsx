import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EventType } from '../../types';
import {
  Stethoscope,
  QrCode,
  ShieldCheck,
  Zap,
  CheckCircle2,
  FilePlus2,
  Clock,
  Calendar,
  AlertTriangle,
  Pill,
  Sparkles,
  Paperclip,
  Activity,
  User,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

export const VeterinarianPanel: React.FC = () => {
  const { pets, selectedPetId, setSelectedPetId, selectedPet, addClinicalEvent, walletAddress, addToast } = useApp();

  // QR Scan simulation state
  const [isScanning, setIsScanning] = useState(false);
  const [scanAuthorized, setScanAuthorized] = useState(true);

  // New Clinical Entry Form state
  const [eventType, setEventType] = useState<EventType>('consulta');
  const [title, setTitle] = useState('Control de Evolución Otitis y Alta Médica');
  const [description, setDescription] = useState('Canal auditivo limpio tras 10 días de tratamiento con gotas óticas. Citología de control negativa para Malassezia. Se da de alta y se aconseja limpieza preventiva quincenal.');
  const [medication, setMedication] = useState('Limpiador ótico fisiológico con clorhexidina');
  const [dose, setDose] = useState('2 veces por semana tras baño');
  const [nextDate, setNextDate] = useState('2026-11-20');
  const [hasAttachment, setHasAttachment] = useState(true);
  const [isSigningOpen, setIsSigningOpen] = useState(false);

  const simulateScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setScanAuthorized(true);
      setSelectedPetId('pet-1');
      addToast({
        title: 'Escaneo QR Autorizado',
        message: 'Acceso a historia clínica concedido por el Smart Contract de PetChain.',
        type: 'success',
      });
    }, 900);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    setIsSigningOpen(true);
  };

  const handleConfirmOnChain = async () => {
    const tx = await addClinicalEvent(selectedPetId, {
      type: eventType,
      title,
      date: new Date().toISOString().split('T')[0],
      vetName: 'Dra. Ana Rojas',
      vetColmevet: 'Colmevet N° 8492',
      vetClinic: 'Clínica Veterinaria VetSur',
      vetAddress: 'Av. Providencia 1420, Providencia, Santiago',
      description,
      medicationPrescribed: medication || undefined,
      dose: dose || undefined,
    });
    return tx;
  };

  return (
    <div className="space-y-6">
      {/* Vet Verified Doctor Banner */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-700/80 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-blue-500/20 border border-blue-500/40 flex items-center justify-center text-blue-400 shrink-0">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-bold text-white">Dra. Ana Rojas</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Colmevet N° 8492 · Habilitada</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Clínica Veterinaria VetSur · Av. Providencia 1420, Santiago · Wallet: 0x1b89...74e2
            </p>
          </div>
        </div>

        {/* Action: Simulate QR Scan */}
        <button
          onClick={simulateScan}
          disabled={isScanning}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-blue-900/30 transition flex items-center gap-2 self-start md:self-auto"
        >
          {isScanning ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              <span>Escaneando QR y verificando firma...</span>
            </>
          ) : (
            <>
              <QrCode className="w-4 h-4" />
              <span>Simular Escaneo QR de Paciente</span>
            </>
          )}
        </button>
      </div>

      {/* Main Vet workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Recent Patients & Selected Patient Medical Context */}
        <div className="lg:col-span-5 space-y-4">
          {/* Recent Patients */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-md space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>Pacientes en Consulta</span>
              <span className="text-[11px] font-mono text-emerald-400">Acceso Concedido ✓</span>
            </h3>

            <div className="space-y-2">
              {pets.map((p) => {
                const isSelected = p.id === selectedPetId;
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelectedPetId(p.id)}
                    className={`w-full p-3 rounded-2xl border text-left transition flex items-center justify-between ${
                      isSelected
                        ? 'bg-slate-800 border-[#E84142] ring-1 ring-[#E84142]/40'
                        : 'bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-700"
                      />
                      <div>
                        <div className="font-bold text-white text-sm flex items-center gap-1.5">
                          <span>{p.name}</span>
                          <span className="text-[10px] font-mono text-rose-400">{p.onChainId}</span>
                        </div>
                        <p className="text-[11px] text-slate-400">
                          {p.breed} · Tutor: {p.ownerName}
                        </p>
                      </div>
                    </div>

                    <div className="text-right text-[11px]">
                      <span className="text-emerald-400 font-semibold block">Acceso Total</span>
                      <span className="text-slate-500 font-mono">Fuji 43113</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Context Card */}
          {selectedPet && (
            <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-400" />
                  <h4 className="font-bold text-white text-sm">
                    Contexto Clínico de {selectedPet.name}
                  </h4>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">
                  Microchip: {selectedPet.microchip}
                </span>
              </div>

              {/* Critical Alerts Banner */}
              {selectedPet.allergies.length > 0 && (
                <div className="p-3 rounded-xl bg-red-950/30 border border-red-900/50 text-xs text-red-300 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">¡ALERTA CRÍTICA DE ALERGIA!</span>
                    <span>{selectedPet.allergies[0].allergen} ({selectedPet.allergies[0].notes})</span>
                  </div>
                </div>
              )}

              {/* Key Medical Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Último Peso:</span>
                  <span className="font-bold text-white text-sm">
                    {selectedPet.healthSummary.lastWeight} kg
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Estado Vacunal:</span>
                  <span className="font-bold text-emerald-400 text-sm">Al día ✓</span>
                </div>
              </div>

              {/* Prior Events Snapshot */}
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-2">
                  Historial previo verificado ({selectedPet.events.length} atenciones):
                </span>
                <div className="space-y-2 max-h-56 overflow-y-auto pr-1 no-scrollbar text-xs">
                  {selectedPet.events.map((ev) => (
                    <div key={ev.id} className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80">
                      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span className="text-rose-400 font-bold uppercase">{ev.type}</span>
                        <span>{ev.date}</span>
                      </div>
                      <p className="font-semibold text-white mt-0.5">{ev.title}</p>
                      <p className="text-slate-400 text-[11px] line-clamp-2 mt-0.5">{ev.description}</p>
                      <div className="mt-1 pt-1 border-t border-slate-800/60 text-[10px] text-slate-500 flex justify-between">
                        <span>{ev.vetName}</span>
                        <span className="text-emerald-400">Firmado on-chain ✓</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: New Clinical Entry Form */}
        <div className="lg:col-span-7">
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E84142]/20 border border-[#E84142]/40 flex items-center justify-center text-[#E84142]">
                  <FilePlus2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Nuevo Registro Clínico</h3>
                  <p className="text-xs text-slate-400">
                    Firmar y registrar de forma inmutable en Avalanche Fuji para {selectedPet?.name}
                  </p>
                </div>
              </div>

              <span className="px-2.5 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-mono">
                Gas: ~0.0004 AVAX
              </span>
            </div>

            <form onSubmit={handleRegisterSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Tipo de Atención *
                  </label>
                  <select
                    value={eventType}
                    onChange={(e) => setEventType(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                  >
                    <option value="consulta">Consulta Médica General</option>
                    <option value="vacuna">Vacunación Oficial</option>
                    <option value="cirugia">Cirugía / Procedimiento</option>
                    <option value="examen">Examen Clínico / Lab</option>
                    <option value="tratamiento">Tratamiento Específico</option>
                    <option value="peso">Control de Peso Ponderal</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Título o Motivo de Atención *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Descripción Clínica y Diagnóstico *
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm text-white focus:outline-none focus:border-[#E84142] leading-relaxed"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Medicación Prescrita
                  </label>
                  <input
                    type="text"
                    value={medication}
                    onChange={(e) => setMedication(e.target.value)}
                    placeholder="ej. Ciprofloxacino ótico"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Dosis y Frecuencia
                  </label>
                  <input
                    type="text"
                    value={dose}
                    onChange={(e) => setDose(e.target.value)}
                    placeholder="ej. 4 gotas cada 12 hrs por 10 días"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#E84142]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Próximo Control Programado
                  </label>
                  <input
                    type="date"
                    value={nextDate}
                    onChange={(e) => setNextDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm text-white focus:outline-none focus:border-[#E84142]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Adjuntar Archivo Cifrado a IPFS
                  </label>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-800/60 border border-slate-700 text-xs text-slate-300">
                    <Paperclip className="w-4 h-4 text-rose-400" />
                    <span className="truncate">citologia_otitis_control.pdf (1.2 MB)</span>
                    <span className="text-[10px] text-emerald-400 font-bold ml-auto">Listo</span>
                  </div>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Sello con Colmevet 8492 · Firmante institucional</span>
                </div>

                <button
                  type="submit"
                  className="py-3 px-6 rounded-2xl bg-gradient-to-r from-[#E84142] to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-bold text-xs shadow-xl shadow-rose-900/30 transition flex items-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  <span>Firmar y Registrar en Avalanche</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Signature Modal */}
      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Firma Veterinaria en Avalanche Fuji"
        actionDescription={`Firmar registro "${title}" (${eventType}) para el paciente ${selectedPet?.name} (#${selectedPet?.onChainId})`}
        signerName="Dra. Ana Rojas (Colmevet N° 8492)"
        signerAddress={walletAddress}
        onConfirm={handleConfirmOnChain}
        onSuccess={() => {
          setIsSigningOpen(false);
          setTitle('Control general post-tratamiento');
          setDescription('');
        }}
      />
    </div>
  );
};
