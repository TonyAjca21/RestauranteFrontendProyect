"use client";
import Loading from "@/app/components/loading";
import { User,Lock } from "lucide-react";
import { useState } from "react";
import Image from "next/image";
import MenuNavBar from "@/app/components/menuNavBar";
import { useRouter } from "next/navigation";
import { useLoginAdmin } from "@/app/hooks/usuarioAdmin";


export default function LoginAdmin() {
      const router = useRouter();
  const [nombreUsuario, setnombreUsuario] = useState("");
  const [password, setPassword] = useState("");
  const { handleLogin, loading, error } =  useLoginAdmin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const user = await handleLogin(nombreUsuario, password);
    console.log("user login:", user);
    if (user) {
      if (user.rol_id === 1) router.push("/admin");
      else router.push("/dashboardAdmin");
    }
  };
   if (loading) return <Loading  />;
    if (error) return <p>Error: {error}</p>;
    return (

       <section >
     
            <MenuNavBar />
           
     
                 {/* Contenedor principal */}
                 <div className="flex flex-col md:flex-row w-full justify-center mt-8 mb-8">
     
                     {/* LEFT SIDE - Imagen Restaurante */}
                     <div className="hidden md:flex md:w-100  relative ">
     
                         {/* Overlay */}
                         <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-white p-8">
                             <Image
                                 src="/images/imagenLogo.png"
                                 alt="Logo"
                                 width={150}
                                 height={50}
                                 className="mb-8"
     
                             />
                             <h1 className="text-4xl font-bold mb-4 text-center">
                                 Bienvenido a Nuestro Restaurante
                             </h1>
                             <p className="text-gray-200 text-center max-w-md">
                                 Disfruta la mejor experiencia gastronómica con sabores únicos y ambiente elegante.
                             </p>
                         </div>
                     </div>
     
                     {/* RIGHT SIDE - Login */}
                     <div className="flex w-full md:w-120 items-center justify-center bg-linear-to-br from-indigo-900 via-gray-900 to-black px-6 py-10">
     
                         <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 rounded-3xl shadow-2xl w-full max-w-md">
     
                             <h2 className="text-3xl font-bold text-center text-white mb-8">
                                 Iniciar Sesión
                             </h2>
     
                             <form onSubmit={handleSubmit} className="space-y-6">
     
                                 {/* Email */}
                                 <div className="relative">
                                     <User className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                                     <input
                                         type="text"
                                         placeholder="usuario"
                                         required
                                         className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                                         value={nombreUsuario}
                                         onChange={(e) => setnombreUsuario(e.target.value)}
                                     />
                                 </div>
     
                                 {/* Password */}
                                 <div className="relative">
                                     <Lock className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-300" />
                                     <input
                                         type="password"
                                         placeholder="Contraseña"
                                         required
                                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                                         value={password}
                                         onChange={(e) => setPassword(e.target.value)}
                                     />
                                 </div>
     
                                 {/* Error */}
                                 {error && (
                                     <p className="text-red-400 text-sm text-center">{error}</p>
                                 )}
     
                                 {/* Button */}
                                 <button
                                     type="submit"
                                     disabled={loading}
                                     className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 transition duration-300 text-white font-semibold shadow-lg"
                                 >
                                     {loading ? "Entrando..." : "Login"}
                                 </button>
     
                                 {/* Extra link */}
                                 <p className="text-sm text-center text-gray-300 mt-4">
                                     ¿Olvidaste tu contraseña?
                                     <a href="#" className="text-indigo-400 hover:underline ml-1">
                                         Recuperar
                                     </a>
                                 </p>
                                 <p className="text-center text-sm text-gray-50">¿Eres Empleado?
                                     <a href="/loginPublic" className="text-indigo-400 hover:underline ml-1">
                                         login cliente
                                     </a>
                                 </p>
     
                             </form>
                         </div>
     
                     </div>
     
                 </div>
             </section>
    )
}