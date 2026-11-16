import createMiddleware from "next-intl/middleware";
import { routing } from "@/shared/config/i18n/routing";

// Next.js 16 uses proxy.ts instead of middleware.ts.
export default createMiddleware(routing);

export const config = {
  // Не перехватываем служебные маршруты и статические файлы.
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
