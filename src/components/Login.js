import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services';
import './Login.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // Call the login API (username, password only)
      const response = await authService.login(username, password);
      
      // Navigate based on user role from backend
      const userRole = response.user?.role;
      
      if (!userRole) {
        setError('Invalid user data received from server.');
        return;
      }
      
      // Redirect to appropriate dashboard based on role
      switch(userRole.toLowerCase()) {
        case 'admin':
          navigate('/admin-dashboard');
          break;
        case 'manager':
          navigate('/manager-dashboard');
          break;
        case 'user':
        default:
          navigate('/user-dashboard');
          break;
      }
    } catch (err) {
      // Handle login error
      setError(err.message || 'Invalid credentials. Please try again.');
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left side with geometric pattern */}
      <div className="login-left">
        <div className="geometric-pattern">
          <svg className="pattern-svg" viewBox="0 0 400 600" preserveAspectRatio="none">
            {/* Main diagonal stripe */}
            <path d="M0 0 L400 300 L400 400 L0 100 Z" fill="#2c5aa0" opacity="0.9"/>
            
            {/* Secondary diagonal stripe */}
            <path d="M0 150 L400 450 L400 550 L0 250 Z" fill="#4a90e2" opacity="0.7"/>
            
            {/* Checkmark shape */}
            <path d="M200 250 L250 300 L350 150" stroke="#4a90e2" strokeWidth="20" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M150 300 L250 300" stroke="#2c5aa0" strokeWidth="20" fill="none" strokeLinecap="round"/>
          </svg>
          
          {/* Tech icons overlay */}
          <div className="tech-icons">
            <div className="icon-circle" style={{top: '15%', left: '20%'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="10" strokeWidth="2"/>
                <path d="M12 6v6l4 2" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="icon-circle" style={{top: '45%', left: '15%'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <rect x="3" y="3" width="18" height="18" rx="2" strokeWidth="2"/>
                <path d="M9 3v18M15 3v18M3 9h18M3 15h18" strokeWidth="2"/>
              </svg>
            </div>
            <div className="icon-circle" style={{top: '70%', left: '25%'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="12" cy="12" r="3" strokeWidth="2"/>
                <path d="M12 1v6M12 17v6M4.22 4.22l4.24 4.24M15.54 15.54l4.24 4.24M1 12h6M17 12h6M4.22 19.78l4.24-4.24M15.54 8.46l4.24-4.24" strokeWidth="2"/>
              </svg>
            </div>
            <div className="icon-network" style={{top: '30%', left: '10%'}}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <circle cx="5" cy="5" r="2" strokeWidth="2"/>
                <circle cx="19" cy="5" r="2" strokeWidth="2"/>
                <circle cx="5" cy="19" r="2" strokeWidth="2"/>
                <circle cx="19" cy="19" r="2" strokeWidth="2"/>
                <path d="M7 5h10M7 19h10M5 7v10M19 7v10" strokeWidth="2"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Right side with login form */}
      <div className="login-right">
        <div className="login-form-container">
          {/* Logo */}
          <div className="logo">
            <span className="logo-text">social</span>
            <span className="logo-text-bold">connect</span>
            <svg className="logo-check" viewBox="0 0 24 24" fill="none">
              <path d="M5 13l4 4L19 7" stroke="#4a90e2" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="login-form">
            {error && (
              <div className="error-message">
                {error}
              </div>
            )}
            
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter Your Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="login-input"
                disabled={loading}
              />
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <circle cx="12" cy="7" r="4" strokeWidth="2"/>
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" strokeWidth="2"/>
                </svg>
              </span>
            </div>

            <div className="input-group">
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="login-input"
                disabled={loading}
              />
              <span className="input-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <rect x="5" y="11" width="14" height="10" rx="2" strokeWidth="2"/>
                  <path d="M12 17v0M8 11V7a4 4 0 0 1 8 0v4" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </span>
            </div>

            <button type="submit" className="signin-button" disabled={loading}>
              {loading ? 'SIGNING IN...' : 'SIGN IN'}
            </button>

            <a href="#forgot" className="forgot-password">
              Forgot Password?
            </a>

            <div className="divider">
              <span>OR</span>
            </div>

            <div className="social-login">
              <p className="social-text">Sign up with</p>
              <div className="social-icons">
                <a href="#facebook" className="social-icon facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#twitter" className="social-icon twitter">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
                <a href="#linkedin" className="social-icon linkedin">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;
