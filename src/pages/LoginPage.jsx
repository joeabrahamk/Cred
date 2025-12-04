import React, { useState } from 'react';
import { connectWallet } from '../web3/eth';

const LoginPage = ({ onLogin }) => {
  const [error, setError] = useState('');
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async () => {
    setError('');
    setConnecting(true);
    try {
      const account = await connectWallet();
      if (account) {
        onLogin(account);
      }
    } catch (e) {
      setError(e.message || 'Failed to connect wallet');
    } finally {
      setConnecting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="brand-title">Cred DApp</h1>
        <p className="subtitle">
          Connect your MetaMask wallet to upload and verify your credentials on-chain.
        </p>

        <div className="auth-section">
          <h2>Connect wallet</h2>
          <p className="helper-text">
            Click the button below to open MetaMask. You stay in control and choose
            when to connect.
          </p>
          <button
            className="primary-btn metamask-btn"
            onClick={handleConnect}
            disabled={connecting}
          >
            <span className="metamask-icon" aria-hidden="true">
              <svg
                width="20"
                height="20"
                viewBox="0 0 212 189"
                xmlns="http://www.w3.org/2000/svg"
              >
                <polygon fill="#E2761B" points="99.6,0 41.3,43.4 52.1,17.6" />
                <polygon fill="#E4761B" points="112.4,0 160,17.6 170.6,43.4" />
                <polygon fill="#E4761B" points="48.3,134.6 35.1,135 40,151" />
                <polygon fill="#E2761B" points="163.6,134.6 171.1,151 176,135" />
              </svg>
            </span>
            <span>{connecting ? 'Connecting…' : 'Connect with MetaMask'}</span>
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}

        <div className="info-box">
          <p>
            After connecting, you&apos;ll be able to upload certificates and resumes,
            store them on IPFS, and anchor their hashes on-chain for tamper-proof
            verification.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;


