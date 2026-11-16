import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

// Локализованные аналоги Link, redirect, useRouter и usePathname.
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
