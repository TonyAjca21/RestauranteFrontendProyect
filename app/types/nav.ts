import React from "react";
import { LogIn, UserPlus, ShoppingCart } from "lucide-react";
export type NavItem = {
  icon: React.FC<React.SVGProps<SVGSVGElement>>; // ⚡️ el icono es un componente React
  label: string;                                // texto que aparecerá en el nav
  href: string;                                 // ruta del link
};

export const ItemsSection: NavItem[] = [
  { icon: LogIn, label: "Iniciar Sesión", href: "/loginPublic" },
  { icon: UserPlus, label: "Registrarse", href: "/register" },
  { icon: ShoppingCart, label: "Lista Pedidos", href: "/cart" },
];