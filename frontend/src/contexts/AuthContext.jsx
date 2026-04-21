import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('hn_user')); } catch { return null; }
  });
  const [role, setRole] = useState(() => localStorage.getItem('hn_role') || null);

  const login = (token, userData, userRole) => {
    localStorage.setItem('hn_token', token);
    localStorage.setItem('hn_user', JSON.stringify(userData));
    localStorage.setItem('hn_role', userRole);
    setUser(userData);
    setRole(userRole);
  };

  const logout = () => {
    localStorage.removeItem('hn_token');
    localStorage.removeItem('hn_user');
    localStorage.removeItem('hn_role');
    setUser(null);
    setRole(null);
  };

  const updateUser = (updates) => {
    const updated = { ...user, ...updates };
    localStorage.setItem('hn_user', JSON.stringify(updated));
    setUser(updated);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
