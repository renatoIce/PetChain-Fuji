# PetChain 🐾

**Historia clínica universal de mascotas sobre Avalanche Fuji.**
Única, verificable y portable: la controla el dueño y la firman los veterinarios.

## El problema

La historia clínica de una mascota está repartida entre clínicas, en papel o en
sistemas que no se comunican. Cuando la mascota cambia de veterinario, se adopta o
se vende, la información se pierde o no se puede verificar (¿esa vacuna se puso de
verdad?). Seguros y refugios dependen de que alguien les diga la verdad.

## La solución

Un smart contract en Avalanche donde:

1. **El dueño registra** a su mascota (nombre, especie, microchip).
2. **El dueño autoriza** a los veterinarios que pueden escribir en su historia.
3. **El veterinario agrega registros clínicos** firmados con su wallet. No se pueden borrar ni editar.
4. **Cualquiera puede leer y verificar** la historia, gratis (seguro, refugio, nuevo dueño).
5. **Al transferir la mascota**, la historia viaja con ella y se anulan los permisos que dio el dueño anterior.

**Por qué blockchain:** ningún tercero puede alterar o borrar un registro, y
cualquiera comprueba quién lo firmó y cuándo, sin depender de una clínica o una base de datos central.

## Entregables

| | |
|---|---|
| Red | Avalanche Fuji C-Chain (Chain ID 43113) |
| Contrato | `0x7388fF963419b404367C4BF93b35C5FdFABBEF6d` · [ver en Snowtrace](https://testnet.snowtrace.io/address/0x7388fF963419b404367C4BF93b35C5FdFABBEF6d) |
| Transacción de ejemplo | [ver en Snowtrace](https://testnet.snowtrace.io/tx/0x_HASH_DE_TRANSACCION) |
| Demo | https://TU-PROYECTO.vercel.app |
| Video | ENLACE_AL_VIDEO |

## Estructura

```
contracts/PetChain.sol          Smart contract (Solidity 0.8.24+)
src/lib/petchain.ts             Conexión al contrato con viem (ABI, lectura, escritura)
src/components/onchain/         Panel "En vivo en Avalanche Fuji": transacciones reales
src/components/...              Mockup completo de la app (dueño, vet, refugio, tercero)
```

La parte superior de la app (**"En vivo en Avalanche Fuji"**) usa el contrato real.
El resto de las pantallas es un mockup con datos de ejemplo que muestra la visión completa del producto.

## Funciones del contrato

| Función | Quién | Qué hace |
|---|---|---|
| `registerPet(name, species, microchip)` | Cualquiera | Registra una mascota; quien llama queda como dueño |
| `authorizeVet(petId, vet)` / `revokeVet` | Dueño | Da o quita permiso a un veterinario |
| `addRecord(petId, type, description)` | Vet autorizado | Agrega un registro clínico firmado |
| `transferPet(petId, newOwner)` | Dueño | Transfiere la mascota y anula permisos anteriores |
| `pets`, `getRecord`, `getRecordCount`, `isAuthorizedVet` | Cualquiera | Lectura gratuita |

## Correrlo localmente

Requisitos: Node.js 22+, una wallet (Core o MetaMask) con la red Fuji y AVAX de prueba.

```bash
npm install
cp .env.example .env.local     # y pon la dirección del contrato en VITE_CONTRACT_ADDRESS
npm run dev                    # http://localhost:3000
```

## Desplegar el contrato (Remix)

1. Abre https://remix.ethereum.org y crea `PetChain.sol` con el contenido de `contracts/PetChain.sol`.
2. Compila con la versión 0.8.24 o superior.
3. En *Deploy*, elige el entorno **Injected Provider** con la wallet en Fuji (43113) y presiona *Deploy*.
4. Copia la dirección del contrato.

## Limitaciones y siguientes pasos

- Los datos clínicos se guardan en texto plano y son públicos: en producción iría solo un hash en la cadena y el detalle cifrado fuera de ella (IPFS).
- Los veterinarios se verifican solo por su wallet; falta un registro de veterinarios acreditados (por ejemplo, validado por el Colegio Médico Veterinario).
- La mascota podría representarse como un NFT (ERC-721) para que la integren otras apps.
