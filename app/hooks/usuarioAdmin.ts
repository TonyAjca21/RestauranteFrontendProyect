"use client";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { loginUser } from "../services/usuarioApiServices";


export function useLoginAdmin() {

   const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (nombreUsuario: string, password: string) => {
    setLoading(true);
    setError("");

    try {
      // ⚠️ Asegúrate de enviar el body correcto
      const { usuario, token } = await loginUser({ nombreUsuario, password });
      login(usuario, token);
      return usuario;
    } catch (err: unknown) {
      if (err instanceof Error) setError(err.message);
      else setError("Error desconocido");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { handleLogin, loading, error };
};