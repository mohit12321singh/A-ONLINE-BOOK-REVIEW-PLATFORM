
import React, { createContext, useState, useEffect, useMemo, ReactNode, useCallback } from 'react';
import type { User } from '../types';
import { apiLogin, apiSignup, apiGetUserProfile } from '../services/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  signup: (userData: { name: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchUser = useCallback(async (userToken: string) => {
    if (userToken) {
      try {
        const profile = await apiGetUserProfile();
        setUser(profile);
      } catch (error) {
        console.error('Failed to fetch user profile:', error);
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
      }
    }
    setIsLoading(false);
  }, []);
  
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    if(storedToken) {
      setToken(storedToken);
      fetchUser(storedToken);
    } else {
      setIsLoading(false);
    }
  }, [fetchUser]);

  const login = async (credentials: { email: string; password: string }) => {
    const { token } = await apiLogin(credentials);
    localStorage.setItem('token', token);
    setToken(token);
    await fetchUser(token);
  };

  const signup = async (userData: { name: string; email: string; password: string }) => {
    const { token } = await apiSignup(userData);
    localStorage.setItem('token', token);
    setToken(token);
    await fetchUser(token);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    signup,
    logout,
  }), [user, token, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
