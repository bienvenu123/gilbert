import React, { useState } from 'react';
import { authService } from '../services';
import PatientManagement from './PatientManagement';
import SurgeonManagement from './SurgeonManagement';
import AnesthesistManagement from './AnesthesistManagement';
import InsuranceManagement from './InsuranceManagement';
import './Dashboard.css';

function Dashboard() {
  const [activeMenu, setActiveMenu] = useState('order');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedRow, setSelectedRow] = useState(1);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const user = authService.getCurrentUser();
  const userRole = user?.role || 'user';

  console.log('Dashboard rendering:', { user, userRole });

  const handleLogout = () => {
    // Use authService to logout (clears tokens and redirects)
    authService.logout();
  };

  const orders = [
    {
      id: '#2032',
      name: 'Brooklyn Zoe',
      avatar: '👤',
      address: '302 Soder Street, RUTLAND, VT, 05702',
      date: '31 Jul 2020',
      price: '$64.00',
      status: 'Pending',
      statusColor: 'orange'
    },
    {
      id: '#2033',
      name: 'John McCormick',
      avatar: '👤',
      address: '5095 Wilderman Street, CALAMAR, IA, 50232',
      date: '01 Aug 2020',
      price: '$35.00',
      status: 'Dispatch',
      statusColor: 'blue'
    },
    {
      id: '#2034',
      name: 'Sandra Pugh',
      avatar: '👤',
      address: '1640 Thom Street, KALE CITY, GA, 98955',
      date: '02 Aug 2020',
      price: '$74.00',
      status: 'Completed',
      statusColor: 'gray'
    },
    {
      id: '#2035',
      name: 'Vernie Hart',
      avatar: '👤',
      address: '2838 Oak Drive, DAVIS, DE, 19904',
      date: '02 Aug 2020',
      price: '$82.00',
      status: 'Pending',
      statusColor: 'orange'
    },
    {
      id: '#2036',
      name: 'Mark Clark',
      avatar: '👤',
      address: '1951 Augusta Park, NASSAU, NY, 00052',
      date: '03 Aug 2020',
      price: '$39.00',
      status: 'Dispatch',
      statusColor: 'green'
    },
    {
      id: '#2037',
      name: 'Frederick Foster',
      avatar: '👤',
      address: '3445 Fort Boulevard, IBIZA, CA, 93050',
      date: '03 Aug 2020',
      price: '$67.00',
      status: 'Pending',
      statusColor: 'orange'
    }
  ];

  const menuItems = [
    { id: 'dashboard', name: 'Dashboard', icon: '📊' },
    { id: 'order', name: 'Order', icon: '🛒' },
    { id: 'patients', name: 'Patients', icon: '🏥' },
    { id: 'surgeons', name: 'Surgeons', icon: '👨‍⚕️' },
    { id: 'anesthesists', name: 'Anesthesists', icon: '💉' },
    { id: 'insurances', name: 'Insurance', icon: '🛡️' },
    { id: 'statistic', name: 'Statistic', icon: '📈' },
    { id: 'product', name: 'Product', icon: '📦' },
    { id: 'stock', name: 'Stock', icon: '📊' },
    { id: 'offer', name: 'Offer', icon: '🏷️' }
  ];

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2 className="brand-name">eProduct</h2>
          {(userRole === 'admin' || userRole === 'manager') && (
            <span className="role-badge">
              {userRole === 'admin' ? 'Administrator' : 'Manager'}
            </span>
          )}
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
              {userRole === 'admin' ? 'Order Management' : 'Order'}
            </h1>
            <p className="page-subtitle">
              {userRole === 'admin' && 'Admin View - '}
              {orders.length} orders found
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
          {/* Render different content based on active menu */}
          {activeMenu === 'patients' && <PatientManagement />}
          {activeMenu === 'surgeons' && <SurgeonManagement />}
          {activeMenu === 'anesthesists' && <AnesthesistManagement />}
          {activeMenu === 'insurances' && <InsuranceManagement />}
          
          {/* Original Order Management */}
          {activeMenu === 'order' && (
            <>
              <div className="tabs-container">
            <div className="tabs">
              <button
                className={`tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                All orders
              </button>
              <button
                className={`tab ${activeTab === 'dispatch' ? 'active' : ''}`}
                onClick={() => setActiveTab('dispatch')}
              >
                Dispatch
              </button>
              <button
                className={`tab ${activeTab === 'pending' ? 'active' : ''}`}
                onClick={() => setActiveTab('pending')}
              >
                Pending
              </button>
              <button
                className={`tab ${activeTab === 'completed' ? 'active' : ''}`}
                onClick={() => setActiveTab('completed')}
              >
                Completed
              </button>
            </div>
            <div className="date-filters">
              <div className="date-input">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2"/>
                  <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="2"/>
                </svg>
                <span>30 Jul 2020</span>
              </div>
              <span className="date-separator">to</span>
              <div className="date-input">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="3" y="4" width="18" height="18" rx="2" strokeWidth="2"/>
                  <path d="M16 2v4M8 2v4M3 10h18" strokeWidth="2"/>
                </svg>
                <span>04 Aug 2020</span>
              </div>
            </div>
          </div>

          <div className="table-container">
            <table className="orders-table">
              <thead>
                <tr>
                  <th>
                    ID
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 10l5 5 5-5z"/>
                    </svg>
                  </th>
                  <th>Name</th>
                  <th>Address</th>
                  <th>
                    Date
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 10l5 5 5-5z"/>
                    </svg>
                  </th>
                  <th>
                    Price
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M7 10l5 5 5-5z"/>
                    </svg>
                  </th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order, index) => (
                  <tr
                    key={order.id}
                    className={selectedRow === index ? 'selected' : ''}
                    onClick={() => setSelectedRow(index)}
                  >
                    <td className="order-id">{order.id}</td>
                    <td>
                      <div className="customer-info">
                        <div className="customer-avatar">{order.avatar}</div>
                        <span>{order.name}</span>
                      </div>
                    </td>
                    <td className="address">{order.address}</td>
                    <td>{order.date}</td>
                    <td className="price">{order.price}</td>
                    <td>
                      <span className={`status-badge status-${order.statusColor}`}>
                        <span className="status-dot"></span>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button className="action-btn">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <circle cx="12" cy="12" r="1" strokeWidth="2"/>
                            <circle cx="12" cy="5" r="1" strokeWidth="2"/>
                            <circle cx="12" cy="19" r="1" strokeWidth="2"/>
                          </svg>
                        </button>
                        <button className="action-btn">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <path d="M19 9l-7 7-7-7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pagination">
            <span className="pagination-info">Showing 01-12 of 28</span>
            <div className="pagination-controls">
              <button className="pagination-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <button className="pagination-btn active">1</button>
              <button className="pagination-btn">2</button>
              <button className="pagination-btn">3</button>
              <button className="pagination-btn">4</button>
              <button className="pagination-btn">5</button>
              <button className="pagination-btn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M9 18l6-6-6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
            </>
          )}

          {/* Placeholder for other menu items */}
          {['dashboard', 'statistic', 'product', 'stock', 'offer'].includes(activeMenu) && (
            <div className="placeholder-content">
              <h3>Coming Soon</h3>
              <p>This section is under development.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
