import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('itsm_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const response = await authApi.login({ username, password });
      const userData = response.data.user;
      setUser(userData);
      localStorage.setItem('itsm_user', JSON.stringify(userData));
      localStorage.setItem('itsm_token', response.data.token);
      return userData;
    } catch (error) {
      throw new Error(error.response?.data?.error || 'Login gagal');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('itsm_user');
    localStorage.removeItem('itsm_token');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam AuthProvider');
  }
  return context;
}

export default AuthContext;
