import React, { useState } from 'react';
import { logout } from '../services/auth';
import { useNavigate } from 'react-router-dom';
import MedicineForm from './MedicineForm';
import BatchForm from './BatchForm';
import QRGenerator from './QRGenerator';
import '../styles/Dashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('medicines');
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Medical QR Verification System</h1>
          <p>Admin Dashboard</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <nav className="dashboard-nav">
        <button
          className={`nav-btn ${activeTab === 'medicines' ? 'active' : ''}`}
          onClick={() => setActiveTab('medicines')}
        >
          Medicines
        </button>
        <button
          className={`nav-btn ${activeTab === 'batches' ? 'active' : ''}`}
          onClick={() => setActiveTab('batches')}
        >
          Batches
        </button>
        <button
          className={`nav-btn ${activeTab === 'qrcode' ? 'active' : ''}`}
          onClick={() => setActiveTab('qrcode')}
        >
          QR Codes
        </button>
      </nav>

      <main className="dashboard-content">
        {activeTab === 'medicines' && <MedicineForm />}
        {activeTab === 'batches' && <BatchForm />}
        {activeTab === 'qrcode' && <QRGenerator />}
      </main>
    </div>
  );
};

export default AdminDashboard;
