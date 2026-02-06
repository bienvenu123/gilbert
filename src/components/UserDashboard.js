import React, { useState } from 'react';
import { authService } from '../services';
import './Dashboard.css';

function UserDashboard() {
  const [activeMenu, setActiveMenu] = useState('home');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const user = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
  };

  const menuItems = [
    { id: 'home', name: 'Home', icon: '🏠' },
    { id: 'myorders', name: 'My Orders', icon: '📦' },
    { id: 'profile', name: 'Profile', icon: '👤' },
    { id: 'wishlist', name: 'Wishlist', icon: '❤️' },
    { id: 'help', name: 'Help', icon: '❓' }
  ];

  const recentOrders = [
    { id: '#1234', product: 'Product A', date: '2024-02-01', status: 'Delivered', amount: '$99.00' },
    { id: '#1235', product: 'Product B', date: '2024-02-03', status: 'Shipping', amount: '$149.00' },
    { id: '#1236', product: 'Product C', date: '2024-02-05', status: 'Processing', amount: '$79.00' },
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="brand-name">eShop</h2>
          <span className="role-badge user-role">Customer</span>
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
            <h1 className="page-title">My Dashboard</h1>
            <p className="page-subtitle">Welcome back, {user?.name || 'User'}!</p>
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
              <div className="avatar-circle">U</div>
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
          {/* User Stats */}
          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon blue">📦</div>
              <div className="stat-info">
                <h3>Total Orders</h3>
                <p className="stat-number">12</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon green">✅</div>
              <div className="stat-info">
                <h3>Completed</h3>
                <p className="stat-number">8</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon orange">🚚</div>
              <div className="stat-info">
                <h3>In Transit</h3>
                <p className="stat-number">3</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon purple">❤️</div>
              <div className="stat-info">
                <h3>Wishlist</h3>
                <p className="stat-number">24</p>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="orders-section">
            <h2>Recent Orders</h2>
            <div className="table-container">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Product</th>
                    <th>Date</th>
                    <th>Amount</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="order-id">{order.id}</td>
                      <td>{order.product}</td>
                      <td>{order.date}</td>
                      <td className="price">{order.amount}</td>
                      <td>
                        <span className={`status-badge ${
                          order.status === 'Delivered' ? 'status-green' :
                          order.status === 'Shipping' ? 'status-blue' :
                          'status-orange'
                        }`}>
                          <span className="status-dot"></span>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDashboard;
