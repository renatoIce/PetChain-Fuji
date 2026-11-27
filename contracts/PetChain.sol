// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title PetChain - Historia clínica universal de mascotas
/// @notice El dueño registra a su mascota y decide qué veterinarios pueden
///         escribir en su historia clínica. Cada registro queda firmado por la
///         wallet del veterinario y no se puede borrar ni editar.
contract PetChain {
    struct Pet {
        string name;
        string species;
        string microchip;
        address owner;
        uint64 registeredAt;
    }

    struct Record {
        string recordType;   // "vacuna", "consulta", "cirugia", ...
        string description;
        address vet;         // wallet que firmó el registro
        uint64 timestamp;
    }

    uint256 public petCount;
    mapping(uint256 => Pet) public pets;
    mapping(uint256 => Record[]) private _records;

    // Los permisos se guardan por "época": al transferir la mascota la época
    // sube y todos los permisos anteriores dejan de valer de una sola vez.
    mapping(uint256 => uint256) private _authEpoch;
    mapping(uint256 => mapping(uint256 => mapping(address => bool))) private _auth;

    event PetRegistered(uint256 indexed petId, address indexed owner, string name, string microchip);
    event VetAuthorized(uint256 indexed petId, address indexed vet);
    event VetRevoked(uint256 indexed petId, address indexed vet);
    event RecordAdded(uint256 indexed petId, uint256 indexed index, address indexed vet, string recordType);
    event PetTransferred(uint256 indexed petId, address indexed from, address indexed to);

    error PetNotFound();
    error NotOwner();
    error NotAuthorizedVet();
    error InvalidAddress();
    error EmptyField();

    modifier exists(uint256 petId) {
        if (petId == 0 || petId > petCount) revert PetNotFound();
        _;
    }

    modifier onlyPetOwner(uint256 petId) {
        if (pets[petId].owner != msg.sender) revert NotOwner();
        _;
    }

    /// @notice Registra una mascota nueva. Quien llama queda como dueño.
    function registerPet(string calldata name, string calldata species, string calldata microchip)
        external
        returns (uint256 petId)
    {
        if (bytes(name).length == 0) revert EmptyField();
        petId = ++petCount;
        pets[petId] = Pet(name, species, microchip, msg.sender, uint64(block.timestamp));
        emit PetRegistered(petId, msg.sender, name, microchip);
    }

    /// @notice El dueño autoriza a un veterinario a escribir en la historia clínica.
    function authorizeVet(uint256 petId, address vet) external exists(petId) onlyPetOwner(petId) {
        if (vet == address(0)) revert InvalidAddress();
        _auth[petId][_authEpoch[petId]][vet] = true;
        emit VetAuthorized(petId, vet);
    }

    /// @notice El dueño quita el permiso a un veterinario.
    function revokeVet(uint256 petId, address vet) external exists(petId) onlyPetOwner(petId) {
        _auth[petId][_authEpoch[petId]][vet] = false;
        emit VetRevoked(petId, vet);
    }

    /// @notice Un veterinario autorizado agrega un registro clínico firmado.
    function addRecord(uint256 petId, string calldata recordType, string calldata description)
        external
        exists(petId)
    {
        if (!isAuthorizedVet(petId, msg.sender)) revert NotAuthorizedVet();
        if (bytes(recordType).length == 0) revert EmptyField();
        _records[petId].push(Record(recordType, description, msg.sender, uint64(block.timestamp)));
        emit RecordAdded(petId, _records[petId].length - 1, msg.sender, recordType);
    }

    /// @notice Transfiere la mascota (adopción, venta). La historia clínica viaja
    ///         con ella y se anulan los permisos que había dado el dueño anterior.
    function transferPet(uint256 petId, address newOwner) external exists(petId) onlyPetOwner(petId) {
        if (newOwner == address(0)) revert InvalidAddress();
        address from = pets[petId].owner;
        pets[petId].owner = newOwner;
        _authEpoch[petId]++;
        emit PetTransferred(petId, from, newOwner);
    }

    // ---------- Lectura (gratis, no gastan gas) ----------

    function isAuthorizedVet(uint256 petId, address vet) public view returns (bool) {
        return _auth[petId][_authEpoch[petId]][vet];
    }

    function getRecordCount(uint256 petId) external view returns (uint256) {
        return _records[petId].length;
    }

    function getRecord(uint256 petId, uint256 index) external view returns (Record memory) {
        return _records[petId][index];
    }
}
