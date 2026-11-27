import React, { createContext, useContext, useState, useEffect } from 'react';
import { Pet, ShelterPet, UserRole, ClinicalEvent, PermissionAccess } from '../types';
import { INITIAL_PETS, INITIAL_SHELTER_PETS } from '../data/mockData';

export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'info' | 'warning' | 'tx';
  txHash?: string;
  blockNumber?: number;
}

interface AppContextType {
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  walletConnected: boolean;
  walletAddress: string;
  walletType: 'Core Wallet' | 'Email (Embedded)' | null;
  connectWallet: (type: 'Core Wallet' | 'Email (Embedded)') => void;
  disconnectWallet: () => void;
  pets: Pet[];
  selectedPetId: string;
  setSelectedPetId: (id: string) => void;
  selectedPet: Pet | undefined;
  shelterPets: ShelterPet[];
  currentBlock: number;
  gasPrice: number;
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  isPitchOpen: boolean;
  setIsPitchOpen: (open: boolean) => void;
  isDemoTourOpen: boolean;
  setIsDemoTourOpen: (open: boolean) => void;
  isWalletModalOpen: boolean;
  setIsWalletModalOpen: (open: boolean) => void;
  // Business logic actions
  registerPet: (newPetData: Partial<Pet>) => Promise<string>;
  addClinicalEvent: (
    petId: string,
    eventData: Omit<ClinicalEvent, 'id' | 'txHash' | 'blockNumber' | 'verified' | 'signedBy'>
  ) => Promise<string>;
  transferPet: (petId: string, newOwnerWallet: string, newOwnerName: string) => Promise<string>;
  revokePermission: (petId: string, permissionId: string) => Promise<string>;
  grantPermission: (
    petId: string,
    permission: Omit<PermissionAccess, 'id' | 'grantedAt' | 'status'>
  ) => Promise<string>;
  adoptPetFromShelter: (
    shelterPetId: string,
    toWallet: string,
    toOwnerName: string
  ) => Promise<string>;
  processInsuranceClaim: (petId: string, procedureName: string, amountCLP: number) => Promise<string>;
  triggerGuidedDemoStep: (step: number) => void;
  activeDemoStep: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Default wallets by role
export const ROLE_WALLETS: Record<UserRole, { address: string; name: string }> = {
  owner: {
    address: '0x7a3Fe28190FdBd8E4E98E6B7A68407B4f114c91D',
    name: 'Renato Cordero (Dueño)',
  },
  veterinarian: {
    address: '0x1b89cD958EaA64f94089A4eF4A61Bf49b8a074e2',
    name: 'Dra. Ana Rojas (VetSur · Colmevet 8492)',
  },
  shelter: {
    address: '0x4fE216B99513F8582C899479e02c610996D7d23a',
    name: 'Refugio Patitas Libres (Peñalolén)',
  },
  third_party: {
    address: '0x3cD45920F99e71A21bEc87e834Fa571bCe0688a1',
    name: 'MascotaSegura / Tercero Autorizado',
  },
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentRole, setCurrentRoleState] = useState<UserRole>('owner');
  const [walletConnected, setWalletConnected] = useState<boolean>(true);
  const [walletType, setWalletType] = useState<'Core Wallet' | 'Email (Embedded)' | null>('Core Wallet');
  const [walletAddress, setWalletAddress] = useState<string>(ROLE_WALLETS.owner.address);
  
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [selectedPetId, setSelectedPetId] = useState<string>('pet-1');
  const [shelterPets, setShelterPets] = useState<ShelterPet[]>(INITIAL_SHELTER_PETS);
  
  const [currentBlock, setCurrentBlock] = useState<number>(34912804);
  const [gasPrice] = useState<number>(25); // nAVAX
  
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isPitchOpen, setIsPitchOpen] = useState<boolean>(false);
  const [isDemoTourOpen, setIsDemoTourOpen] = useState<boolean>(false);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState<boolean>(false);
  const [activeDemoStep, setActiveDemoStep] = useState<number>(1);

  // Sync role wallet address when switching role
  const setCurrentRole = (role: UserRole) => {
    setCurrentRoleState(role);
    setWalletAddress(ROLE_WALLETS[role].address);
    addToast({
      title: `Cambiado a rol: ${role.toUpperCase()}`,
      message: `Wallet activa: ${ROLE_WALLETS[role].name} (${ROLE_WALLETS[role].address.slice(0, 6)}...${ROLE_WALLETS[role].address.slice(-4)})`,
      type: 'info',
    });
  };

  // Live block ticker simulation on Avalanche Fuji (every 2.5s)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBlock((prev) => prev + 1);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const addToast = (toast: Omit<ToastMessage, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { ...toast, id };
    setToasts((prev) => [newToast, ...prev.slice(0, 4)]);
    setTimeout(() => {
      removeToast(id);
    }, 5500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const connectWallet = (type: 'Core Wallet' | 'Email (Embedded)') => {
    setWalletConnected(true);
    setWalletType(type);
    setIsWalletModalOpen(false);
    addToast({
      title: 'Wallet conectada con éxito',
      message: `Conectado a Avalanche Fuji via ${type} · ${walletAddress.slice(0, 6)}...${walletAddress.slice(-4)}`,
      type: 'success',
    });
  };

  const disconnectWallet = () => {
    setWalletConnected(false);
    setWalletType(null);
    addToast({
      title: 'Wallet desconectada',
      message: 'Modo solo lectura activado en la red Fuji',
      type: 'info',
    });
  };

  const generateTxHash = () => {
    return (
      '0x' +
      Array.from({ length: 64 }, () =>
        Math.floor(Math.random() * 16).toString(16)
      ).join('')
    );
  };

  const registerPet = async (newPetData: Partial<Pet>): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    const newId = `pet-${Date.now()}`;
    const nextTokenId = pets.length + 100;
    const padId = String(nextTokenId).padStart(4, '0');

    const createdPet: Pet = {
      id: newId,
      onChainId: `#${padId}`,
      tokenId: nextTokenId,
      name: newPetData.name || 'Mascota',
      species: newPetData.species || 'perro',
      breed: newPetData.breed || 'Mestizo',
      birthDate: newPetData.birthDate || '2024-01-01',
      ageYears: newPetData.ageYears || 1,
      ageMonths: newPetData.ageMonths || 0,
      gender: newPetData.gender || 'hembra',
      photo:
        newPetData.photo ||
        'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80',
      microchip: newPetData.microchip || '981098' + Math.floor(100000000 + Math.random() * 900000000),
      ownerWallet: walletAddress,
      ownerName: 'Renato Cordero',
      status: 'activo',
      verifiedOnChain: true,
      registrationTx: txHash,
      registeredDate: new Date().toISOString().split('T')[0],
      healthSummary: {
        nextCheckup: 'Control preventivo inicial en 30 días',
        nextCheckupDate: '2026-11-16',
        activeTreatment: 'Sin tratamientos activos',
        lastWeight: newPetData.healthSummary?.lastWeight || 8.5,
        weightUnit: 'kg',
      },
      events: [
        {
          id: `ev-${Date.now()}`,
          type: 'consulta',
          title: 'Génesis de Registro On-Chain en PetChain (Avalanche Fuji)',
          date: new Date().toISOString().split('T')[0],
          vetName: 'Contrato PetChainRegistrar v2.4',
          vetColmevet: 'Avalanche Fuji Verified',
          vetClinic: 'Registro Nacional de Mascotas Web3',
          vetAddress: 'Red Avalanche Fuji Testnet (Chain ID 43113)',
          description: `Identidad on-chain acuñada como Soulbound Health Passport (#${padId}). Microchip y genealogía validados con criptografía de curva elíptica secp256k1.`,
          txHash,
          blockNumber: newBlock,
          signedBy: `Dueño (${walletAddress.slice(0, 8)}...)`,
          verified: true,
        },
      ],
      weightHistory: [
        {
          date: new Date().toISOString().split('T')[0],
          weight: newPetData.healthSummary?.lastWeight || 8.5,
          note: 'Peso inicial al registro',
        },
      ],
      allergies: [],
      chronicConditions: [],
      medications: [],
      vaccines: [],
      documents: [],
      permissions: [
        {
          id: `perm-${Date.now()}`,
          entityName: 'Clínica Veterinaria VetSur',
          entityType: 'clinica',
          walletAddress: ROLE_WALLETS.veterinarian.address,
          accessLevel: 'lectura_escritura',
          grantedAt: new Date().toISOString().split('T')[0],
          expiresAt: '2027-10-16',
          status: 'activo',
        },
      ],
      insurance: {
        company: 'MascotaSegura',
        policyNumber: `MS-NEW-${padId}`,
        planName: 'Plan Esencial',
        coveragePercent: 70,
        annualLimitCLP: 1000000,
        annualUsedCLP: 0,
        status: 'activa',
      },
    };

    setPets((prev) => [createdPet, ...prev]);
    setSelectedPetId(createdPet.id);

    addToast({
      title: '¡Mascota registrada en Avalanche!',
      message: `${createdPet.name} registrada con ID On-Chain ${createdPet.onChainId}`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const addClinicalEvent = async (
    petId: string,
    eventData: Omit<ClinicalEvent, 'id' | 'txHash' | 'blockNumber' | 'verified' | 'signedBy'>
  ): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    const newEvent: ClinicalEvent = {
      ...eventData,
      id: `ev-${Date.now()}`,
      txHash,
      blockNumber: newBlock,
      signedBy: `Dra. Ana Rojas (${ROLE_WALLETS.veterinarian.address})`,
      verified: true,
    };

    setPets((prevPets) =>
      prevPets.map((pet) => {
        if (pet.id !== petId) return pet;

        // If event specifies new medications
        const updatedMedications = [...pet.medications];
        if (eventData.medicationPrescribed && eventData.dose) {
          updatedMedications.push({
            id: `med-${Date.now()}`,
            name: eventData.medicationPrescribed,
            dose: eventData.dose,
            frequency: 'Cada 12 horas',
            startDate: eventData.date,
            endDate: '2026-10-26',
            currentDay: 1,
            totalDays: 10,
            prescribedBy: eventData.vetName,
            reminderTime: '08:00 y 20:00 hrs',
            isActive: true,
            indications: eventData.description,
          });
        }

        // If it's a vaccine
        const updatedVaccines = [...pet.vaccines];
        if (eventData.type === 'vacuna') {
          updatedVaccines.push({
            id: `vac-${Date.now()}`,
            name: eventData.title,
            batch: 'LOT-AVAX-' + Math.floor(1000 + Math.random() * 9000),
            appliedDate: eventData.date,
            nextDueDate: '2027-10-16',
            vet: eventData.vetName,
            clinic: eventData.vetClinic,
            status: 'al_dia',
            txHash,
          });
        }

        return {
          ...pet,
          events: [newEvent, ...pet.events],
          medications: updatedMedications,
          vaccines: updatedVaccines,
        };
      })
    );

    addToast({
      title: 'Registro clínico firmado en Avalanche',
      message: `Firmado por ${eventData.vetName} con Colmevet verificado`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const transferPet = async (petId: string, newOwnerWallet: string, newOwnerName: string): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    setPets((prevPets) =>
      prevPets.map((pet) => {
        if (pet.id !== petId) return pet;
        const transferEvent: ClinicalEvent = {
          id: `ev-transfer-${Date.now()}`,
          type: 'consulta',
          title: 'Transferencia de Custodia e Historia Clínica On-Chain',
          date: new Date().toISOString().split('T')[0],
          vetName: 'Smart Contract PetChainTransfer',
          vetColmevet: 'Avalanche Fuji Verifier',
          vetClinic: 'Protocolo de Adopción y Traspaso Seguro',
          vetAddress: 'Fuji Testnet (Subnet L1 Ready)',
          description: `Custodia transferida desde ${pet.ownerWallet.slice(0, 6)}...${pet.ownerWallet.slice(-4)} (${pet.ownerName}) hacia ${newOwnerWallet.slice(0, 6)}...${newOwnerWallet.slice(-4)} (${newOwnerName}). El historial completo de salud y vacunas se mantiene inmutable y verificado.`,
          txHash,
          blockNumber: newBlock,
          signedBy: `Dueño Cedente y Aceptante`,
          verified: true,
        };

        return {
          ...pet,
          ownerWallet: newOwnerWallet,
          ownerName: newOwnerName,
          status: 'activo',
          events: [transferEvent, ...pet.events],
        };
      })
    );

    addToast({
      title: '¡Historia transferida con éxito!',
      message: `La custodia de la mascota ha sido transferida en Avalanche Fuji a ${newOwnerName}`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const revokePermission = async (petId: string, permissionId: string): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    let revokedName = 'Entidad';

    setPets((prevPets) =>
      prevPets.map((pet) => {
        if (pet.id !== petId) return pet;
        const updatedPerms = pet.permissions.map((p) => {
          if (p.id === permissionId) {
            revokedName = p.entityName;
            return { ...p, status: 'revocado' as const };
          }
          return p;
        });

        return {
          ...pet,
          permissions: updatedPerms,
        };
      })
    );

    addToast({
      title: 'Permiso Revocado On-Chain',
      message: `El acceso para "${revokedName}" fue cancelado en el Smart Contract`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const grantPermission = async (
    petId: string,
    permission: Omit<PermissionAccess, 'id' | 'grantedAt' | 'status'>
  ): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    const newPerm: PermissionAccess = {
      ...permission,
      id: `perm-${Date.now()}`,
      grantedAt: new Date().toISOString().split('T')[0],
      status: 'activo',
    };

    setPets((prevPets) =>
      prevPets.map((pet) => {
        if (pet.id !== petId) return pet;
        return {
          ...pet,
          permissions: [newPerm, ...pet.permissions],
        };
      })
    );

    addToast({
      title: 'Acceso Autorizado en Avalanche',
      message: `Permiso concedido a ${permission.entityName} con nivel "${permission.accessLevel.replace('_', ' ')}"`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const adoptPetFromShelter = async (
    shelterPetId: string,
    toWallet: string,
    toOwnerName: string
  ): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    const item = shelterPets.find((sp) => sp.pet.id === shelterPetId);
    if (!item) return txHash;

    const adoptedPet: Pet = {
      ...item.pet,
      ownerWallet: toWallet,
      ownerName: toOwnerName,
      status: 'activo',
      events: [
        {
          id: `ev-adopt-${Date.now()}`,
          type: 'consulta',
          title: 'Adopción Oficial desde Refugio Patitas Libres',
          date: new Date().toISOString().split('T')[0],
          vetName: 'Refugio Patitas Libres (Peñalolén)',
          vetColmevet: 'Colmevet N° 10142 (Dra. Camila Morales)',
          vetClinic: 'Refugio Patitas Libres',
          vetAddress: 'Camino El Refugio 405, Peñalolén',
          description: `Entrega en adopción responsable a ${toOwnerName}. Se entrega el registro digital completo en Avalanche Fuji con esterilización acreditada y carnet sanitario verificado.`,
          txHash,
          blockNumber: newBlock,
          signedBy: 'Refugio Patitas Libres & Nuevo Dueño',
          verified: true,
        },
        ...item.pet.events,
      ],
    };

    // Remove from shelter and add to owner's pets
    setShelterPets((prev) => prev.filter((sp) => sp.pet.id !== shelterPetId));
    setPets((prev) => [adoptedPet, ...prev]);
    setSelectedPetId(adoptedPet.id);

    addToast({
      title: '¡Adopción completada!',
      message: `${adoptedPet.name} ahora pertenece a ${toOwnerName}. Historia clínica transferida sin pérdidas.`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  const processInsuranceClaim = async (
    petId: string,
    procedureName: string,
    amountCLP: number
  ): Promise<string> => {
    const txHash = generateTxHash();
    const newBlock = currentBlock + 1;
    setCurrentBlock(newBlock);

    const amountUSDC = Number((amountCLP / 930).toFixed(2));

    setPets((prevPets) =>
      prevPets.map((pet) => {
        if (pet.id !== petId) return pet;
        return {
          ...pet,
          insurance: {
            ...pet.insurance,
            annualUsedCLP: pet.insurance.annualUsedCLP + amountCLP,
            lastReimbursement: {
              procedure: procedureName,
              date: new Date().toISOString().split('T')[0],
              amountCLP,
              amountUSDC,
              status: 'Pagado en USDC',
              txHash,
              payoutWallet: pet.ownerWallet,
            },
          },
        };
      })
    );

    addToast({
      title: 'Reembolso Automático MascotaSegura',
      message: `Liquidado en USDC: $${amountCLP.toLocaleString('es-CL')} CLP equivalentes a ${amountUSDC} USDC transferidos a la wallet del dueño`,
      type: 'tx',
      txHash,
      blockNumber: newBlock,
    });

    return txHash;
  };

  // Guided demo tour to walk users through the 5 key steps
  const triggerGuidedDemoStep = (step: number) => {
    setActiveDemoStep(step);
    if (step === 1) {
      // Step 1: Shelter
      setCurrentRole('shelter');
      addToast({
        title: 'Paso 1: Refugio Patitas Libres',
        message: 'Revisa los animales rescatados con historia verificada y prueba el botón "Entregar en adopción".',
        type: 'info',
      });
    } else if (step === 2) {
      // Step 2: Owner receives and inspects Luna/Michi
      setCurrentRole('owner');
      setSelectedPetId('pet-1');
      addToast({
        title: 'Paso 2: Dueño (Renato Cordero)',
        message: 'Explora el carnet digital, las 7 pestañas de salud y el código QR de Luna.',
        type: 'info',
      });
    } else if (step === 3) {
      // Step 3: Veterinarian consultation & signing
      setCurrentRole('veterinarian');
      setSelectedPetId('pet-1');
      addToast({
        title: 'Paso 3: Dra. Ana Rojas (VetSur)',
        message: 'Simula el escaneo QR, revisa el contexto clínico y firma un nuevo diagnóstico en Avalanche.',
        type: 'info',
      });
    } else if (step === 4) {
      // Step 4: Owner inspects on-chain record & revokes access
      setCurrentRole('owner');
      setSelectedPetId('pet-1');
      addToast({
        title: 'Paso 4: Verificación y Soberanía de Permisos',
        message: 'Ve a la pestaña "Permisos" o "Historia" para ver el sello verificado y revocar acceso con 1 clic.',
        type: 'info',
      });
    } else if (step === 5) {
      // Step 5: Insurer instant settlement
      setCurrentRole('third_party');
      addToast({
        title: 'Paso 5: MascotaSegura (Tercero Autorizado)',
        message: 'Comprueba cómo la aseguradora solo ve los procedimientos autorizados y liquida en USDC.',
        type: 'info',
      });
    }
  };

  const selectedPet = pets.find((p) => p.id === selectedPetId) || pets[0];

  return (
    <AppContext.Provider
      value={{
        currentRole,
        setCurrentRole,
        walletConnected,
        walletAddress,
        walletType,
        connectWallet,
        disconnectWallet,
        pets,
        selectedPetId,
        setSelectedPetId,
        selectedPet,
        shelterPets,
        currentBlock,
        gasPrice,
        toasts,
        addToast,
        removeToast,
        isPitchOpen,
        setIsPitchOpen,
        isDemoTourOpen,
        setIsDemoTourOpen,
        isWalletModalOpen,
        setIsWalletModalOpen,
        registerPet,
        addClinicalEvent,
        transferPet,
        revokePermission,
        grantPermission,
        adoptPetFromShelter,
        processInsuranceClaim,
        triggerGuidedDemoStep,
        activeDemoStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
