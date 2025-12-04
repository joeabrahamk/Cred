import { BrowserProvider, Contract } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../config/contract';

export const getProvider = () => {
  if (!window.ethereum) {
    throw new Error('MetaMask (or another EIP-1193 provider) was not found in this browser.');
  }
  return new BrowserProvider(window.ethereum);
};

export const getCurrentAccount = async () => {
  if (!window.ethereum) return null;
  try {
    const provider = getProvider();
    const accounts = await provider.send('eth_accounts', []);
    return accounts && accounts.length > 0 ? accounts[0] : null;
  } catch (error) {
    console.error('Error getting current account:', error);
    return null;
  }
};

export const connectWallet = async () => {
  try {
    const provider = getProvider();
    const accounts = await provider.send('eth_requestAccounts', []);
    if (!accounts || accounts.length === 0) {
      throw new Error('No accounts returned from wallet.');
    }
    return accounts[0];
  } catch (error) {
    if (error.code === 4001) {
      throw new Error('Please connect your wallet in MetaMask.');
    }
    throw new Error(`Failed to connect wallet: ${error.message || 'Unknown error'}`);
  }
};

const getContract = async () => {
  if (!CONTRACT_ADDRESS) {
    throw new Error(
      'Contract address is not configured. Please set VITE_CONTRACT_ADDRESS in your .env.local file. ' +
      'See SETUP.md for deployment instructions.'
    );
  }

  try {
    const provider = getProvider();
    const signer = await provider.getSigner();
    const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
    
    // Verify contract is deployed by checking code
    const code = await provider.getCode(CONTRACT_ADDRESS);
    if (code === '0x') {
      throw new Error(`No contract found at address ${CONTRACT_ADDRESS}. Please verify the address is correct.`);
    }

    return contract;
  } catch (error) {
    if (error.message.includes('not configured')) {
      throw error;
    }
    if (error.message.includes('No contract found')) {
      throw error;
    }
    throw new Error(`Failed to get contract instance: ${error.message || 'Unknown error'}`);
  }
};

export const storeDocumentOnChain = async ({ title, cid, score, url }) => {
  try {
    if (!title || !cid) {
      throw new Error('Title and CID are required');
    }

    const contract = await getContract();
    
    // Validate score
    const scoreNum = Number(score);
    if (isNaN(scoreNum) || scoreNum < 0 || scoreNum > 100) {
      throw new Error('Score must be between 0 and 100');
    }

    console.log('Storing document on-chain:', { title, cid, score: scoreNum, url });
    
    // Estimate gas first
    try {
      const gasEstimate = await contract.storeDocument.estimateGas(
        title,
        cid,
        BigInt(scoreNum),
        url || ''
      );
      console.log('Estimated gas:', gasEstimate.toString());
    } catch (gasError) {
      console.warn('Gas estimation failed:', gasError);
    }

    // Send transaction
    const tx = await contract.storeDocument(
      title,
      cid,
      BigInt(scoreNum),
      url || ''
    );
    
    console.log('Transaction sent:', tx.hash);
    
    // Wait for confirmation
    const receipt = await tx.wait();
    console.log('Transaction confirmed:', receipt);
    
    return receipt;
  } catch (error) {
    console.error('storeDocumentOnChain error:', error);
    
    // Provide user-friendly error messages
    if (error.code === 4001) {
      throw new Error('Transaction was rejected. Please approve the transaction in MetaMask.');
    }
    if (error.code === -32603) {
      throw new Error('Transaction failed. You may not have enough ETH for gas fees.');
    }
    if (error.message.includes('insufficient funds')) {
      throw new Error('Insufficient funds for gas. Please add more ETH to your wallet.');
    }
    if (error.message.includes('network')) {
      throw new Error('Network error. Please check your network connection and try again.');
    }
    
    throw new Error(`Failed to store document on-chain: ${error.message || 'Unknown error'}`);
  }
};

export const fetchUserDocuments = async (account) => {
  try {
    if (!account) {
      throw new Error('Account address is required');
    }

    const contract = await getContract();
    
    console.log('Fetching documents for account:', account);
    
    // Call the contract view function
    const docs = await contract.getUserDocuments(account);
    
    // Transform the response
    const transformedDocs = docs.map((d, index) => {
      try {
        return {
          title: d.title || `Document ${index + 1}`,
          cid: d.cid || '',
          score: d.score ? Number(d.score) : 0,
          url: d.url || '',
          timestamp: d.timestamp ? d.timestamp.toString() : null
        };
      } catch (err) {
        console.error('Error transforming document:', err, d);
        return null;
      }
    }).filter(Boolean); // Remove any null entries

    console.log(`Fetched ${transformedDocs.length} documents`);
    return transformedDocs;
  } catch (error) {
    console.error('fetchUserDocuments error:', error);
    
    // Provide user-friendly error messages
    if (error.message.includes('not configured')) {
      throw error;
    }
    if (error.message.includes('No contract found')) {
      throw error;
    }
    if (error.message.includes('network')) {
      throw new Error('Network error. Please check your connection and try again.');
    }
    
    throw new Error(`Failed to fetch documents: ${error.message || 'Unknown error'}`);
  }
};

// Helper function to check if contract is configured
export const isContractConfigured = () => {
  return !!CONTRACT_ADDRESS;
};

// Helper function to get current network
export const getCurrentNetwork = async () => {
  try {
    const provider = getProvider();
    const network = await provider.getNetwork();
    return {
      chainId: Number(network.chainId),
      name: network.name
    };
  } catch (error) {
    console.error('Error getting network:', error);
    return null;
  }
};
