import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services';
import './Dashboard.css';

function AdminDashboard() {
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
  };

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'users', name: 'Users', icon: '👥' },
    { id: 'orders', name: 'Orders', icon: '🛒' },
    { id: 'products', name: 'Products', icon: '📦' },
    { id: 'analytics', name: 'Analytics', icon: '📈' },
    { id: 'settings', name: 'Settings', icon: '⚙️' }
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="brand-name">Admin Panel</h2>
          <span className="role-badge">Administrator</span>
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
            <h1 className="page-title">Admin Dashboard</h1>
            <p className="page-subtitle">Welcome back, {user?.name || 'Admin'}!</p>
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
              <div className="avatar-circle">A</div>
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
          {/* Stats Cards */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">👥</div>
              <div className="stat-info">
                <h3>Total Users</h3>
                <p className="stat-number">1,234</p>
                <span className="stat-change positive">+12% from last month</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">💰</div>
              <div className="stat-info">
                <h3>Total Revenue</h3>
                <p className="stat-number">$45,678</p>
                <span className="stat-change positive">+8.5% from last month</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange">🛒</div>
              <div className="stat-info">
                <h3>Total Orders</h3>
                <p className="stat-number">892</p>
                <span className="stat-change negative">-3% from last month</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon purple">📦</div>
              <div className="stat-info">
                <h3>Products</h3>
                <p className="stat-number">456</p>
                <span className="stat-change positive">+24 new products</span>
              </div>
            </div>
          </div>

          {/* Admin Actions */}
          <div className="admin-actions">
            <h2>Quick Actions</h2>
            <div className="actions-grid">
              <button className="action-card">
                <span className="action-icon">➕</span>
                <span>Add New User</span>
              </button>
              <button className="action-card">
                <span className="action-icon">📝</span>
                <span>Create Product</span>
              </button>
              <button className="action-card">
                <span className="action-icon">📊</span>
                <span>View Reports</span>
              </button>
              <button className="action-card">
                <span className="action-icon">⚙️</span>
                <span>System Settings</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;
