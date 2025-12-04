import React, { useState } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';

const App = () => {
  const [account, setAccount] = useState(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    setAccount(null);
    navigate('/');
  };

  return (
    <div className="app-root">
      <Routes>
        <Route
          path="/"
          element={
            account ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <LoginPage onLogin={setAccount} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            account ? (
              <DashboardPage account={account} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/profile"
          element={
            account ? (
              <ProfilePage account={account} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

export default App;
