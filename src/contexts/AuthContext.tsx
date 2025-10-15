import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, AuthState } from '../types';

interface AuthContextType extends AuthState {
  login: (phone: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Load admin credentials from env
const ADMIN_PHONE = import.meta.env.VITE_ADMIN_PHONE;
const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false
  });

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      if (!ADMIN_PHONE || !ADMIN_PASSWORD) {
        console.error('Admin credentials not configured in environment variables');
        return false;
      }

      const normalizePhone = (phoneNum: string) => {
        return phoneNum.replace(/^(\+880|880)/, '0').replace(/\D/g, '');
      };

      const normalizedInputPhone = normalizePhone(phone.trim());
      const normalizedAdminPhone = normalizePhone(ADMIN_PHONE);

      if (normalizedInputPhone === normalizedAdminPhone && password.trim() === ADMIN_PASSWORD) {
        const adminUser: User = {
          id: '1',
          name: 'Admin User',
          email: ADMIN_PHONE,
          role: 'admin' as const,
          createdAt: new Date().toISOString()
        };
        setAuthState({ user: adminUser, isAuthenticated: true });
        return true;
      }

      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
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
