import { create } from 'ipfs-http-client';

// IPFS Configuration
const IPFS_ENDPOINT = import.meta.env.VITE_IPFS_ENDPOINT || 'https://ipfs.infura.io:5001';
const IPFS_PROJECT_ID = import.meta.env.VITE_IPFS_PROJECT_ID;
const IPFS_PROJECT_SECRET = import.meta.env.VITE_IPFS_PROJECT_SECRET;
const PINATA_JWT = import.meta.env.VITE_PINATA_JWT;

let client;

const getClient = () => {
  if (!client) {
    const config = {
      url: IPFS_ENDPOINT.includes('pinata') 
        ? `${IPFS_ENDPOINT}/pinning/pinFileToIPFS`
        : `${IPFS_ENDPOINT}/api/v0`
    };

    // Add authentication headers for Infura
    if (IPFS_PROJECT_ID && IPFS_PROJECT_SECRET && IPFS_ENDPOINT.includes('infura')) {
      const auth = btoa(`${IPFS_PROJECT_ID}:${IPFS_PROJECT_SECRET}`);
      config.headers = {
        authorization: `Basic ${auth}`
      };
    }

    // Add Pinata JWT authentication
    if (PINATA_JWT && IPFS_ENDPOINT.includes('pinata')) {
      config.headers = {
        authorization: `Bearer ${PINATA_JWT}`
      };
    }

    try {
      client = create(config);
    } catch (error) {
      console.error('Failed to create IPFS client:', error);
      throw new Error('Failed to initialize IPFS client. Check your configuration.');
    }
  }
  return client;
};

export const uploadToIpfs = async (file) => {
  try {
    // Validate file
    if (!file) {
      throw new Error('No file provided');
    }

    // Check file size (max 10MB for most services)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      throw new Error(`File size exceeds 10MB limit. Your file is ${(file.size / 1024 / 1024).toFixed(2)}MB`);
    }

    const ipfs = getClient();
    
    // Handle Pinata upload differently
    if (IPFS_ENDPOINT.includes('pinata') && PINATA_JWT) {
      return await uploadToPinata(file);
    }

    // Standard IPFS upload (Infura, local node, etc.)
    const { cid } = await ipfs.add(file, {
      pin: true, // Pin the file to ensure persistence
      progress: (bytes) => {
        // Optional: track upload progress
        console.log(`Uploaded ${bytes} bytes`);
      }
    });

    const cidStr = cid.toString();
    const gateway = import.meta.env.VITE_IPFS_GATEWAY || 'https://ipfs.io/ipfs';
    const url = `${gateway}/${cidStr}`;

    return { cid: cidStr, url };
  } catch (error) {
    console.error('IPFS upload error:', error);
    
    // Provide user-friendly error messages
    if (error.message.includes('401') || error.message.includes('403')) {
      throw new Error('IPFS authentication failed. Check your credentials in .env.local');
    }
    if (error.message.includes('network') || error.message.includes('fetch')) {
      throw new Error('Network error. Check your IPFS endpoint configuration.');
    }
    if (error.message.includes('size')) {
      throw error; // Already user-friendly
    }
    
    throw new Error(`Failed to upload to IPFS: ${error.message || 'Unknown error'}`);
  }
};

// Pinata-specific upload function
const uploadToPinata = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const metadata = JSON.stringify({
      name: file.name,
    });
    formData.append('pinataMetadata', metadata);

    const options = JSON.stringify({
      cidVersion: 0,
    });
    formData.append('pinataOptions', options);

    const response = await fetch(`${IPFS_ENDPOINT}/pinning/pinFileToIPFS`, {
      method: 'POST',
      headers: {
        authorization: `Bearer ${PINATA_JWT}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error?.details || `HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const cidStr = data.IpfsHash;
    const gateway = import.meta.env.VITE_IPFS_GATEWAY || 'https://gateway.pinata.cloud/ipfs';
    const url = `${gateway}/${cidStr}`;

    return { cid: cidStr, url };
  } catch (error) {
    console.error('Pinata upload error:', error);
    throw error;
  }
};

// Helper function to check IPFS connectivity
export const checkIpfsConnection = async () => {
  try {
    const ipfs = getClient();
    // Try to get the IPFS version as a connectivity test
    if (ipfs.version) {
      await ipfs.version();
    }
    return true;
  } catch (error) {
    console.error('IPFS connection check failed:', error);
    return false;
  }
};
