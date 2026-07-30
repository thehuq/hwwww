import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

const FAKE_USER = {
  email: 'user@gmail.com',
  password: 'password123',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('auth_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (email, password) => {
    if (email === FAKE_USER.email && password === FAKE_USER.password) {
      const userData = { email };
      localStorage.setItem('auth_user', JSON.stringify(userData));
      setUser(userData);
      return { success: true };
    }
    return { success: false, message: 'Email hoặc mật khẩu không đúng.' };
  };

  const logout = () => {
    localStorage.removeItem('auth_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
