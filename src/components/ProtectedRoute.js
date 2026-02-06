import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { authService } from '../services';

/**
 * ProtectedRoute component - Wraps routes that require authentication
 * @param {React.Component} children - The component to render if authenticated
 * @param {string} requiredRole - Optional role required to access the route
 */
function ProtectedRoute({ children, requiredRole }) {
  const isAuthenticated = authService.isAuthenticated();
  const userRole = authService.getUserRole();
  const location = useLocation();

  console.log('ProtectedRoute check:', { isAuthenticated, userRole, requiredRole, path: location.pathname });

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    console.log('Not authenticated, redirecting to login');
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If role is required and user doesn't have it, redirect to appropriate dashboard
  if (requiredRole && userRole?.toLowerCase() !== requiredRole.toLowerCase()) {
    console.log('Wrong role, redirecting to correct dashboard');
    // Redirect to correct dashboard based on actual role
    switch(userRole?.toLowerCase()) {
      case 'admin':
        return <Navigate to="/admin-dashboard" replace />;
      case 'manager':
        return <Navigate to="/manager-dashboard" replace />;
      case 'user':
      default:
        return <Navigate to="/user-dashboard" replace />;
    }
  }

  // User is authenticated and has correct role
  console.log('User authenticated and has correct role');
  return children;
}

export default ProtectedRoute;
