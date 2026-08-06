import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu, User as UserIcon, Sun, Moon, Crown, Home, Luggage, PlusCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Header({ onOpenSearch, onOpenAuth }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const isOwnerView = location.pathname === '/owner-services' || location.pathname === '/host-dashboard';

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="header-sticky">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo-link">
            <svg width="34" height="34" viewBox="0 0 32 32" fill="currentColor">
              <path d="M16 1c2.008 0 3.463.963 4.751 3.269l.533 1.025c1.954 3.83 6.114 12.54 7.1 14.836l.145.353c.667 1.591.91 2.472.96 3.396l.011.315c0 4.308-3.321 7.806-7.5 7.806-3.213 0-6.002-1.996-7.1-4.881l-.099-.271a.333.333 0 0 0-.602 0l-.1.271C12.997 29.999 10.208 32 6.995 32 2.816 32-.505 28.502-.505 24.194c0-.924.243-1.805.91-3.396l.145-.353c.986-2.296 5.146-11.006 7.1-14.836l.533-1.025C9.472 1.963 10.927 1 12.935 1H16zm0 2h-3.065c-1.229 0-2.222.646-3.266 2.518l-.51.982c-1.895 3.714-5.992 12.298-6.945 14.516-.583 1.39-.773 2.062-.806 2.684l-.008.294c0 3.255 2.457 5.895 5.595 5.895 2.553 0 4.81-1.636 5.626-4.084l.216-.707a2.333 2.333 0 0 1 4.468 0l.216.707c.816 2.448 3.073 4.084 5.626 4.084 3.138 0 5.595-2.64 5.595-5.895l-.008-.294c-.033-.622-.223-1.294-.806-2.684-.953-2.218-5.05-10.802-6.945-14.516l-.51-.982C18.222 3.646 17.229 3 16 3z" />
            </svg>
            <span>airbnb</span>
          </Link>

          {/* Interface Mode Switcher Pill */}
          <div className="interface-switch-pill">
            <button
              className={`interface-switch-btn ${!isOwnerView ? 'active' : ''}`}
              onClick={() => navigate('/')}
            >
              Guest Portal
            </button>
            <button
              className={`interface-switch-btn ${isOwnerView ? 'active-owner' : ''}`}
              onClick={() => navigate('/owner-services')}
            >
              <Crown size={14} style={{ display: 'inline', marginRight: 4 }} /> Mansion Owner Hub
            </button>
          </div>

          {/* Search Pill */}
          {!isOwnerView && (
            <div className="search-pill" onClick={onOpenSearch}>
              <div className="search-pill-item">Anywhere</div>
              <div className="search-pill-item">Any week</div>
              <div className="search-pill-item">Add guests</div>
              <div className="search-icon-btn">
                <Search size={16} strokeWidth={2.5} />
              </div>
            </div>
          )}

          {/* User & Theme Nav */}
          <div className="user-menu-wrapper" ref={dropdownRef}>
            {/* Theme Sun/Moon Switcher */}
            <button
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {theme === 'dark' ? <Sun size={18} color="#F59E0B" /> : <Moon size={18} color="#64748B" />}
            </button>

            <Link to="/owner-services" className="host-link" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <Crown size={16} color="var(--gold-accent)" /> Owner Hub
            </Link>

            <div className="user-pill" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <Menu size={18} />
              {user && user.avatar ? (
                <img src={user.avatar} alt={user.name} className="user-avatar-img" />
              ) : (
                <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: '#64748B', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                  <UserIcon size={18} />
                </div>
              )}
            </div>

            {dropdownOpen && (
              <div className="dropdown-menu">
                {user ? (
                  <>
                    <div style={{ padding: '12px 16px', fontWeight: 600, borderBottom: '1px solid var(--border-color)' }}>
                      Signed in as {user.name}
                    </div>
                    <button className="dropdown-item" onClick={() => { navigate('/trips'); setDropdownOpen(false); }}>
                      <Luggage size={16} /> My Trips & Bookings
                    </button>
                    <button className="dropdown-item" onClick={() => { navigate('/owner-services'); setDropdownOpen(false); }}>
                      <Crown size={16} color="var(--gold-accent)" /> Mansion Owner Services
                    </button>
                    <button className="dropdown-item" onClick={() => { navigate('/host-dashboard'); setDropdownOpen(false); }}>
                      <Home size={16} /> Host Dashboard
                    </button>
                    <button className="dropdown-item" onClick={() => { navigate('/create-listing'); setDropdownOpen(false); }}>
                      <PlusCircle size={16} /> Create Mansion Listing
                    </button>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item" onClick={() => { logout(); setDropdownOpen(false); }}>
                      <LogOut size={16} /> Log out
                    </button>
                  </>
                ) : (
                  <>
                    <button className="dropdown-item" style={{ fontWeight: 600 }} onClick={() => { onOpenAuth('login'); setDropdownOpen(false); }}>
                      Log in
                    </button>
                    <button className="dropdown-item" onClick={() => { onOpenAuth('register'); setDropdownOpen(false); }}>
                      Sign up
                    </button>
                    <div className="dropdown-divider" />
                    <button className="dropdown-item" onClick={() => { navigate('/owner-services'); setDropdownOpen(false); }}>
                      <Crown size={16} color="var(--gold-accent)" /> Mansion Owner Hub
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
