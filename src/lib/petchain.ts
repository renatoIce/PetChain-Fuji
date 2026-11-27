import {
  createPublicClient,
  createWalletClient,
  custom,
  http,
  parseEventLogs,
  type Address,
  type Hash,
} from 'viem';
import { avalancheFuji } from 'viem/chains';

declare global {
  interface Window {
    ethereum?: any;
  }
}

export const FUJI = avalancheFuji; // Chain ID 43113
export const SNOWTRACE = 'https://testnet.snowtrace.io';
export const CONTRACT_ADDRESS = (import.meta.env.VITE_CONTRACT_ADDRESS || '') as Address;

export const txUrl = (hash: string) => `${SNOWTRACE}/tx/${hash}`;
export const addressUrl = (addr: string) => `${SNOWTRACE}/address/${addr}`;

export const PETCHAIN_ABI = [
  { type: 'function', name: 'petCount', stateMutability: 'view', inputs: [], outputs: [{ type: 'uint256' }] },
  {
    type: 'function', name: 'pets', stateMutability: 'view',
    inputs: [{ name: 'petId', type: 'uint256' }],
    outputs: [
      { name: 'name', type: 'string' },
      { name: 'species', type: 'string' },
      { name: 'microchip', type: 'string' },
      { name: 'owner', type: 'address' },
      { name: 'registeredAt', type: 'uint64' },
    ],
  },
  {
    type: 'function', name: 'registerPet', stateMutability: 'nonpayable',
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'species', type: 'string' },
      { name: 'microchip', type: 'string' },
    ],
    outputs: [{ name: 'petId', type: 'uint256' }],
  },
  {
    type: 'function', name: 'authorizeVet', stateMutability: 'nonpayable',
    inputs: [{ name: 'petId', type: 'uint256' }, { name: 'vet', type: 'address' }], outputs: [],
  },
  {
    type: 'function', name: 'revokeVet', stateMutability: 'nonpayable',
    inputs: [{ name: 'petId', type: 'uint256' }, { name: 'vet', type: 'address' }], outputs: [],
  },
  {
    type: 'function', name: 'addRecord', stateMutability: 'nonpayable',
    inputs: [
      { name: 'petId', type: 'uint256' },
      { name: 'recordType', type: 'string' },
      { name: 'description', type: 'string' },
    ],
    outputs: [],
  },
  {
    type: 'function', name: 'transferPet', stateMutability: 'nonpayable',
    inputs: [{ name: 'petId', type: 'uint256' }, { name: 'newOwner', type: 'address' }], outputs: [],
  },
  {
    type: 'function', name: 'isAuthorizedVet', stateMutability: 'view',
    inputs: [{ name: 'petId', type: 'uint256' }, { name: 'vet', type: 'address' }],
    outputs: [{ type: 'bool' }],
  },
  {
    type: 'function', name: 'getRecordCount', stateMutability: 'view',
    inputs: [{ name: 'petId', type: 'uint256' }], outputs: [{ type: 'uint256' }],
  },
  {
    type: 'function', name: 'getRecord', stateMutability: 'view',
    inputs: [{ name: 'petId', type: 'uint256' }, { name: 'index', type: 'uint256' }],
    outputs: [{
      type: 'tuple',
      components: [
        { name: 'recordType', type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'vet', type: 'address' },
        { name: 'timestamp', type: 'uint64' },
      ],
    }],
  },
  {
    type: 'event', name: 'PetRegistered',
    inputs: [
      { name: 'petId', type: 'uint256', indexed: true },
      { name: 'owner', type: 'address', indexed: true },
      { name: 'name', type: 'string', indexed: false },
      { name: 'microchip', type: 'string', indexed: false },
    ],
  },
] as const;

export const publicClient = createPublicClient({ chain: FUJI, transport: http() });

function walletClient() {
  if (!window.ethereum) throw new Error('No se encontró una wallet. Instala Core o MetaMask.');
  return createWalletClient({ chain: FUJI, transport: custom(window.ethereum) });
}

export async function connectWallet(): Promise<Address> {
  const [account] = await walletClient().requestAddresses();
  return account;
}

export async function getChainId(): Promise<number> {
  if (!window.ethereum) return 0;
  return walletClient().getChainId();
}

export async function switchToFuji() {
  const wc = walletClient();
  try {
    await wc.switchChain({ id: FUJI.id });
  } catch (e: any) {
    // 4902 = la wallet no conoce la red: la agregamos y reintentamos
    if (e?.code === 4902 || e?.cause?.code === 4902 || /unrecognized|not added/i.test(e?.message ?? '')) {
      await wc.addChain({ chain: FUJI });
      await wc.switchChain({ id: FUJI.id });
    } else {
      throw e;
    }
  }
}

type WriteFn = 'registerPet' | 'authorizeVet' | 'revokeVet' | 'addRecord' | 'transferPet';

/** Envía una transacción, espera la confirmación y devuelve el hash y el recibo. */
export async function write(account: Address, functionName: WriteFn, args: readonly unknown[]) {
  const hash: Hash = await walletClient().writeContract({
    account,
    address: CONTRACT_ADDRESS,
    abi: PETCHAIN_ABI,
    functionName,
    args: args as any,
    chain: FUJI,
  });
  const receipt = await publicClient.waitForTransactionReceipt({ hash });
  if (receipt.status !== 'success') throw new Error(`La transacción falló: ${hash}`);
  return { hash, receipt };
}

export function petIdFromReceipt(receipt: { logs: any[] }): bigint | null {
  const logs = parseEventLogs({ abi: PETCHAIN_ABI, logs: receipt.logs, eventName: 'PetRegistered' });
  return logs[0]?.args.petId ?? null;
}

export async function readPet(petId: bigint) {
  const [name, species, microchip, owner, registeredAt] = await publicClient.readContract({
    address: CONTRACT_ADDRESS, abi: PETCHAIN_ABI, functionName: 'pets', args: [petId],
  });
  const count = await publicClient.readContract({
    address: CONTRACT_ADDRESS, abi: PETCHAIN_ABI, functionName: 'getRecordCount', args: [petId],
  });
  const records = await Promise.all(
    Array.from({ length: Number(count) }, (_, i) =>
      publicClient.readContract({
        address: CONTRACT_ADDRESS, abi: PETCHAIN_ABI, functionName: 'getRecord', args: [petId, BigInt(i)],
      }),
    ),
  );
  return { name, species, microchip, owner, registeredAt, records };
}

export async function readPetCount(): Promise<bigint> {
  return publicClient.readContract({ address: CONTRACT_ADDRESS, abi: PETCHAIN_ABI, functionName: 'petCount' });
}

export async function readIsVet(petId: bigint, vet: Address): Promise<boolean> {
  return publicClient.readContract({
    address: CONTRACT_ADDRESS, abi: PETCHAIN_ABI, functionName: 'isAuthorizedVet', args: [petId, vet],
  });
}

export function friendlyError(e: any): string {
  const msg: string = e?.shortMessage || e?.message || String(e);
  if (/User rejected|denied/i.test(msg)) return 'Rechazaste la transacción en la wallet.';
  if (/insufficient funds/i.test(msg)) return 'No tienes AVAX de prueba suficiente. Pide en un faucet.';
  if (/NotOwner/.test(msg)) return 'Solo el dueño de la mascota puede hacer esto.';
  if (/NotAuthorizedVet/.test(msg)) return 'Esta wallet no está autorizada como veterinario para esta mascota.';
  if (/PetNotFound/.test(msg)) return 'No existe una mascota con ese ID.';
  return msg.split('\n')[0];
}
