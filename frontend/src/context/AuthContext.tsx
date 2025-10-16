import { createContext, useState, useContext, type ReactNode, useEffect } from 'react';
import type { User } from '../types';
import { UserService } from '../services/HabitService';

type AuthContextType = {
 
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  

  async function login() {
    
  }

  function logout() {
    
  }

  // opcional: carregar user do localStorage
  useEffect(() => {}, []);

  return (
    
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
