"use client";
import { createContext, useContext, useState, ReactNode } from "react";

interface IUserResponse {
  idUsuario: number;
  nombreUsuario: string;
  rol_id: number;
  Estado_id: number;
}

interface AuthContextType {
  usuario: IUserResponse | null;
  token: string | null;
  login: (usuario: IUserResponse, token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [usuario, setUsuario] = useState<IUserResponse | null>(() => {
    const savedUser = localStorage.getItem("usuario");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (usuario: IUserResponse, token: string) => {
    setUsuario(usuario);
    setToken(token);
    localStorage.setItem("token", token);
    localStorage.setItem("usuario", JSON.stringify(usuario));
  };

  const logout = () => {
    setUsuario(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
  };

  return (
    <AuthContext.Provider value={{ usuario, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};