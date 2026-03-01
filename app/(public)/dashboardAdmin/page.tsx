"use client";
import { useEffect } from "react";
import { useAuth } from "@/app/context/AuthContext";
import { useRouter } from "next/navigation";
export default function DashboardAdmin(){
 const { token } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!token) {
      router.replace("/loginAdmin"); // redirige si no hay token
    }
  }, [token, router]);

  if (!token) return null; // opcional: mostrar loader

  return (
    <div>
      <h1>Dashboard Admin</h1>
    </div>
  );
}