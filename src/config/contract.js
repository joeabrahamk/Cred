// Fill these values after deploying your smart contract.
// The front-end expects two functions:
//  - storeDocument(string title, string cid, uint256 score, string url)
//  - getUserDocuments(address user) view returns (tuple(string title,string cid,uint256 score,string url,uint256 timestamp)[])

export const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS || '';

export const CONTRACT_ABI = [
  {
    inputs: [
      { internalType: 'string', name: 'title', type: 'string' },
      { internalType: 'string', name: 'cid', type: 'string' },
      { internalType: 'uint256', name: 'score', type: 'uint256' },
      { internalType: 'string', name: 'url', type: 'string' }
    ],
    name: 'storeDocument',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function'
  },
  {
    inputs: [{ internalType: 'address', name: 'user', type: 'address' }],
    name: 'getUserDocuments',
    outputs: [
      {
        components: [
          { internalType: 'string', name: 'title', type: 'string' },
          { internalType: 'string', name: 'cid', type: 'string' },
          { internalType: 'uint256', name: 'score', type: 'uint256' },
          { internalType: 'string', name: 'url', type: 'string' },
          { internalType: 'uint256', name: 'timestamp', type: 'uint256' }
        ],
        internalType: 'struct DocumentStore.Document[]',
        name: '',
        type: 'tuple[]'
      }
    ],
    stateMutability: 'view',
    type: 'function'
  }
];


