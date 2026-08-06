import React, { useState, useEffect } from 'react';
import { X, LogIn, UserPlus, Eye, EyeOff, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Synchronize internal mode tab whenever modal opens or initialMode changes
  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError('');
    }
  }, [initialMode, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(name, email, password, isHost);
      }
      onClose();
    } catch (err) {
      console.error('Auth submit error:', err);
      const errMsg =
        err.response?.data?.message ||
        err.message ||
        'Authentication service response error. Please try again.';
      setError(errMsg);
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (demoEmail) => {
    setError('');
    setLoading(true);
    try {
      await login(demoEmail, 'password123');
      onClose();
    } catch (err) {
      console.error('Demo login error:', err);
      setError('Demo login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            {mode === 'login' ? 'Welcome Back to Airbnb' : 'Create an Airbnb Account'}
          </div>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="alert-danger" style={{ marginBottom: 16 }}>{error}</div>}

          {/* Mode Switcher Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color, #EBEBEB)', marginBottom: 20 }}>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '12px',
                fontWeight: mode === 'login' ? 700 : 500,
                borderBottom: mode === 'login' ? '2px solid #FF385C' : '2px solid transparent',
                color: mode === 'login' ? '#FF385C' : '#717171',
                background: 'none',
                cursor: 'pointer',
                fontSize: '15px',
              }}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Log In
            </button>
            <button
              type="button"
              style={{
                flex: 1,
                padding: '12px',
                fontWeight: mode === 'register' ? 700 : 500,
                borderBottom: mode === 'register' ? '2px solid #FF385C' : '2px solid transparent',
                color: mode === 'register' ? '#FF385C' : '#717171',
                background: 'none',
                cursor: 'pointer',
                fontSize: '15px',
              }}
              onClick={() => { setMode('register'); setError(''); }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {mode === 'register' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  required
                  className="form-input"
                  placeholder="e.g. Harshit Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                required
                className="form-input"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="form-input"
                  placeholder="••••••••"
                  style={{ paddingRight: 40 }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#717171',
                  }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {mode === 'register' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20, marginTop: 12 }}>
                <input
                  type="checkbox"
                  id="hostCheck"
                  checked={isHost}
                  onChange={(e) => setIsHost(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: '#FF385C', cursor: 'pointer' }}
                />
                <label htmlFor="hostCheck" style={{ fontSize: 14, cursor: 'pointer', userSelect: 'none' }}>
                  I want to list luxury properties on Airbnb (Host Account)
                </label>
              </div>
            )}

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
              disabled={loading}
            >
              {loading ? (
                <span>Processing...</span>
              ) : mode === 'login' ? (
                <>
                  <LogIn size={18} /> Log In to Account
                </>
              ) : (
                <>
                  <UserPlus size={18} /> Create Account
                </>
              )}
            </button>
          </form>

          {/* Quick One-Click Demo Access */}
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid var(--border-color, #EBEBEB)' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: '#717171', marginBottom: 10, letterSpacing: '0.5px' }}>
              Quick One-Click Demo Logins:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button
                type="button"
                className="btn-outline"
                onClick={() => handleDemoLogin('guest@airbnb.com')}
                disabled={loading}
                style={{ fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              >
                <CheckCircle size={14} color="#10B981" /> Demo Guest
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => handleDemoLogin('host@airbnb.com')}
                disabled={loading}
                style={{ fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
              >
                <CheckCircle size={14} color="#F59E0B" /> Demo Host
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

