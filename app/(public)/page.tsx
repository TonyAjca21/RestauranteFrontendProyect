"use client";
import MenuNavBar from "../components/menuNavBar";
import HeaderMenuNavBar from "../components/headerMenuNavBar";
import { useMenu } from "../hooks/useCategoriaMenu";
import Loading from "../components/loading";
export default function PublicLanding() {
  const { categoriaMenu, loading, error } = useMenu();

  if (loading) return <Loading  />;
  if (error) return <p>Error: {error}</p>;
  return (
    <div>

      <MenuNavBar />
      <HeaderMenuNavBar />
      <div className="flex flex-wrap justify-center gap-6 bg-gray-900 ">
        {categoriaMenu.map((categoria) => (
          <div key={categoria.idcategoriaMenu} className="flex flex-col items-center justify-center p-4  rounded-2xl shadow-lg hover:scale-105 transform transition duration-300">
            <a href={`/categoria/${categoria.idcategoriaMenu}`} className="text-white text-lg font-bold text-center hover:text-yellow-300 transition-colors duration-300">
              {categoria.nombreCategoria}
            </a>
         
          </div>
        ))}
      </div>

    </div>
  );

}