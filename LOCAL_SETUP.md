# Local Hardhat Network Setup

## ✅ Current Status

- **Hardhat node is running** on `http://127.0.0.1:8545`
- **Contract deployed** at: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- **Contract address added** to `.env.local`

## 🔧 Connect MetaMask to Local Network

### Step 1: Add Local Network to MetaMask

1. Open MetaMask
2. Click the network dropdown (top of MetaMask)
3. Click "Add Network" → "Add a network manually"
4. Fill in these details:
   - **Network Name**: `Hardhat Local`
   - **RPC URL**: `http://127.0.0.1:8545`
   - **Chain ID**: `1337`
   - **Currency Symbol**: `ETH`
   - **Block Explorer**: (leave empty)
5. Click "Save"

### Step 2: Import Test Account (Optional)

The Hardhat node provides 20 test accounts with 10,000 ETH each. To use one:

1. In MetaMask, click the account icon (top right)
2. Click "Import Account"
3. Copy one of the private keys from the Hardhat node terminal output
4. Paste it and click "Import"

**⚠️ Security Note**: These are test accounts only. Never use these private keys on mainnet or share them.

### Step 3: Connect to Local Network

1. Select "Hardhat Local" network in MetaMask
2. You should see test ETH in your account

## 🚀 Test Your App

1. **Restart your dev server** (if it's running):

   ```bash
   npm run dev
   ```

2. **Open your app** in the browser: `http://localhost:5173`

3. **Connect MetaMask**:

   - Click "Connect with MetaMask"
   - Make sure you're on the "Hardhat Local" network
   - Approve the connection

4. **Test uploading a document**:
   - Go to Dashboard
   - Upload a test file
   - Approve the transaction in MetaMask
   - Your document should appear in the list!

## 📝 Available Test Accounts

The Hardhat node provides these test accounts (check the terminal output for private keys):

- Account 0: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266` (10,000 ETH)
- Account 1: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8` (10,000 ETH)
- ... and 18 more accounts

## 🛠️ Troubleshooting

**Problem**: MetaMask can't connect to local network

- **Solution**: Make sure the Hardhat node is still running in the terminal

**Problem**: Transaction fails

- **Solution**: Check you're on the "Hardhat Local" network in MetaMask
- Make sure you have ETH in your account (you should have 10,000 ETH)

**Problem**: Contract not found

- **Solution**: Verify the contract address in `.env.local` matches: `0x5FbDB2315678afecb367f032d93F642f64180aa3`
- Restart your dev server after updating `.env.local`

**Problem**: Can't see transactions

- **Solution**: The local network doesn't have a block explorer, but you can see transactions in the Hardhat node terminal

## 🛑 Stop the Hardhat Node

When you're done testing, stop the Hardhat node by:

- Going to the terminal where it's running
- Press `Ctrl + C`

## 📚 Next Steps

Once you've tested locally, you can:

1. Deploy to Sepolia testnet for more realistic testing
2. Deploy to mainnet for production (when ready)

Deployment instructions removed; add new deployment docs as needed.
