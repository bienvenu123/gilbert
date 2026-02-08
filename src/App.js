import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />
          
          {/* Role-based dashboards (Protected) */}
          <Route 
            path="/admin-dashboard" 
            element={
              <ProtectedRoute requiredRole="admin">
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/staff-dashboard" 
            element={
              <ProtectedRoute requiredRole="staff">
                <Dashboard />
              </ProtectedRoute>
            } 
          />
          
          {/* Default dashboard redirect */}
          <Route path="/dashboard" element={<Navigate to="/staff-dashboard" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
