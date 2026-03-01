import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Rutas que requieren estar logueado
const protectedRoutes = ["/dashboardAdmin", "/admin"];

export function middleware(req: NextRequest) {
  const token = req.cookies.get("token"); // suponiendo que guardas token en cookie HTTPOnly

  // Si ruta protegida y no hay token, redirige a login
  if (protectedRoutes.some((route) => req.nextUrl.pathname.startsWith(route))) {
    if (!token) {
      return NextResponse.redirect(new URL("/loginAdmin", req.url));
    }
  }

  return NextResponse.next();
}

// Qué rutas aplica el middleware
export const config = {
  matcher: ["/dashboardAdmin/:path*", "/admin/:path*"],
};