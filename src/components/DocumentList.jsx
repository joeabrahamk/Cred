import React from 'react';

const DocumentList = ({ documents }) => {
  const getFileIcon = (fileName) => {
    const ext = fileName?.split('.').pop()?.toLowerCase();
    if (['pdf'].includes(ext)) return '📄';
    if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) return '🖼️';
    if (['doc', 'docx'].includes(ext)) return '📝';
    return '📎';
  };

  const getScoreColor = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'medium';
    return 'low';
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return null;
    const date = new Date(Number(timestamp) * 1000);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="documents-list">
      {documents.map((doc, idx) => (
        <div className="document-card" key={`${doc.cid}-${idx}`}>
          <div className="document-card-header">
            <div className="document-icon">{getFileIcon(doc.title)}</div>
            <div className="document-main-info">
              {doc.url ? (
                <a 
                  href={doc.url} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="document-title"
                >
                  {doc.title || 'Untitled document'}
                </a>
              ) : (
                <span className="document-title">{doc.title || 'Untitled document'}</span>
              )}
              {doc.timestamp && (
                <div className="document-date">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {formatDate(doc.timestamp)}
                </div>
              )}
            </div>
            <div className={`document-score score-${getScoreColor(doc.score)}`}>
              <span className="score-value">{doc.score ?? '-'}</span>
              <span className="score-label">Score</span>
            </div>
          </div>
          
          <div className="document-card-footer">
            <div className="document-hash">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="9" x2="20" y2="9" />
                <line x1="4" y1="15" x2="20" y2="15" />
                <line x1="10" y1="3" x2="8" y2="21" />
                <line x1="16" y1="3" x2="14" y2="21" />
              </svg>
              <code className="hash-code">{doc.cid}</code>
              <button
                className="hash-copy"
                onClick={() => {
                  navigator.clipboard.writeText(doc.cid);
                }}
                title="Copy CID"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
            </div>
            {doc.url && (
              <a 
                href={doc.url} 
                target="_blank" 
                rel="noreferrer" 
                className="document-view-btn"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
                View on IPFS
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default DocumentList;
