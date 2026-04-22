import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import { usuariosMock } from '../data/mock';

export interface User {
  id: number;
  nome: string;
  perfil: 'Admin' | 'Enfermeiro' | 'Gestor' | 'Digitador';
  cpf: string;
  unidade?: string;
}

interface AuthContextType {
  user: User | null;
  login: (cpf: string, senha?: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (cpf: string, senha?: string) => {
    // In real app, we validate both cpf and senha
    // Here we validate if cpf exists, and verify senha if provided
    const foundUser = usuariosMock.find(u => u.cpf === cpf && (!senha || u.senha === senha));
    if (foundUser) {
      setUser(foundUser as User);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
