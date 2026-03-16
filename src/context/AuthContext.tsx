import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

interface AuthContextType {
  isLoggedIn: boolean;
  user: any | null;
  login: (userData?: any) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [user, setUser] = useState<any | null>(null);

  // Check login status on mount
  useEffect(() => {
    const savedStatus = localStorage.getItem('semopin_isLoggedIn');
    if (savedStatus === 'true') {
      setIsLoggedIn(true);
      const savedUser = localStorage.getItem('semopin_user');
      if (savedUser) setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = (userData?: any) => {
    setIsLoggedIn(true);
    setUser(userData || { name: '테스트 사용자', email: 'test@example.com' });
    localStorage.setItem('semopin_isLoggedIn', 'true');
    localStorage.setItem('semopin_user', JSON.stringify(userData || { name: '테스트 사용자', email: 'test@example.com' }));
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUser(null);
    localStorage.removeItem('semopin_isLoggedIn');
    localStorage.removeItem('semopin_user');
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
