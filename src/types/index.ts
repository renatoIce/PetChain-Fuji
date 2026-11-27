export type UserRole = 'owner' | 'veterinarian' | 'shelter' | 'third_party';

export type EventType = 
  | 'consulta'
  | 'vacuna'
  | 'desparasitacion'
  | 'cirugia'
  | 'examen'
  | 'tratamiento'
  | 'alergia'
  | 'peso'
  | 'esterilizacion';

export interface ClinicalEvent {
  id: string;
  type: EventType;
  title: string;
  date: string;
  vetName: string;
  vetColmevet: string;
  vetClinic: string;
  vetAddress: string;
  description: string;
  diagnosis?: string;
  medicationPrescribed?: string;
  dose?: string;
  notes?: string;
  txHash: string;
  blockNumber: number;
  ipfsReportCid?: string;
  signedBy: string;
  verified: boolean;
  costEstimate?: string;
  insuranceReimbursable?: boolean;
}

export interface WeightRecord {
  date: string;
  weight: number;
  note?: string;
}

export interface Allergy {
  id: string;
  allergen: string;
  severity: 'alta' | 'media' | 'leve';
  diagnosedDate: string;
  symptoms: string;
  notes: string;
  diagnosedBy: string;
}

export interface ChronicCondition {
  id: string;
  condition: string;
  status: 'controlada' | 'activa';
  since: string;
  notes: string;
}

export interface Medication {
  id: string;
  name: string;
  dose: string;
  frequency: string;
  startDate: string;
  endDate: string;
  currentDay: number;
  totalDays: number;
  prescribedBy: string;
  reminderTime: string;
  isActive: boolean;
  indications: string;
}

export interface Vaccine {
  id: string;
  name: string;
  batch: string;
  appliedDate: string;
  nextDueDate: string;
  vet: string;
  clinic: string;
  status: 'al_dia' | 'por_vencer' | 'vencida';
  txHash: string;
  mandatoryByLaw?: boolean;
}

export interface EncryptedDocument {
  id: string;
  title: string;
  type: 'radiografia' | 'analisis_sangre' | 'ecografia' | 'receta' | 'cirugia';
  date: string;
  ipfsHash: string;
  size: string;
  encrypted: boolean;
  previewUrl: string;
  vet: string;
  clinic: string;
}

export interface PermissionAccess {
  id: string;
  entityName: string;
  entityType: 'clinica' | 'veterinario' | 'aseguradora' | 'guarderia' | 'rescatista';
  walletAddress: string;
  accessLevel: 'lectura_completa' | 'solo_vacunas' | 'lectura_escritura' | 'facturacion_seguro';
  grantedAt: string;
  expiresAt: string;
  status: 'activo' | 'revocado' | 'expirado';
}

export interface InsurancePolicy {
  company: string;
  policyNumber: string;
  planName: string;
  coveragePercent: number;
  annualLimitCLP: number;
  annualUsedCLP: number;
  status: 'activa' | 'inactiva';
  lastReimbursement?: {
    procedure: string;
    date: string;
    amountCLP: number;
    amountUSDC: number;
    status: 'Pagado en USDC' | 'En revisión' | 'Rechazado';
    txHash: string;
    payoutWallet: string;
  };
}

export interface Pet {
  id: string;
  onChainId: string;
  tokenId: number;
  name: string;
  species: 'perro' | 'gato' | 'conejo' | 'otro';
  breed: string;
  birthDate: string;
  ageYears: number;
  ageMonths: number;
  gender: 'hembra' | 'macho';
  photo: string;
  microchip: string;
  ownerWallet: string;
  ownerName: string;
  status: 'activo' | 'en_refugio' | 'en_transito';
  verifiedOnChain: boolean;
  registrationTx: string;
  registeredDate: string;
  healthSummary: {
    nextCheckup: string;
    nextCheckupDate: string;
    activeTreatment: string;
    lastWeight: number;
    weightUnit: 'kg';
  };
  events: ClinicalEvent[];
  weightHistory: WeightRecord[];
  allergies: Allergy[];
  chronicConditions: ChronicCondition[];
  medications: Medication[];
  vaccines: Vaccine[];
  documents: EncryptedDocument[];
  permissions: PermissionAccess[];
  insurance: InsurancePolicy;
}

export interface ShelterPet {
  pet: Pet;
  intakeDate: string;
  rescueLocation: string;
  readyForAdoption: boolean;
  shelterNotes: string;
}
