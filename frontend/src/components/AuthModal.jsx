import React, { useState } from 'react';
import { X, LogIn, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
  const { login, register } = useAuth();
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [isHost, setIsHost] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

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
      setError(err.response?.data?.message || 'Authentication failed. Please check credentials.');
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
      setError('Demo login error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">{mode === 'login' ? 'Welcome back' : 'Create an Airbnb Account'}</div>
          <button className="modal-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          {error && <div className="alert-danger">{error}</div>}

          {/* Mode Switcher Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid #EBEBEB', marginBottom: 20 }}>
            <button
              style={{
                flex: 1,
                padding: '10px',
                fontWeight: mode === 'login' ? 700 : 500,
                borderBottom: mode === 'login' ? '2px solid #FF385C' : '2px solid transparent',
                color: mode === 'login' ? '#FF385C' : '#717171',
              }}
              onClick={() => { setMode('login'); setError(''); }}
            >
              Log In
            </button>
            <button
              style={{
                flex: 1,
                padding: '10px',
                fontWeight: mode === 'register' ? 700 : 500,
                borderBottom: mode === 'register' ? '2px solid #FF385C' : '2px solid transparent',
                color: mode === 'register' ? '#FF385C' : '#717171',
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
                  placeholder="John Doe"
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
              <input
                type="password"
                required
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {mode === 'register' && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <input
                  type="checkbox"
                  id="hostCheck"
                  checked={isHost}
                  onChange={(e) => setIsHost(e.target.checked)}
                />
                <label htmlFor="hostCheck" style={{ fontSize: 14, cursor: 'pointer' }}>
                  I want to list properties on Airbnb (Host Account)
                </label>
              </div>
            )}

            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
              {mode === 'login' ? <LogIn size={18} /> : <UserPlus size={18} />}
              {loading ? 'Processing...' : mode === 'login' ? 'Log In with JWT' : 'Create Account'}
            </button>
          </form>

          {/* Quick Demo Access */}
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #EBEBEB' }}>
            <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: '#717171', marginBottom: 10 }}>
              Quick One-Click Demo Logins:
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <button className="btn-outline" onClick={() => handleDemoLogin('guest@airbnb.com')}>
                Demo Guest
              </button>
              <button className="btn-outline" onClick={() => handleDemoLogin('host@airbnb.com')}>
                Demo Host
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
