import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const loadProfile = (account) => {
  try {
    const raw = window.localStorage.getItem(`cred-profile-${account}`);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

const saveProfile = (account, profile) => {
  window.localStorage.setItem(`cred-profile-${account}`, JSON.stringify(profile));
};

const ProfilePage = ({ account, onLogout }) => {
  const [profile, setProfile] = useState({
    name: '',
    headline: '',
    bio: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    twitter: '',
    github: '',
    linkedin: '',
    avatar: ''
  });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('personal');

  useEffect(() => {
    const existing = loadProfile(account);
    if (existing) {
      setProfile(existing);
    }
  }, [account]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile((prev) => ({ ...prev, avatar: reader.result }));
        setSaved(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    // Simulate save delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));
    saveProfile(account, profile);
    setSaved(true);
    setSaving(false);
    setTimeout(() => setSaved(false), 3000);
  };

  const getInitials = (name) => {
    if (!name) return account.slice(2, 4).toUpperCase();
    const parts = name.trim().split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  return (
    <div className="page-root">
      <header className="topbar">
        <div className="topbar-left">
          <span className="logo-mark">Cred</span>
          <span className="topbar-title">Profile</span>
        </div>
        <div className="topbar-right">
          <span className="account-pill">
            {account.slice(0, 6)}…{account.slice(-4)}
          </span>
          <Link to="/dashboard" className="ghost-btn">
            Dashboard
          </Link>
          <button className="ghost-btn" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="profile-main">
        {/* Profile Header/Preview Card */}
        <div className="profile-header-card">
          <div className="profile-avatar-section">
            <div className="avatar-container">
              {profile.avatar ? (
                <img src={profile.avatar} alt="Profile" className="avatar-img" />
              ) : (
                <div className="avatar-placeholder">
                  {getInitials(profile.name)}
                </div>
              )}
              <label htmlFor="avatar-upload" className="avatar-upload-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                style={{ display: 'none' }}
              />
            </div>
            <div className="profile-header-info">
              <h1 className="profile-name">{profile.name || 'Your Name'}</h1>
              <p className="profile-headline">{profile.headline || 'Your professional headline'}</p>
              {profile.location && (
                <div className="profile-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {profile.location}
                </div>
              )}
            </div>
          </div>
          {profile.bio && (
            <p className="profile-bio-preview">{profile.bio}</p>
          )}
        </div>

        {/* Main Content */}
        <div className="profile-content-grid">
          {/* Form Section */}
          <div className="profile-form-section">
            <div className="profile-tabs">
              <button
                className={`profile-tab ${activeTab === 'personal' ? 'active' : ''}`}
                onClick={() => setActiveTab('personal')}
              >
                Personal
              </button>
              <button
                className={`profile-tab ${activeTab === 'contact' ? 'active' : ''}`}
                onClick={() => setActiveTab('contact')}
              >
                Contact
              </button>
              <button
                className={`profile-tab ${activeTab === 'social' ? 'active' : ''}`}
                onClick={() => setActiveTab('social')}
              >
                Social
              </button>
            </div>

            <form className="profile-form" onSubmit={handleSubmit}>
              {activeTab === 'personal' && (
                <div className="form-section">
                  <h3 className="form-section-title">Personal Information</h3>
                  <div className="form-row">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={profile.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="headline">Professional Headline</label>
                    <input
                      id="headline"
                      name="headline"
                      type="text"
                      value={profile.headline}
                      onChange={handleChange}
                      placeholder="Senior Blockchain Developer"
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="bio">Bio</label>
                    <textarea
                      id="bio"
                      name="bio"
                      rows={5}
                      value={profile.bio}
                      onChange={handleChange}
                      placeholder="Tell people about yourself, your experience, and what you're passionate about..."
                    />
                    <span className="char-count">{profile.bio.length} / 500</span>
                  </div>

                  <div className="form-row">
                    <label htmlFor="location">Location</label>
                    <input
                      id="location"
                      name="location"
                      type="text"
                      value={profile.location}
                      onChange={handleChange}
                      placeholder="San Francisco, CA"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'contact' && (
                <div className="form-section">
                  <h3 className="form-section-title">Contact Information</h3>
                  <div className="form-row">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={handleChange}
                      placeholder="john.doe@example.com"
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={profile.phone}
                      onChange={handleChange}
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="website">Website</label>
                    <input
                      id="website"
                      name="website"
                      type="url"
                      value={profile.website}
                      onChange={handleChange}
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'social' && (
                <div className="form-section">
                  <h3 className="form-section-title">Social Links</h3>
                  <div className="form-row">
                    <label htmlFor="twitter">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                      </svg>
                      Twitter / X
                    </label>
                    <input
                      id="twitter"
                      name="twitter"
                      type="text"
                      value={profile.twitter}
                      onChange={handleChange}
                      placeholder="@username"
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="github">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                      </svg>
                      GitHub
                    </label>
                    <input
                      id="github"
                      name="github"
                      type="text"
                      value={profile.github}
                      onChange={handleChange}
                      placeholder="username"
                    />
                  </div>

                  <div className="form-row">
                    <label htmlFor="linkedin">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.02H3.555V9h3.564v11.453zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </label>
                    <input
                      id="linkedin"
                      name="linkedin"
                      type="text"
                      value={profile.linkedin}
                      onChange={handleChange}
                      placeholder="username or full URL"
                    />
                  </div>
                </div>
              )}

              <div className="form-actions">
                <button className="primary-btn" type="submit" disabled={saving}>
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                {saved && (
                  <span className="save-success">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    Saved successfully!
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Preview/Info Card */}
          <div className="profile-info-card">
            <h3 className="info-card-title">Profile Preview</h3>
            <div className="info-card-content">
              <p className="info-text">
                This is how your profile will appear to others. Make sure all information is accurate and up to date.
              </p>
              <div className="info-divider" />
              <div className="wallet-info">
                <span className="info-label">Wallet Address</span>
                <code className="wallet-address">{account}</code>
              </div>
              <div className="info-divider" />
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-value">-</span>
                  <span className="stat-label">Documents</span>
                </div>
                <div className="stat-item">
                  <span className="stat-value">-</span>
                  <span className="stat-label">Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProfilePage;
