import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('airbnb_token') || null);
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('airbnb_user');
    return savedUser ? JSON.parse(savedUser) : null;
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
          const response = await axios.get('/api/auth/me');
          setUser(response.data.user);
          localStorage.setItem('airbnb_user', JSON.stringify(response.data.user));
        } catch (error) {
          console.error('Session expired or invalid token');
          logout();
        }
      }
      setLoading(false);
    };

    fetchUser();
  }, [token]);

  const login = async (email, password) => {
    const response = await axios.post('/api/auth/login', { email, password });
    const { token: newToken, user: userData } = response.data;
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('airbnb_token', newToken);
    localStorage.setItem('airbnb_user', JSON.stringify(userData));
    return response.data;
  };

  const register = async (name, email, password, isHost = false, bio = '') => {
    const response = await axios.post('/api/auth/register', { name, email, password, isHost, bio });
    const { token: newToken, user: userData } = response.data;
    setToken(newToken);
    setUser(userData);
    localStorage.setItem('airbnb_token', newToken);
    localStorage.setItem('airbnb_user', JSON.stringify(userData));
    return response.data;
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
