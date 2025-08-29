import { createContext, useContext, useEffect, useState } from 'react';
import API from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      API.setAuthToken(token);
      // Optionally fetch user profile
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        setUser({ id: payload.userId, isAdmin: payload.isAdmin });
      } catch (e) {
        console.warn('Invalid token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setError(null);
    try {
      const res = await API.post('/auth/login', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      API.setAuthToken(token);
      setUser({ id: user.id, email: user.email, isAdmin: user.isAdmin });
      return { ok: true };
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
      return { ok: false, error: err };
    }
  };

  const register = async (email, password) => {
    setError(null);
    try {
      const res = await API.post('/auth/register', { email, password });
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      API.setAuthToken(token);
      setUser({ id: user.id, email: user.email, isAdmin: user.isAdmin });
      return { ok: true };
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
      return { ok: false, error: err };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    API.setAuthToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
