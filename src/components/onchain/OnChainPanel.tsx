import React, { useEffect, useState } from 'react';
import type { Address } from 'viem';
import { isAddress } from 'viem';
import { ExternalLink, Wallet, Zap, Loader2, AlertTriangle, CheckCircle2, ChevronDown } from 'lucide-react';
import {
  CONTRACT_ADDRESS, FUJI, addressUrl, txUrl,
  connectWallet, getChainId, switchToFuji, write, petIdFromReceipt,
  readPet, readPetCount, readIsVet, friendlyError,
} from '../../lib/petchain';

type PetData = Awaited<ReturnType<typeof readPet>>;
type TxItem = { label: string; hash: string };

const short = (a: string) => `${a.slice(0, 6)}…${a.slice(-4)}`;
const fmtDate = (s: bigint) => new Date(Number(s) * 1000).toLocaleString('es-CL');

const input =
  'w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#E84142]';
const btn =
  'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed';
const btnRed = `${btn} bg-[#E84142] hover:bg-[#d43536] text-white`;
const btnGhost = `${btn} border border-slate-700 hover:bg-slate-800 text-slate-200`;
const card = 'bg-slate-900/70 border border-slate-800 rounded-xl p-4 space-y-3';

export const OnChainPanel: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [account, setAccount] = useState<Address | null>(null);
  const [chainId, setChainId] = useState<number>(0);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [txs, setTxs] = useState<TxItem[]>([]);
  const [petCount, setPetCount] = useState<bigint | null>(null);

  // formularios
  const [name, setName] = useState('Luna');
  const [species, setSpecies] = useState('perro');
  const [microchip, setMicrochip] = useState('981098104829104');
  const [petId, setPetId] = useState('');
  const [pet, setPet] = useState<PetData | null>(null);
  const [iAmVet, setIAmVet] = useState(false);
  const [vetAddr, setVetAddr] = useState('');
  const [recType, setRecType] = useState('vacuna');
  const [recDesc, setRecDesc] = useState('Vacuna antirrábica anual. Lote AR-2026-11.');
  const [newOwner, setNewOwner] = useState('');

  const onFuji = chainId === FUJI.id;
  const configured = !!CONTRACT_ADDRESS && isAddress(CONTRACT_ADDRESS);

  useEffect(() => {
    if (!configured) return;
    readPetCount().then(setPetCount).catch(() => {});
    const eth = window.ethereum;
    if (!eth?.on) return;
    const onChain = (id: string) => setChainId(parseInt(id, 16));
    const onAccounts = (a: string[]) => setAccount((a[0] as Address) ?? null);
    eth.on('chainChanged', onChain);
    eth.on('accountsChanged', onAccounts);
    return () => {
      eth.removeListener?.('chainChanged', onChain);
      eth.removeListener?.('accountsChanged', onAccounts);
    };
  }, [configured]);

  const loadPet = async (id: string = petId) => {
    if (!id) return;
    try {
      const p = await readPet(BigInt(id));
      if (p.owner === '0x0000000000000000000000000000000000000000') {
        setPet(null);
        setError(`No existe la mascota #${id}.`);
        return;
      }
      setPet(p);
      setError(null);
      if (account) setIAmVet(await readIsVet(BigInt(id), account));
    } catch (e) {
      setError(friendlyError(e));
    }
  };

  useEffect(() => {
    if (petId && account) loadPet();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [account]);

  const run = async (label: string, fn: () => Promise<{ hash: string; receipt: any }>, after?: (r: any) => void) => {
    setBusy(label);
    setError(null);
    try {
      const { hash, receipt } = await fn();
      setTxs((t) => [{ label, hash }, ...t]);
      after?.(receipt);
      setPetCount(await readPetCount());
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(null);
    }
  };

  const doConnect = async () => {
    setError(null);
    try {
      setAccount(await connectWallet());
      setChainId(await getChainId());
    } catch (e) {
      setError(friendlyError(e));
    }
  };

  const doSwitch = async () => {
    try {
      await switchToFuji();
      setChainId(await getChainId());
    } catch (e) {
      setError(friendlyError(e));
    }
  };

  const ready = !!account && onFuji && configured && !busy;
  const isOwner = !!pet && !!account && pet.owner.toLowerCase() === account.toLowerCase();

  return (
    <section className="mb-8 rounded-2xl border border-[#E84142]/40 bg-gradient-to-br from-[#E84142]/10 via-slate-900/60 to-slate-950 p-5">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between text-left">
        <div className="flex items-center gap-3">
          <Zap className="w-5 h-5 text-[#E84142]" />
          <div>
            <h2 className="text-lg font-bold text-white">En vivo en Avalanche Fuji</h2>
            <p className="text-xs text-slate-400">
              Transacciones reales en la testnet (Chain ID 43113), verificables en Snowtrace.
            </p>
          </div>
        </div>
        <ChevronDown className={`w-5 h-5 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-5 space-y-4">
          {!configured && (
            <div className="flex gap-2 items-start rounded-lg bg-amber-500/10 border border-amber-500/40 p-3 text-sm text-amber-200">
              <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" />
              Falta configurar <code className="mx-1">VITE_CONTRACT_ADDRESS</code> con la dirección del contrato desplegado.
            </div>
          )}

          {/* Estado de conexión */}
          <div className="flex flex-wrap items-center gap-3 text-sm">
            {!account ? (
              <button className={btnRed} onClick={doConnect}>
                <Wallet className="w-4 h-4" /> Conectar wallet
              </button>
            ) : (
              <span className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 font-mono">{short(account)}</span>
            )}
            {account && !onFuji && (
              <button className={btnGhost} onClick={doSwitch}>
                <AlertTriangle className="w-4 h-4 text-amber-400" /> Estás en otra red: cambiar a Fuji
              </button>
            )}
            {account && onFuji && (
              <span className="flex items-center gap-1 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Conectado a Fuji
              </span>
            )}
            {configured && (
              <a className="ml-auto flex items-center gap-1 text-slate-400 hover:text-white" href={addressUrl(CONTRACT_ADDRESS)} target="_blank" rel="noreferrer">
                Contrato {short(CONTRACT_ADDRESS)} <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {petCount !== null && <span className="text-slate-400">· {petCount.toString()} mascotas registradas</span>}
          </div>

          {error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/40 p-3 text-sm text-red-200">{error}</div>
          )}

          <div className="grid md:grid-cols-2 gap-4">
            {/* 1. Registrar */}
            <div className={card}>
              <h3 className="font-semibold text-white">1. Registrar mascota (dueño)</h3>
              <input className={input} placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
              <div className="grid grid-cols-2 gap-2">
                <input className={input} placeholder="Especie" value={species} onChange={(e) => setSpecies(e.target.value)} />
                <input className={input} placeholder="Microchip" value={microchip} onChange={(e) => setMicrochip(e.target.value)} />
              </div>
              <button
                className={btnRed}
                disabled={!ready || !name}
                onClick={() =>
                  run('Registrar mascota', () => write(account!, 'registerPet', [name, species, microchip]), (r) => {
                    const id = petIdFromReceipt(r);
                    if (id !== null) {
                      setPetId(id.toString());
                      loadPet(id.toString());
                    }
                  })
                }
              >
                {busy === 'Registrar mascota' && <Loader2 className="w-4 h-4 animate-spin" />} Registrar en Fuji
              </button>
            </div>

            {/* 2. Consultar */}
            <div className={card}>
              <h3 className="font-semibold text-white">2. Consultar historia clínica (cualquiera, gratis)</h3>
              <div className="flex gap-2">
                <input className={input} placeholder="ID de mascota (ej. 1)" value={petId} onChange={(e) => setPetId(e.target.value.replace(/\D/g, ''))} />
                <button className={btnGhost} disabled={!configured || !petId} onClick={() => loadPet()}>Ver</button>
              </div>
              {pet && (
                <div className="text-sm text-slate-300 space-y-1">
                  <p><span className="text-white font-semibold">#{petId} {pet.name}</span> · {pet.species} · chip {pet.microchip}</p>
                  <p>Dueño: <a className="font-mono hover:text-white" href={addressUrl(pet.owner)} target="_blank" rel="noreferrer">{short(pet.owner)}</a>{isOwner && ' (tú)'}</p>
                  <p>Registrada: {fmtDate(pet.registeredAt)}</p>
                  {account && <p>Tu wallet {iAmVet ? 'SÍ' : 'NO'} está autorizada como veterinario.</p>}
                  <div className="pt-2 space-y-2">
                    {pet.records.length === 0 && <p className="text-slate-500">Sin registros clínicos todavía.</p>}
                    {pet.records.map((r, i) => (
                      <div key={i} className="rounded-lg bg-slate-950 border border-slate-800 p-2">
                        <p className="text-white capitalize">{r.recordType}</p>
                        <p>{r.description}</p>
                        <p className="text-xs text-slate-500">Firmado por {short(r.vet)} · {fmtDate(r.timestamp)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Autorizar vet */}
            <div className={card}>
              <h3 className="font-semibold text-white">3. Autorizar veterinario (dueño)</h3>
              <div className="flex gap-2">
                <input className={input} placeholder="Wallet del veterinario 0x…" value={vetAddr} onChange={(e) => setVetAddr(e.target.value.trim())} />
                {account && <button className={btnGhost} onClick={() => setVetAddr(account)}>Yo</button>}
              </div>
              <button
                className={btnRed}
                disabled={!ready || !petId || !isAddress(vetAddr)}
                onClick={() => run('Autorizar veterinario', () => write(account!, 'authorizeVet', [BigInt(petId), vetAddr]), () => loadPet())}
              >
                {busy === 'Autorizar veterinario' && <Loader2 className="w-4 h-4 animate-spin" />} Autorizar para mascota #{petId || '?'}
              </button>
            </div>

            {/* 4. Agregar registro */}
            <div className={card}>
              <h3 className="font-semibold text-white">4. Agregar registro clínico (veterinario)</h3>
              <select className={input} value={recType} onChange={(e) => setRecType(e.target.value)}>
                {['vacuna', 'consulta', 'desparasitacion', 'cirugia', 'examen', 'tratamiento', 'alergia', 'peso'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <textarea className={input} rows={2} value={recDesc} onChange={(e) => setRecDesc(e.target.value)} />
              <button
                className={btnRed}
                disabled={!ready || !petId || !recDesc}
                onClick={() => run('Agregar registro', () => write(account!, 'addRecord', [BigInt(petId), recType, recDesc]), () => loadPet())}
              >
                {busy === 'Agregar registro' && <Loader2 className="w-4 h-4 animate-spin" />} Firmar y guardar
              </button>
            </div>

            {/* 5. Transferir */}
            <div className={`${card} md:col-span-2`}>
              <h3 className="font-semibold text-white">5. Transferir mascota (adopción o venta)</h3>
              <p className="text-xs text-slate-400">La historia clínica viaja con la mascota y se anulan los permisos que dio el dueño anterior.</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input className={input} placeholder="Wallet del nuevo dueño 0x…" value={newOwner} onChange={(e) => setNewOwner(e.target.value.trim())} />
                <button
                  className={btnGhost}
                  disabled={!ready || !petId || !isAddress(newOwner)}
                  onClick={() => run('Transferir mascota', () => write(account!, 'transferPet', [BigInt(petId), newOwner]), () => loadPet())}
                >
                  {busy === 'Transferir mascota' && <Loader2 className="w-4 h-4 animate-spin" />} Transferir
                </button>
              </div>
            </div>
          </div>

          {busy && (
            <p className="flex items-center gap-2 text-sm text-slate-300">
              <Loader2 className="w-4 h-4 animate-spin" /> {busy}: confirma en tu wallet y espera unos segundos…
            </p>
          )}

          {txs.length > 0 && (
            <div className={card}>
              <h3 className="font-semibold text-white">Transacciones de esta sesión</h3>
              {txs.map((t) => (
                <a key={t.hash} href={txUrl(t.hash)} target="_blank" rel="noreferrer" className="flex items-center justify-between text-sm text-slate-300 hover:text-white">
                  <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t.label}</span>
                  <span className="font-mono flex items-center gap-1">{short(t.hash)} <ExternalLink className="w-3.5 h-3.5" /></span>
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
