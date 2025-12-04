import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import UploadForm from '../components/UploadForm';
import DocumentList from '../components/DocumentList';
import { fetchUserDocuments } from '../web3/eth';

const loadProfile = (account) => {
  try {
    const raw = window.localStorage.getItem(`cred-profile-${account}`);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const DashboardPage = ({ account, onLogout }) => {
  const [documents, setDocuments] = useState([]);
  const [loadingDocs, setLoadingDocs] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterScore, setFilterScore] = useState('all');
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const existing = loadProfile(account);
    if (existing) {
      setProfile(existing);
    }
  }, [account]);

  const reloadDocuments = async () => {
    setError('');
    setLoadingDocs(true);
    try {
      const docs = await fetchUserDocuments(account);
      setDocuments(docs);
    } catch (e) {
      console.error(e);
      setError('Unable to load your uploaded files from the contract.');
    } finally {
      setLoadingDocs(false);
    }
  };

  useEffect(() => {
    reloadDocuments();
  }, [account]);

  const handleUploadSuccess = () => {
    reloadDocuments();
  };

  const filteredDocuments = documents.filter((doc) => {
    const matchesSearch = doc.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.cid?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterScore === 'all' || 
                         (filterScore === 'high' && doc.score >= 80) ||
                         (filterScore === 'medium' && doc.score >= 60 && doc.score < 80) ||
                         (filterScore === 'low' && doc.score < 60);
    return matchesSearch && matchesFilter;
  });

  const stats = {
    total: documents.length,
    highScore: documents.filter(d => d.score >= 80).length,
    averageScore: documents.length > 0
      ? Math.round(documents.reduce((sum, d) => sum + (d.score || 0), 0) / documents.length)
      : 0
  };

  return (
    <div className="page-root">
      <header className="topbar">
        <div className="topbar-left">
          <span className="logo-mark">Cred</span>
          <span className="topbar-title">Dashboard</span>
        </div>
        <div className="topbar-right">
          <span className="account-pill">
            {account.slice(0, 6)}…{account.slice(-4)}
          </span>
          <Link to="/profile" className="ghost-btn">
            Profile
          </Link>
          <button className="ghost-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-main">
        {/* Welcome Section */}
        <div className="dashboard-welcome">
          <div className="welcome-content">
            <h1 className="welcome-title">
              Welcome back{profile?.name ? `, ${profile.name.split(' ')[0]}` : ''}!
            </h1>
            <p className="welcome-subtitle">
              Manage your verified credentials and certificates on the blockchain
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon stat-icon-total">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.total}</div>
              <div className="stat-label">Total Documents</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-high">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.highScore}</div>
              <div className="stat-label">High Score (80+)</div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon stat-icon-avg">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <div className="stat-content">
              <div className="stat-value">{stats.averageScore}</div>
              <div className="stat-label">Average Score</div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-content-grid">
          {/* Upload Section */}
          <div className="dashboard-upload-section">
            <div className="dashboard-card">
              <div className="card-header">
                <h2 className="card-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  Upload New Document
                </h2>
                <p className="card-description">
                  Upload certificates, resumes, or any credentials. Files are stored on IPFS and hashes are recorded on-chain.
                </p>
              </div>
              <UploadForm account={account} onSuccess={handleUploadSuccess} />
            </div>
          </div>

          {/* Documents Section */}
          <div className="dashboard-documents-section">
            <div className="dashboard-card">
              <div className="card-header">
                <h2 className="card-title">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  Your Documents
                </h2>
                <p className="card-description">
                  {documents.length === 0 
                    ? 'Start by uploading your first document'
                    : `${documents.length} document${documents.length !== 1 ? 's' : ''} stored on-chain`}
                </p>
              </div>

              {/* Search and Filter */}
              {documents.length > 0 && (
                <div className="documents-controls">
                  <div className="search-box">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Search documents..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="search-input"
                    />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="search-clear"
                        aria-label="Clear search"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    )}
                  </div>

                  <div className="filter-group">
                    <label className="filter-label">Filter by score:</label>
                    <select
                      value={filterScore}
                      onChange={(e) => setFilterScore(e.target.value)}
                      className="filter-select"
                    >
                      <option value="all">All Scores</option>
                      <option value="high">High (80+)</option>
                      <option value="medium">Medium (60-79)</option>
                      <option value="low">Low (&lt;60)</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Documents List */}
              {loadingDocs ? (
                <div className="loading-state">
                  <div className="spinner" />
                  <p>Loading documents from blockchain...</p>
                </div>
              ) : error ? (
                <div className="error-state">
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                  <p className="error-text">{error}</p>
                  <button className="primary-btn" onClick={reloadDocuments}>
                    Try Again
                  </button>
                </div>
              ) : filteredDocuments.length === 0 ? (
                <div className="empty-state">
                  {documents.length === 0 ? (
                    <>
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                      </svg>
                      <h3>No documents yet</h3>
                      <p>Upload your first certificate or resume to get started</p>
                    </>
                  ) : (
                    <>
                      <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                      </svg>
                      <h3>No documents found</h3>
                      <p>Try adjusting your search or filter criteria</p>
                      <button className="ghost-btn" onClick={() => { setSearchQuery(''); setFilterScore('all'); }}>
                        Clear Filters
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <DocumentList documents={filteredDocuments} />
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
