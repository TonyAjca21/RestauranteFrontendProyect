"use client";
import { useState, useEffect } from "react";
import { CategoriaItems } from "../types/menuItem";
import { getCategoriaMenus } from "../services/menuApi";


export function useMenu() {

    const [categoriaMenu, setMenu] = useState<CategoriaItems[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        async function fetchCategoriaMenu() {
            try {
                const res = await getCategoriaMenus()

                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);

                const data: CategoriaItems[] = await res.json();
               
                    setMenu(data);
                
            } catch (err: unknown) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Error desconocido");
                }
            } finally {
                setLoading(false)
            }



        }
        fetchCategoriaMenu();
    }, [])

    return { categoriaMenu, loading, error }
}