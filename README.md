## Cred DApp – certificate / resume verifier

This is a Vite + React (JSX) dApp that:

- **Logs in with MetaMask** (auto-check on load + manual connect button).
- **Uploads certificates / resumes to IPFS**.
- **Stores the IPFS hash on-chain** in a simple `DocumentStore` contract.
- **Shows all previously uploaded files** (clickable link), each with a **score** and **hash (CID)**.
- Lets the user **customise their profile** (name, headline, bio, location, website).

### 1. Install & run

```bash
npm install
npm run dev
```

The app will start on `http://localhost:5173`.

### 2. Smart contract

The example Solidity contract is in `contracts/DocumentStore.sol`. Deploy it (e.g. via Hardhat, Foundry, or Remix) to your preferred EVM chain and grab the deployed address.

The contract exposes:

- `storeDocument(string title, string cid, uint256 score, string url)`
- `getUserDocuments(address user) view returns (Document[] docs)`

After deployment:

1. Set the contract address using an env variable:

```bash
echo VITE_CONTRACT_ADDRESS=0xYourDeployedAddressHere > .env.local
```

2. If needed, adjust `src/config/contract.js` ABI to match any changes you make.

### 3. IPFS configuration

By default the app uses:

- `VITE_IPFS_ENDPOINT` → IPFS API endpoint (defaults to `https://ipfs.infura.io:5001`).
- `VITE_IPFS_GATEWAY` → public gateway base URL (defaults to `https://ipfs.io/ipfs`).

Example `.env.local`:

```bash
VITE_CONTRACT_ADDRESS=0xYourDeployedContract
VITE_IPFS_ENDPOINT=https://ipfs.infura.io:5001
VITE_IPFS_GATEWAY=https://ipfs.io/ipfs
```

> Note: pure front-end apps cannot hide secrets. Use a public IPFS endpoint or add a backend if you need secure pinning credentials.

### 4. Login behaviour

- On app load it calls `eth_accounts` to **auto-detect** if MetaMask is already connected.
- If a wallet is available and an account is connected, the user is forwarded directly to the **Dashboard**.
- Otherwise the **Login** screen is shown, where the user can **manually click “Connect MetaMask”**.

### 5. Main flows

- **Upload**: user enters a title + selects a file → file is uploaded to IPFS → CID + a generated score are sent to the smart contract via `storeDocument`.
- **Listing**: dashboard calls `getUserDocuments(walletAddress)` and renders:
  - Document title as a **clickable link** (IPFS gateway URL),
  - **Score**,
  - **CID (hash)**,
  - **Timestamp**.
- **Profile**: stored client-side in `localStorage` per wallet address (`cred-profile-<address>`).
