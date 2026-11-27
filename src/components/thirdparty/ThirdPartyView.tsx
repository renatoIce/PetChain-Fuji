import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Building2,
  QrCode,
  ShieldCheck,
  ShieldAlert,
  Lock,
  Unlock,
  CheckCircle2,
  Clock,
  ExternalLink,
  DollarSign,
  Zap,
  Eye,
  AlertTriangle,
  ArrowRight,
} from 'lucide-react';
import { AvalancheSignModal } from '../modals/AvalancheSignModal';

type ThirdPartyType = 'aseguradora' | 'guarderia' | 'clinica_nueva';
type AccessState = 'concedido' | 'denegado' | 'expirado';

export const ThirdPartyView: React.FC = () => {
  const { pets, selectedPet, processInsuranceClaim, walletAddress } = useApp();

  const [entityType, setEntityType] = useState<ThirdPartyType>('aseguradora');
  const [accessState, setAccessState] = useState<AccessState>('concedido');
  const [isProcessingClaim, setIsProcessingClaim] = useState(false);
  const [isSigningOpen, setIsSigningOpen] = useState(false);

  const pet = selectedPet || pets[0];

  const handleClaimUSDC = () => {
    setIsSigningOpen(true);
  };

  const handleConfirmOnChain = async () => {
    const tx = await processInsuranceClaim(pet.id, 'Tratamiento Otitis + Ciprofloxacino (Reembolso 80%)', 45000);
    return tx;
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Third-Party Role Selector */}
      <div className="p-5 sm:p-6 rounded-3xl bg-slate-900 border border-slate-700/80 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
              <Building2 className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Portal de Terceros Autorizados</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Acceso restringido y granular mediante Smart Contract en Avalanche Fuji
              </p>
            </div>
          </div>

          {/* Switch Third Party Entity */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                setEntityType('aseguradora');
                setAccessState('concedido');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                entityType === 'aseguradora'
                  ? 'bg-[#E84142] text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              MascotaSegura (Aseguradora)
            </button>
            <button
              onClick={() => {
                setEntityType('guarderia');
                setAccessState('concedido');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                entityType === 'guarderia'
                  ? 'bg-[#E84142] text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              CanHogar (Guardería)
            </button>
            <button
              onClick={() => {
                setEntityType('clinica_nueva');
                setAccessState('concedido');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition ${
                entityType === 'clinica_nueva'
                  ? 'bg-[#E84142] text-white shadow-md'
                  : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              Clínica Nueva (Interconsulta)
            </button>
          </div>
        </div>

        {/* Access state toggle pills (to test Concedido / Denegado / Expirado as requested) */}
        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-slate-400">
            <span>Simular estado del permiso en contrato:</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setAccessState('concedido')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                accessState === 'concedido'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Acceso Concedido</span>
            </button>

            <button
              onClick={() => setAccessState('denegado')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                accessState === 'denegado'
                  ? 'bg-red-500/20 text-red-400 border border-red-500/40'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Acceso Denegado / Revocado</span>
            </button>

            <button
              onClick={() => setAccessState('expirado')}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                accessState === 'expirado'
                  ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                  : 'bg-slate-800/80 text-slate-400 hover:text-white'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Acceso Expirado</span>
            </button>
          </div>
        </div>
      </div>

      {/* Access Denied Variant */}
      {accessState === 'denegado' && (
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-red-900/50 shadow-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-red-500/20 border-2 border-red-500/50 text-red-400 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Acceso Denegado por el Smart Contract</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              El tutor de la mascota revocó el permiso para esta entidad o la dirección wallet no posee autorización criptográfica en la red Avalanche Fuji.
            </p>
          </div>
          <div className="p-3 max-w-sm mx-auto rounded-xl bg-slate-950 font-mono text-xs text-red-400 border border-slate-800">
            Error: PetChainAccessControl: CallerNotAuthorized(0x3cD4...88a1)
          </div>
          <button
            onClick={() => setAccessState('concedido')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
          >
            Restablecer a Acceso Concedido para continuar demo
          </button>
        </div>
      )}

      {/* Access Expired Variant */}
      {accessState === 'expirado' && (
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 border border-amber-900/50 shadow-2xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-500/50 text-amber-400 flex items-center justify-center mx-auto">
            <Clock className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Acceso Temporal Expirado</h3>
            <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
              La ventana de validez establecida por el dueño ha concluido. El tercero debe solicitar una nueva autorización mediante escaneo QR.
            </p>
          </div>
          <button
            onClick={() => setAccessState('concedido')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium"
          >
            Restablecer a Acceso Concedido
          </button>
        </div>
      )}

      {/* Access Granted Variant */}
      {accessState === 'concedido' && (
        <div className="space-y-6 animate-fade-in">
          {/* Consent Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-800/40 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-xs text-emerald-300 block">
                  Datos compartidos con consentimiento soberano del dueño
                </span>
                <p className="text-[11px] text-slate-400">
                  Visualizando únicamente los campos permitidos según el contrato de permisos ERC-5192.
                </p>
              </div>
            </div>

            <div className="text-right text-[11px] font-mono text-slate-400 hidden sm:block">
              Token ID: {pet.onChainId} · Tutor: {pet.ownerName}
            </div>
          </div>

          {/* Case 1: Aseguradora MascotaSegura */}
          {entityType === 'aseguradora' && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span>MascotaSegura · Liquidación Paramétrica de Siniestros</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Procedimientos médicos auditados en tiempo real sobre Fuji
                  </p>
                </div>

                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  Póliza {pet.insurance.policyNumber}
                </span>
              </div>

              {/* Verified procedure eligible for reimbursement */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      Procedimiento Validado On-Chain
                    </span>
                    <h4 className="text-base font-bold text-white mt-1">
                      Consulta y Tratamiento de Otitis Externa Bilateral
                    </h4>
                    <p className="text-xs text-slate-400">
                      Fecha: 12-Oct-2026 · Dra. Ana Rojas (Colmevet N° 8492)
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-slate-400 text-xs block">Monto Solicitado:</span>
                    <span className="text-xl font-bold text-white">$45.000 CLP</span>
                    <span className="text-xs text-emerald-400 block font-semibold">(48.5 USDC)</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Cobertura de póliza:</span>
                    <span className="font-bold text-white">80% de reembolso</span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Billetera del Beneficiario:</span>
                    <span className="font-mono text-slate-300 truncate block">
                      {pet.ownerWallet.slice(0, 8)}...{pet.ownerWallet.slice(-6)}
                    </span>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                    <span className="text-slate-400 block text-[11px]">Liquidación Instantánea:</span>
                    <span className="font-bold text-blue-400">Smart Contract USDC</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={handleClaimUSDC}
                    className="py-3 px-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-900/30 transition flex items-center gap-2"
                  >
                    <DollarSign className="w-4 h-4" />
                    <span>Validar y Liquidar $45.000 CLP (48.5 USDC)</span>
                  </button>
                </div>
              </div>

              {/* Masked private info */}
              <div className="p-4 rounded-2xl bg-slate-950/50 border border-dashed border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span>Historial de peso, alergias ajenas y documentos no relacionados:</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  Bloqueado por consentimiento del dueño
                </span>
              </div>
            </div>
          )}

          {/* Case 2: Guardería CanHogar Las Condes */}
          {entityType === 'guarderia' && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">Guardería CanHogar Las Condes</h3>
                  <p className="text-xs text-slate-400">
                    Check-in Sanitario Rápido: Vacunas requeridas y Alergias alimentarias
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Admisión Permitida ✓
                </span>
              </div>

              {/* Vaccine validation for daycare */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                  Esquema Obligatorio para Ingreso a Guardería:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40">
                    <span className="font-bold text-white block">Vacuna Óctuple</span>
                    <span className="text-emerald-400 font-semibold text-[11px]">Vigente hasta Nov 2026</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Lote: A4821</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40">
                    <span className="font-bold text-white block">Vacuna Antirrábica</span>
                    <span className="text-emerald-400 font-semibold text-[11px]">SAG Verificado</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Lote: R-9932</span>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-emerald-950/20 border border-emerald-900/40">
                    <span className="font-bold text-white block">Tos de las Perreras (KC)</span>
                    <span className="text-emerald-400 font-semibold text-[11px]">Al día ✓</span>
                    <span className="text-[10px] text-slate-400 block mt-1">Lote: KC-2041</span>
                  </div>
                </div>
              </div>

              {/* Critical allergy alert for daycare staff */}
              {pet.allergies.length > 0 && (
                <div className="p-4 rounded-2xl bg-red-950/30 border border-red-900/50 text-xs text-red-300 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-red-400">
                    <AlertTriangle className="w-4 h-4" />
                    <span>ALERTA ALIMENTARIA PARA CUIDADORES</span>
                  </div>
                  <p>
                    {pet.name} tiene alergia severa a: <strong>{pet.allergies[0].allergen}</strong>. No suministrar snacks con pollo ni premios desconocidos.
                  </p>
                </div>
              )}

              {/* Blocked medical notes */}
              <div className="p-4 rounded-2xl bg-slate-950/50 border border-dashed border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span>Notas médicas de consultas, cirugías pasadas y precios de tratamientos:</span>
                </div>
                <span className="text-[11px] font-mono text-slate-500">
                  Ocultos por el Smart Contract (Principio de Datos Mínimos)
                </span>
              </div>
            </div>
          )}

          {/* Case 3: Clínica Nueva (Interconsulta) */}
          {entityType === 'clinica_nueva' && (
            <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
                <div>
                  <h3 className="text-lg font-bold text-white">Hospital Veterinario Central (Clínica Nueva)</h3>
                  <p className="text-xs text-slate-400">
                    Acceso de Urgencia / Interconsulta concedido por el dueño en Fuji
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  Lectura Completa Autorizada
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-white text-sm">Resumen de Historial Médico Unificado:</h4>
                <p className="text-slate-300 leading-relaxed">
                  El nuevo médico puede ver en 0.4 segundos todo lo diagnosticado previamente por la Dra. Ana Rojas en VetSur: tratamiento de otitis activa, cirugías anteriores (esterilización 2023) y radiografías de tórax, sin duplicar exámenes costosos para el tutor.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Cirugías Previas:</span>
                  <span className="font-semibold text-white">Ovariohisterectomía (2023-05-20)</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-400 block text-[11px]">Tratamiento en Curso:</span>
                  <span className="font-semibold text-rose-400">Ciprofloxacino ótico (Día 4/10)</span>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Signature Modal for Insurance USDC Settlement */}
      <AvalancheSignModal
        isOpen={isSigningOpen}
        onClose={() => setIsSigningOpen(false)}
        title="Liquidar Reembolso en USDC"
        actionDescription={`Autorizar liquidación paramétrica de $45.000 CLP (48.5 USDC) para ${pet.name} (${pet.ownerWallet.slice(0, 6)}...${pet.ownerWallet.slice(-4)})`}
        signerName="MascotaSegura Smart Claim Oracle"
        signerAddress={walletAddress}
        onConfirm={handleConfirmOnChain}
        onSuccess={() => {
          setIsSigningOpen(false);
        }}
      />
    </div>
  );
};
