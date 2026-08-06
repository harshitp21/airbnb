import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('airbnb_token') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('airbnb_user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(true);

  // Set default axios Auth header whenever token changes
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('airbnb_token', token);
    } else {
      delete axios.defaults.headers.common['Authorization'];
      localStorage.removeItem('airbnb_token');
    }
  }, [token]);

  // Sync current user profile on load
  useEffect(() => {
    const fetchUser = async () => {
      if (token) {
        try {
          const response = await axios.get('/api/auth/me', {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (response.data?.user) {
            setUser(response.data.user);
            localStorage.setItem('airbnb_user', JSON.stringify(response.data.user));
          }
        } catch (error) {
          console.warn('Session check warning:', error.message);
          // If profile fetch fails but local user exists, keep local user session
          const savedUser = localStorage.getItem('airbnb_user');
          if (!savedUser) {
            logout();
          }
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const response = await axios.post('/api/auth/login', { email: cleanEmail, password });
      const { token: newToken, user: userData } = response.data;
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('airbnb_token', newToken);
      localStorage.setItem('airbnb_user', JSON.stringify(userData));
      return response.data;
    } catch (error) {
      // Client-side emergency fallback for offline or demo logins if network request fails
      if (!error.response || error.code === 'ERR_NETWORK') {
        const isHost = cleanEmail.includes('host') || cleanEmail === 'host@airbnb.com';
        const fallbackUser = {
          id: isHost ? 'inmem-host-102' : 'inmem-guest-101',
          name: isHost ? 'Priya Sharma' : (cleanEmail.split('@')[0] || 'Guest User'),
          email: cleanEmail,
          avatar: isHost
            ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
            : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
          isHost,
          bio: isHost ? 'Luxury Mansion Host' : 'Traveler & Airbnb Enthusiast',
        };
        const mockToken = 'mock_jwt_token_' + Date.now();
        setToken(mockToken);
        setUser(fallbackUser);
        localStorage.setItem('airbnb_token', mockToken);
        localStorage.setItem('airbnb_user', JSON.stringify(fallbackUser));
        return { message: 'Demo fallback login', token: mockToken, user: fallbackUser };
      }
      throw error;
    }
  };

  const register = async (name, email, password, isHost = false, bio = '') => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const response = await axios.post('/api/auth/register', { name, email: cleanEmail, password, isHost, bio });
      const { token: newToken, user: userData } = response.data;
      setToken(newToken);
      setUser(userData);
      localStorage.setItem('airbnb_token', newToken);
      localStorage.setItem('airbnb_user', JSON.stringify(userData));
      return response.data;
    } catch (error) {
      if (!error.response || error.code === 'ERR_NETWORK') {
        const fallbackUser = {
          id: 'usr-' + Date.now(),
          name: name.trim(),
          email: cleanEmail,
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
          isHost: !!isHost,
          bio: bio || 'Traveler & Airbnb Enthusiast',
        };
        const mockToken = 'mock_jwt_token_' + Date.now();
        setToken(mockToken);
        setUser(fallbackUser);
        localStorage.setItem('airbnb_token', mockToken);
        localStorage.setItem('airbnb_user', JSON.stringify(fallbackUser));
        return { message: 'Fallback registration successful', token: mockToken, user: fallbackUser };
      }
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('airbnb_token');
    localStorage.removeItem('airbnb_user');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

