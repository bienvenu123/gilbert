import React, { useState } from 'react';
import { authService } from '../services';
import PatientManagement from './PatientManagement';
import SurgeonManagement from './SurgeonManagement';
import AnesthesistManagement from './AnesthesistManagement';
import InsuranceManagement from './InsuranceManagement';
import UserManagement from './UserManagement';
import './Dashboard.css';

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const user = authService.getCurrentUser();
  const userRole = (user?.role || 'staff').toLowerCase();
  const isAdmin = userRole === 'admin';
  const isStaff = !isAdmin;

  const handleLogout = () => {
    authService.logout();
  };

  // Staff: same as admin but no User Management. Admin/Manager: full menu.
  const allMenuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'patients', name: 'Patients', icon: '🏥' },
    { id: 'surgeons', name: 'Surgeons', icon: '👨‍⚕️' },
    { id: 'anesthesists', name: 'Anesthesists', icon: '💉' },
    { id: 'insurances', name: 'Insurance', icon: '🛡️' },
    { id: 'users', name: 'Users', icon: '👥' }
  ];
  const menuItems = isStaff ? allMenuItems.filter((item) => item.id !== 'users') : allMenuItems;

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="brand-name">Health</h2>
          {isAdmin && <span className="role-badge">Administrator</span>}
          {isStaff && <span className="role-badge role-badge-staff">Staff</span>}
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <button
              key={item.id}
              className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
              onClick={() => setActiveMenu(item.id)}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <a href="#facebook" className="social-link">facebook</a>
          <a href="#twitter" className="social-link">twitter</a>
          <a href="#google" className="social-link">Google+</a>
        </div>
      </div>

      {/* Main Content */}
      <div className="main-content">
        <div className="content-header">
          <div className="header-left">
            <h1 className="page-title">
              {activeMenu === 'dashboard' && 'Dashboard'}
              {activeMenu === 'users' && 'User Management'}
              {activeMenu === 'patients' && 'Patient Management'}
              {activeMenu === 'surgeons' && 'Surgeon Management'}
              {activeMenu === 'anesthesists' && 'Anesthesist Management'}
              {activeMenu === 'insurances' && 'Insurance Management'}
            </h1>
            <p className="page-subtitle">
              {activeMenu === 'dashboard' && 'Hospital Management System - Admin View'}
              {activeMenu === 'users' && 'Manage system users, roles, and access'}
              {activeMenu === 'patients' && 'Manage patient records and medical information'}
              {activeMenu === 'surgeons' && 'Manage surgeon staff and specialties'}
              {activeMenu === 'anesthesists' && 'Manage anesthesia team members'}
              {activeMenu === 'insurances' && 'Manage insurance providers and policies'}
            </p>
          </div>
          <div className="header-right">
            <button className="icon-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="icon-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="11" cy="11" r="8" strokeWidth="2"/>
                <path d="M21 21l-4.35-4.35" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <div className="user-avatar" onClick={() => setShowUserMenu(!showUserMenu)}>
              <div className="avatar-circle">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </div>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
              {showUserMenu && (
                <div className="user-dropdown">
                  <button onClick={handleLogout} className="dropdown-item">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <polyline points="16 17 21 12 16 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <line x1="21" y1="12" x2="9" y2="12" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="content-body">
          {/* Render different content based on active menu (Users only for admin/manager) */}
          {activeMenu === 'users' && !isStaff && <UserManagement />}
          {activeMenu === 'patients' && <PatientManagement canDelete={!isStaff} />}
          {activeMenu === 'surgeons' && <SurgeonManagement canDelete={!isStaff} />}
          {activeMenu === 'anesthesists' && <AnesthesistManagement canDelete={!isStaff} />}
          {activeMenu === 'insurances' && <InsuranceManagement canDelete={!isStaff} />}
          
          {/* Dashboard Overview */}
          {activeMenu === 'dashboard' && (
            <div className="dashboard-overview">
              <h2>Hospital Management System</h2>
              <p className="dashboard-subtitle">
                {isStaff ? 'Welcome to the staff dashboard. Select a section to manage data.' : 'Welcome to the admin dashboard. Select a menu item to manage your data.'}
              </p>
              
              <div className="overview-grid">
                <div className="overview-card">
                  <div className="overview-icon">🏥</div>
                  <h3>Patients</h3>
                  <p>Manage patient records, surgeries, and medical information</p>
                  <button className="overview-btn" onClick={() => setActiveMenu('patients')}>
                    Manage Patients
                  </button>
                </div>
                
                <div className="overview-card">
                  <div className="overview-icon">👨‍⚕️</div>
                  <h3>Surgeons</h3>
                  <p>Manage surgeon staff and their specialties</p>
                  <button className="overview-btn" onClick={() => setActiveMenu('surgeons')}>
                    Manage Surgeons
                  </button>
                </div>
                
                <div className="overview-card">
                  <div className="overview-icon">💉</div>
                  <h3>Anesthesists</h3>
                  <p>Manage anesthesia team members</p>
                  <button className="overview-btn" onClick={() => setActiveMenu('anesthesists')}>
                    Manage Anesthesists
                  </button>
                </div>
                
                <div className="overview-card">
                  <div className="overview-icon">🛡️</div>
                  <h3>Insurance</h3>
                  <p>Manage insurance providers and policies</p>
                  <button className="overview-btn" onClick={() => setActiveMenu('insurances')}>
                    Manage Insurance
                  </button>
                </div>
                
                {!isStaff && (
                  <div className="overview-card">
                    <div className="overview-icon">👥</div>
                    <h3>Users</h3>
                    <p>Manage system users, roles (Admin, Staff, Viewer), and access</p>
                    <button className="overview-btn" onClick={() => setActiveMenu('users')}>
                      Manage Users
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
