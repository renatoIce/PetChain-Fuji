import React, { useState } from 'react';
import { Pet, ClinicalEvent } from '../../types';
import { useApp } from '../../context/AppContext';
import {
  ShieldCheck,
  QrCode,
  Share2,
  ArrowRightLeft,
  Calendar,
  AlertTriangle,
  Pill,
  Syringe,
  FileText,
  KeyRound,
  Shield,
  Activity,
  CheckCircle2,
  Clock,
  Lock,
  Unlock,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Download,
  Plus,
  Trash2,
  Zap,
} from 'lucide-react';
import { TransferPetModal } from './TransferPetModal';
import { ShareSummaryModal } from './ShareSummaryModal';
import { GrantAccessModal } from './GrantAccessModal';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

interface PetDetailViewProps {
  pet: Pet;
  onBack?: () => void;
}

type TabType = 'historia' | 'salud' | 'tratamientos' | 'vacunas' | 'documentos' | 'permisos' | 'seguro';

export const PetDetailView: React.FC<PetDetailViewProps> = ({ pet, onBack }) => {
  const { revokePermission, processInsuranceClaim, walletAddress, addToast } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('historia');
  
  // Modals state
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isGrantAccessOpen, setIsGrantAccessOpen] = useState(false);
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);
  
  // State for decrypted documents
  const [decryptedDocs, setDecryptedDocs] = useState<Record<string, boolean>>({});
  
  // State for expanded technical on-chain verification in timeline
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});

  // Medication dose checked simulation
  const [doseTaken, setDoseTaken] = useState<Record<string, boolean>>({ 'med-1': true });

  const toggleTechnical = (id: string) => {
    setExpandedEvents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleDecrypt = (docId: string) => {
    setDecryptedDocs((prev) => ({ ...prev, [docId]: !prev[docId] }));
    if (!decryptedDocs[docId]) {
      addToast({
        title: 'Documento descifrado',
        message: 'Acceso autorizado verificado con la llave privada de la wallet.',
        type: 'success',
      });
    }
  };

  const handleMarkDose = (medId: string) => {
    setDoseTaken((prev) => ({ ...prev, [medId]: true }));
    addToast({
      title: 'Toma registrada en el carnet',
      message: 'Dosis del día completada con éxito.',
      type: 'success',
    });
  };

  const tabs: Array<{ id: TabType; label: string; icon: React.ReactNode; count?: number }> = [
    { id: 'historia', label: 'Historia', icon: <Activity className="w-4 h-4" />, count: pet.events.length },
    { id: 'salud', label: 'Salud & Peso', icon: <Activity className="w-4 h-4" /> },
    { id: 'tratamientos', label: 'Tratamientos', icon: <Pill className="w-4 h-4" />, count: pet.medications.length },
    { id: 'vacunas', label: 'Vacunas', icon: <Syringe className="w-4 h-4" />, count: pet.vaccines.length },
    { id: 'documentos', label: 'Documentos', icon: <FileText className="w-4 h-4" />, count: pet.documents.length },
    { id: 'permisos', label: 'Permisos', icon: <KeyRound className="w-4 h-4" />, count: pet.permissions.filter(p => p.status === 'activo').length },
    { id: 'seguro', label: 'Seguro USDC', icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Reminder Banner */}
      {pet.healthSummary.nextCheckup && (
        <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-3 text-amber-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white uppercase tracking-wider block">
                Recordatorio de Salud
              </span>
              <p className="text-xs text-amber-100 font-medium">
                {pet.healthSummary.nextCheckup} ({pet.healthSummary.nextCheckupDate})
              </p>
            </div>
          </div>
          <button
            onClick={() => setActiveTab('historia')}
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-xs font-semibold transition shrink-0"
          >
            Ver Detalle
          </button>
        </div>
      )}

      {/* Pet Header Card */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-700/80 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-gradient-to-bl from-[#E84142]/10 via-rose-500/5 to-transparent rounded-full blur-2xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="relative group">
              <img
                src={pet.photo}
                alt={pet.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover ring-4 ring-slate-800 shadow-xl"
              />
              <button
                onClick={() => setIsQRModalOpen(true)}
                className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-slate-900/90 border border-slate-700 text-white hover:text-rose-400 hover:scale-105 transition shadow-lg"
                title="Ver Código QR"
              >
                <QrCode className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {pet.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#E84142]/20 text-[#E84142] border border-[#E84142]/30">
                  {pet.onChainId}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Historia Verificada</span>
                </span>
              </div>

              <p className="text-sm text-slate-300 font-medium">
                {pet.breed} · {pet.gender === 'hembra' ? 'Hembra ♀' : 'Macho ♂'} · {pet.ageYears} años
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1 font-mono">
                <span>Microchip: <strong className="text-slate-200">{pet.microchip}</strong></span>
                <span className="hidden sm:inline text-slate-700">|</span>
                <span>Tutor: <strong className="text-slate-200">{pet.ownerName}</strong></span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            <button
              onClick={() => setIsQRModalOpen(true)}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              <QrCode className="w-4 h-4 text-rose-400" />
              <span>QR Pasaporte</span>
            </button>

            <button
              onClick={() => setIsShareOpen(true)}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              <Share2 className="w-4 h-4 text-blue-400" />
              <span>Compartir Resumen</span>
            </button>

            <button
              onClick={() => setIsTransferOpen(true)}
              className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-amber-300 border border-amber-500/30 text-xs font-semibold transition flex items-center justify-center gap-1.5"
            >
              <ArrowRightLeft className="w-4 h-4 text-amber-400" />
              <span>Transferir Historia</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap flex items-center gap-2 ${
                  isActive
                    ? 'bg-[#E84142] text-white shadow-md'
                    : 'bg-slate-800/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? 'bg-black/20 text-white' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab 1: Historia (Timeline) */}
      {activeTab === 'historia' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <span>Línea de Tiempo Sanitaria</span>
              <span className="text-xs font-normal text-slate-400">
                ({pet.events.length} registros certificados en Fuji)
              </span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              Contrato: 0x42f7...89e2
            </span>
          </div>

          <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:left-3 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-800">
            {pet.events.map((event) => {
              const isExpanded = expandedEvents[event.id];
              return (
                <div key={event.id} className="relative group">
                  {/* Pin icon */}
                  <div className="absolute -left-6 sm:-left-8 top-1.5 w-6 h-6 rounded-full bg-slate-900 border-2 border-[#E84142] flex items-center justify-center text-[#E84142] shadow-md group-hover:scale-110 transition-transform">
                    <span className="w-2 h-2 rounded-full bg-[#E84142]"></span>
                  </div>

                  {/* Event card */}
                  <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 transition shadow-md space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-lg bg-slate-800 text-slate-300 uppercase tracking-wider">
                          {event.type}
                        </span>
                        <h4 className="font-bold text-base text-white">{event.title}</h4>
                      </div>
                      <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-slate-500" />
                        {event.date}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {event.description}
                    </p>

                    {event.medicationPrescribed && (
                      <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60 text-xs text-slate-300 space-y-1">
                        <div className="flex items-center gap-2 text-rose-400 font-semibold">
                          <Pill className="w-3.5 h-3.5" />
                          <span>Medicación Recetada:</span>
                        </div>
                        <p>{event.medicationPrescribed}</p>
                      </div>
                    )}

                    {/* Doctor stamp and signature */}
                    <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-emerald-400 font-medium">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Firmado por {event.vetName} ✓</span>
                        <span className="text-slate-500 text-[11px]">({event.vetColmevet})</span>
                      </div>
                      <div className="text-slate-400 text-[11px]">
                        {event.vetClinic} · {event.vetAddress.split(',')[0]}
                      </div>
                    </div>

                    {/* Collapsible Technical On-chain box */}
                    <div className="pt-1">
                      <button
                        onClick={() => toggleTechnical(event.id)}
                        className="text-[11px] text-slate-400 hover:text-slate-200 font-mono flex items-center gap-1 transition"
                      >
                        <span>{isExpanded ? 'Ocultar' : 'Ver'} verificación criptográfica en Avalanche</span>
                        {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                      </button>

                      {isExpanded && (
                        <div className="mt-2 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono space-y-1.5 animate-fade-in">
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Hash de Transacción:</span>
                            <a
                              href={`https://subnets-test.avax.network/c-chain/tx/${event.txHash}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#E84142] hover:underline flex items-center gap-1 truncate max-w-[240px]"
                            >
                              <span>{event.txHash}</span>
                              <ExternalLink className="w-3 h-3 shrink-0" />
                            </a>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Bloque Fuji:</span>
                            <span className="text-slate-300">#{event.blockNumber}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-500">Firma Criptográfica:</span>
                            <span className="text-emerald-400 font-semibold">ECDSA secp256k1 Válida</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Salud & Peso */}
      {activeTab === 'salud' && (
        <div className="space-y-6">
          {/* Weight Evolution Chart */}
          <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Activity className="w-4 h-4 text-rose-400" />
                  <span>Evolución del Peso en el Tiempo</span>
                </h3>
                <p className="text-xs text-slate-400">
                  Control ponderal en cada consulta médica on-chain
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400">Último peso:</span>
                <span className="text-xl font-bold text-white">
                  {pet.healthSummary.lastWeight} {pet.healthSummary.weightUnit}
                </span>
                <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  Óptimo
                </span>
              </div>
            </div>

            {/* Custom Responsive SVG Chart */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="h-44 w-full">
                <svg className="w-full h-full" viewBox="0 0 500 160" preserveAspectRatio="none">
                  {/* Grid lines */}
                  <line x1="40" y1="20" x2="480" y2="20" stroke="#1e293b" strokeDasharray="4 4" />
                  <line x1="40" y1="60" x2="480" y2="60" stroke="#1e293b" strokeDasharray="4 4" />
                  <line x1="40" y1="100" x2="480" y2="100" stroke="#1e293b" strokeDasharray="4 4" />
                  <line x1="40" y1="140" x2="480" y2="140" stroke="#334155" />

                  {/* Y Axis Labels */}
                  <text x="30" y="24" fill="#64748b" fontSize="10" textAnchor="end">28kg</text>
                  <text x="30" y="64" fill="#64748b" fontSize="10" textAnchor="end">26kg</text>
                  <text x="30" y="104" fill="#64748b" fontSize="10" textAnchor="end">24kg</text>
                  <text x="30" y="144" fill="#64748b" fontSize="10" textAnchor="end">22kg</text>

                  {/* Gradient area */}
                  <defs>
                    <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E84142" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#E84142" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Area fill */}
                  <polygon
                    points="60,100 150,84 250,72 350,64 450,56 450,140 60,140"
                    fill="url(#weightGrad)"
                  />

                  {/* Polyline */}
                  <polyline
                    fill="none"
                    stroke="#E84142"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points="60,100 150,84 250,72 350,64 450,56"
                  />

                  {/* Dots & Labels */}
                  {[
                    { x: 60, y: 100, w: '24.0 kg', d: 'Mar 25' },
                    { x: 150, y: 84, w: '24.8 kg', d: 'Sep 25' },
                    { x: 250, y: 72, w: '25.4 kg', d: 'Mar 26' },
                    { x: 350, y: 64, w: '25.8 kg', d: 'Jul 26' },
                    { x: 450, y: 56, w: '26.2 kg', d: 'Oct 26' },
                  ].map((pt, idx) => (
                    <g key={idx}>
                      <circle cx={pt.x} cy={pt.y} r="5" fill="#E84142" stroke="#0F172A" strokeWidth="2" />
                      <text x={pt.x} y={pt.y - 10} fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                        {pt.w}
                      </text>
                      <text x={pt.x} y={155} fill="#94a3b8" fontSize="9" textAnchor="middle">
                        {pt.d}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>

          {/* Allergies and Chronic conditions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                  <span>Alergias Conocidas</span>
                </h4>
                <span className="text-xs text-red-400 bg-red-500/10 px-2 py-0.5 rounded-full border border-red-500/20 font-medium">
                  {pet.allergies.length} Registradas
                </span>
              </div>

              {pet.allergies.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  Sin alergias diagnosticadas registradas on-chain.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {pet.allergies.map((allergy) => (
                    <div key={allergy.id} className="p-3.5 rounded-2xl bg-red-950/20 border border-red-900/40 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-semibold">
                        <span className="text-red-300">{allergy.allergen}</span>
                        <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 text-[10px] uppercase font-bold tracking-wider">
                          Severidad {allergy.severity}
                        </span>
                      </div>
                      <p className="text-slate-300">{allergy.notes}</p>
                      <span className="text-[11px] text-slate-400 block pt-1">
                        Diagnosticado: {allergy.diagnosedDate} por {allergy.diagnosedBy}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm flex items-center gap-2">
                  <Activity className="w-4 h-4 text-blue-400" />
                  <span>Condiciones Crónicas</span>
                </h4>
                <span className="text-xs text-blue-400 bg-blue-500/10 px-2 py-0.5 rounded-full border border-blue-500/20 font-medium">
                  {pet.chronicConditions.length} Registradas
                </span>
              </div>

              {pet.chronicConditions.length === 0 ? (
                <p className="text-xs text-slate-400 italic py-2">
                  Sin condiciones crónicas detectadas.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {pet.chronicConditions.map((cond) => (
                    <div key={cond.id} className="p-3.5 rounded-2xl bg-blue-950/20 border border-blue-900/40 text-xs space-y-1.5">
                      <div className="flex items-center justify-between font-semibold">
                        <span className="text-blue-200">{cond.condition}</span>
                        <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] uppercase font-bold tracking-wider">
                          {cond.status}
                        </span>
                      </div>
                      <p className="text-slate-300">{cond.notes}</p>
                      <span className="text-[11px] text-slate-400 block pt-1">
                        Bajo seguimiento desde {cond.since}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Tratamientos & Medicación */}
      {activeTab === 'tratamientos' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Pill className="w-4 h-4 text-rose-400" />
                <span>Tratamientos Activos y Posología</span>
              </h3>
              <p className="text-xs text-slate-400">
                Prescripciones vigentes con recordatorios y dosis programadas
              </p>
            </div>
          </div>

          {pet.medications.length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="font-bold text-white text-sm">Sin tratamientos activos</h4>
              <p className="text-xs text-slate-400">
                {pet.name} no tiene medicamentos prescritos actualmente.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pet.medications.map((med) => {
                const isTaken = doseTaken[med.id];
                const progressPercent = Math.round((med.currentDay / med.totalDays) * 100);

                return (
                  <div key={med.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          Tratamiento en Curso
                        </span>
                        <h4 className="text-lg font-bold text-white mt-1.5">{med.name}</h4>
                        <p className="text-xs text-slate-400 font-medium">
                          {med.dose} · {med.frequency}
                        </p>
                      </div>

                      <button
                        onClick={() => handleMarkDose(med.id)}
                        className={`p-2.5 rounded-2xl border transition flex items-center gap-1.5 text-xs font-semibold ${
                          isTaken
                            ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:border-[#E84142]'
                        }`}
                      >
                        <CheckCircle2 className={`w-4 h-4 ${isTaken ? 'text-emerald-400' : 'text-slate-400'}`} />
                        <span>{isTaken ? 'Dosis de hoy ✓' : 'Marcar toma'}</span>
                      </button>
                    </div>

                    {/* Progress Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Progreso del tratamiento:</span>
                        <span className="text-white font-bold">
                          Día {med.currentDay} de {med.totalDays} ({progressPercent}%)
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#E84142] to-rose-500 rounded-full transition-all duration-500"
                          style={{ width: `${progressPercent}%` }}
                        ></div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 text-xs space-y-1">
                      <span className="text-slate-400 block text-[11px]">Indicaciones médicas:</span>
                      <p className="text-slate-200">{med.indications}</p>
                      <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400">
                        <span>Horarios: <strong>{med.reminderTime}</strong></span>
                        <span>Prescrito por: {med.prescribedBy}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 4: Vacunas & Controles */}
      {activeTab === 'vacunas' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Syringe className="w-4 h-4 text-emerald-400" />
                <span>Carnet de Vacunación Oficial On-Chain</span>
              </h3>
              <p className="text-xs text-slate-400">
                Validado bajo normativa del SAG y Colegio Médico Veterinario
              </p>
            </div>
            <button
              onClick={() => setIsShareOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Descargar Certificado Vacunal</span>
            </button>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900 shadow-xl">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950/80 text-[11px] font-semibold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4">Vacuna</th>
                  <th className="py-3.5 px-4">Lote / SAG</th>
                  <th className="py-3.5 px-4">Aplicada</th>
                  <th className="py-3.5 px-4">Próximo Vencimiento</th>
                  <th className="py-3.5 px-4">Clínica & Vet</th>
                  <th className="py-3.5 px-4">Estado</th>
                  <th className="py-3.5 px-4 text-right">Verificación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {pet.vaccines.map((v) => (
                  <tr key={v.id} className="hover:bg-slate-800/40 transition">
                    <td className="py-3.5 px-4 font-bold text-white">
                      {v.name}
                      {v.mandatoryByLaw && (
                        <span className="block text-[10px] text-rose-400 font-normal">
                          Obligatoria por ley
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-300">{v.batch}</td>
                    <td className="py-3.5 px-4 font-mono text-slate-400">{v.appliedDate}</td>
                    <td className="py-3.5 px-4 font-mono font-bold text-slate-200">{v.nextDueDate}</td>
                    <td className="py-3.5 px-4">
                      <div className="text-slate-200">{v.clinic}</div>
                      <div className="text-[11px] text-slate-500">{v.vet}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      {v.status === 'al_dia' && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[11px] font-bold">
                          Al día ✓
                        </span>
                      )}
                      {v.status === 'por_vencer' && (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 text-[11px] font-bold">
                          Por vencer
                        </span>
                      )}
                      {v.status === 'vencida' && (
                        <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 text-[11px] font-bold">
                          Vencida
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href={`https://subnets-test.avax.network/c-chain/tx/${v.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#E84142] hover:text-[#ff5c5d] font-mono text-[11px]"
                      >
                        <span>Fuji #{v.txHash.slice(2, 8)}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 5: Documentos Cifrados */}
      {activeTab === 'documentos' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Lock className="w-4 h-4 text-purple-400" />
                <span>Exámenes y Radiografías Cifrados</span>
              </h3>
              <p className="text-xs text-slate-400">
                Almacenados en IPFS con cifrado asimétrico controlado por tu wallet
              </p>
            </div>
          </div>

          {pet.documents.length === 0 ? (
            <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 text-center space-y-2">
              <FileText className="w-8 h-8 text-slate-500 mx-auto" />
              <h4 className="font-bold text-white text-sm">Sin exámenes adjuntos</h4>
              <p className="text-xs text-slate-400">
                Los informes clínicos radiológicos o ecográficos aparecerán aquí cifrados.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pet.documents.map((doc) => {
                const isDecrypted = decryptedDocs[doc.id];
                return (
                  <div key={doc.id} className="p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                          {doc.type}
                        </span>
                        <h4 className="text-base font-bold text-white mt-1.5">{doc.title}</h4>
                        <p className="text-xs text-slate-400">
                          {doc.date} · {doc.clinic} ({doc.size})
                        </p>
                      </div>

                      <button
                        onClick={() => handleDecrypt(doc.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 border ${
                          isDecrypted
                            ? 'bg-purple-500/20 border-purple-500/40 text-purple-300'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white hover:border-purple-400'
                        }`}
                      >
                        {isDecrypted ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                        <span>{isDecrypted ? 'Cifrar de nuevo' : 'Descifrar'}</span>
                      </button>
                    </div>

                    {isDecrypted ? (
                      <div className="space-y-2 animate-fade-in">
                        <div className="rounded-2xl overflow-hidden border border-slate-700 aspect-video bg-black relative">
                          <img
                            src={doc.previewUrl}
                            alt={doc.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[10px] text-white font-mono">
                            CID: {doc.ipfsHash.slice(0, 12)}...
                          </div>
                        </div>
                        <div className="text-[11px] text-slate-400 flex items-center justify-between">
                          <span>Certificado por: {doc.vet}</span>
                          <span className="text-emerald-400 font-medium">Clave verificada ✓</span>
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 rounded-2xl bg-slate-950/80 border border-dashed border-slate-800 text-center space-y-2">
                        <Lock className="w-6 h-6 text-slate-600 mx-auto" />
                        <p className="text-xs text-slate-400">
                          Archivo bloqueado criptográficamente. Haz clic en "Descifrar" para ver la radiografía.
                        </p>
                        <span className="font-mono text-[10px] text-slate-600 block">
                          IPFS CID: {doc.ipfsHash.slice(0, 18)}...
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Tab 6: Permisos & Soberanía */}
      {activeTab === 'permisos' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-emerald-400" />
                <span>Control de Permisos de Acceso</span>
              </h3>
              <p className="text-xs text-slate-400">
                Tú decides qué clínica, guardería o seguro puede ver o editar la historia clínica
              </p>
            </div>
            <button
              onClick={() => setIsGrantAccessOpen(true)}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-semibold text-xs shadow-md transition flex items-center gap-1.5 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>Otorgar Acceso</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {pet.permissions.map((perm) => {
              const isRevoked = perm.status === 'revocado';
              return (
                <div
                  key={perm.id}
                  className={`p-4 sm:p-5 rounded-2xl border transition shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isRevoked
                      ? 'bg-slate-950/60 border-slate-800/60 opacity-60'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-white text-sm">{perm.entityName}</h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                        isRevoked
                          ? 'bg-red-500/20 text-red-400 border border-red-500/30'
                          : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      }`}>
                        {perm.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                      <span>Nivel: <strong className="text-slate-200 capitalize">{perm.accessLevel.replace('_', ' ')}</strong></span>
                      <span className="text-slate-700">|</span>
                      <span>Wallet: <strong className="font-mono text-slate-300">{perm.walletAddress.slice(0, 6)}...{perm.walletAddress.slice(-4)}</strong></span>
                      <span className="text-slate-700">|</span>
                      <span>Vence: <strong className="text-slate-300">{perm.expiresAt}</strong></span>
                    </div>
                  </div>

                  <div>
                    {!isRevoked && (
                      <button
                        onClick={() => revokePermission(pet.id, perm.id)}
                        className="py-2 px-3.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/30 text-xs font-semibold transition flex items-center gap-1.5"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Revocar Acceso</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 7: Seguro & Liquidación USDC */}
      {activeTab === 'seguro' && (
        <div className="space-y-5">
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E84142]/20 border border-[#E84142]/40 flex items-center justify-center text-[#E84142]">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{pet.insurance.company}</h3>
                  <p className="text-xs text-slate-400">
                    Póliza N° {pet.insurance.policyNumber} · {pet.insurance.planName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Póliza Activa en Fuji
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-1">Cobertura de Procedimientos:</span>
                <span className="text-xl font-bold text-white">{pet.insurance.coveragePercent}%</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-1">Tope Anual Disponible:</span>
                <span className="text-xl font-bold text-emerald-400">
                  ${(pet.insurance.annualLimitCLP - pet.insurance.annualUsedCLP).toLocaleString('es-CL')} CLP
                </span>
              </div>
              <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400 block mb-1">Moneda de Liquidación:</span>
                <span className="text-xl font-bold text-blue-400">USDC (Avalanche Fuji)</span>
              </div>
            </div>

            {/* Last Reimbursement */}
            {pet.insurance.lastReimbursement && (
              <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-900/40 text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 font-bold text-emerald-400 text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Último Reembolso Liquidado Automáticamente</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold font-mono">
                    {pet.insurance.lastReimbursement.status}
                  </span>
                </div>

                <p className="text-slate-200">
                  Procedimiento: <strong>{pet.insurance.lastReimbursement.procedure}</strong> ({pet.insurance.lastReimbursement.date})
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-emerald-900/30 text-[11px] font-mono">
                  <span>Monto: ${pet.insurance.lastReimbursement.amountCLP.toLocaleString('es-CL')} CLP ({pet.insurance.lastReimbursement.amountUSDC} USDC)</span>
                  <a
                    href={`https://subnets-test.avax.network/c-chain/tx/${pet.insurance.lastReimbursement.txHash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#E84142] hover:underline flex items-center gap-1"
                  >
                    <span>Tx USDC Fuji</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Sub-modals */}
      <TransferPetModal
        isOpen={isTransferOpen}
        onClose={() => setIsTransferOpen(false)}
        pet={pet}
      />

      <ShareSummaryModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        pet={pet}
      />

      <GrantAccessModal
        isOpen={isGrantAccessOpen}
        onClose={() => setIsGrantAccessOpen(false)}
        pet={pet}
      />

      {/* QR Modal */}
      {isQRModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-sm bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl text-center text-slate-100">
            <h3 className="text-lg font-bold text-white mb-1">Pasaporte On-Chain de {pet.name}</h3>
            <p className="text-xs text-slate-400 mb-4">Escanea para verificar en Avalanche Fuji</p>

            <div className="p-4 bg-white rounded-2xl mx-auto w-48 h-48 flex items-center justify-center shadow-lg">
              <svg className="w-40 h-40" viewBox="0 0 100 100" fill="none">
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
            </div>

            <div className="mt-3 font-mono text-xs text-rose-400 font-bold">
              ID On-Chain {pet.onChainId}
            </div>

            <button
              onClick={() => setIsQRModalOpen(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs transition"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
