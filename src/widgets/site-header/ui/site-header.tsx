"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { ArrowUpRight, Globe2, Menu, Moon, Sun, X } from "lucide-react";
import { usePathname, useRouter } from "@/shared/config/i18n/navigation";
import type { Locale } from "@/shared/config/i18n/routing";

const locales: { code: Locale; label: string }[] = [
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
];

const navigationItems = [
  { href: "#home", key: "home" },
  { href: "#projects", key: "projects" },
  { href: "#about", key: "about" },
  { href: "#skills", key: "skills" },
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

export function SiteHeader() {
  const t = useTranslations("navigation");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const headerRef = useRef<HTMLElement>(null);
  const languageRef = useRef<HTMLDivElement>(null);
  const languageButtonRef = useRef<HTMLButtonElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeTheme = resolvedTheme ?? "dark";

  // Dismiss header menus when the user clicks outside or presses Escape.
  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (languageRef.current && !languageRef.current.contains(target)) {
        setIsLanguageOpen(false);
      }
      if (headerRef.current && !headerRef.current.contains(target)) {
        setIsMobileOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (isLanguageOpen) languageButtonRef.current?.focus();
        if (isMobileOpen) mobileToggleRef.current?.focus();
        setIsLanguageOpen(false);
        setIsMobileOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLanguageOpen, isMobileOpen]);

  const changeLocale = (nextLocale: Locale) => {
    setIsLanguageOpen(false);
    setIsMobileOpen(false);

    // Keep the current scroll position while the locale route is replaced.
    router.replace(pathname, { locale: nextLocale, scroll: false });
  };

  const toggleTheme = (event: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = activeTheme === "dark" ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const transitionDocument = document as DocumentWithViewTransition;

    if (!transitionDocument.startViewTransition || prefersReducedMotion) {
      setTheme(nextTheme);
      return;
    }

    // Reveal the new palette from the clicked theme button.
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const radius = Math.ceil(
      Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y)) * 1.5,
    );

    document.documentElement.style.setProperty("--theme-transition-x", `${x}px`);
    document.documentElement.style.setProperty("--theme-transition-y", `${y}px`);
    document.documentElement.style.setProperty("--theme-transition-radius", `${radius}px`);

    transitionDocument.startViewTransition(() => {
      flushSync(() => setTheme(nextTheme));
    });
  };

  return (
    <header ref={headerRef} className="site-header-glass sticky top-0 z-50 border-b">
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="text-foreground hover:text-accent rounded-full font-mono text-xl font-semibold tracking-tight transition-colors focus-visible:outline-offset-4"
          aria-label={`Steiden — ${t("home")}`}
        >
          Steiden<span className="text-accent">.</span>
        </a>

        <nav aria-label={t("ariaLabel")} className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="nav-link text-muted hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft focus-visible:text-accent inline-flex min-h-11 items-center rounded-full px-3 py-2 text-sm transition-all duration-200"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div ref={languageRef} className="relative">
            <button
              type="button"
              onClick={() => setIsLanguageOpen((isOpen) => !isOpen)}
              aria-label={t("changeLanguage")}
              ref={languageButtonRef}
              aria-expanded={isLanguageOpen}
              aria-controls={isLanguageOpen ? "language-options" : undefined}
              className="text-muted hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm transition-all duration-200"
            >
              <Globe2 size={16} aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
            </button>
            <AnimatePresence>
              {isLanguageOpen && (
                <motion.div
                  id="language-options"
                  role="group"
                  aria-label={t("changeLanguage")}
                  initial={{ opacity: 0, y: -7, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  style={{ transformOrigin: "top right" }}
                  className="border-border bg-surface absolute top-full right-0 mt-2 min-w-24 rounded-xl border p-1 shadow-xl"
                >
                  {locales.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => changeLocale(item.code)}
                      className={`hover:bg-background-secondary block min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${locale === item.code ? "text-accent" : "text-muted"}`}
                      aria-current={locale === item.code ? "true" : undefined}
                    >
                      {item.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("toggleTheme")}
            aria-pressed={activeTheme === "dark"}
            className="text-muted hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft inline-flex size-11 items-center justify-center rounded-full transition-all duration-200"
          >
            <span key={activeTheme} className="theme-icon-enter">
              {activeTheme === "dark" ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </span>
          </button>
          <a
            href="#contact"
            className="bg-accent-button text-on-accent hover:bg-accent-button-hover button-sheen button-sheen ml-2 inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-all duration-200 hover:shadow-[0_8px_24px_rgba(89,79,219,0.22)] focus-visible:outline-offset-4"
          >
            {t("contactButton")}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          ref={mobileToggleRef}
          onClick={() => setIsMobileOpen((isOpen) => !isOpen)}
          aria-label={isMobileOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isMobileOpen}
          aria-controls={isMobileOpen ? "mobile-navigation" : undefined}
          className="text-foreground hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft inline-flex size-11 items-center justify-center rounded-full transition-colors lg:hidden"
        >
          {isMobileOpen ? (
            <X size={20} aria-hidden="true" />
          ) : (
            <Menu size={20} aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="border-border bg-background overflow-hidden border-t px-5 py-5 lg:hidden"
          >
            <nav
              id="mobile-navigation"
              aria-label={t("ariaLabel")}
              className="mx-auto flex max-w-[1200px] flex-col gap-1"
            >
              {navigationItems.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="nav-link text-muted hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft focus-visible:text-accent rounded-xl px-3 py-3 text-sm transition-colors"
                >
                  {t(item.key)}
                </a>
              ))}
            </nav>
            <div className="border-border mx-auto mt-4 flex max-w-[1200px] items-center justify-between border-t pt-4">
              <div className="flex items-center gap-2">
                {locales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => changeLocale(item.code)}
                    className={`hover:bg-accent-soft min-h-11 rounded-lg px-3 py-2 text-sm transition-colors ${locale === item.code ? "bg-accent-soft text-accent" : "text-muted hover:text-accent"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={t("toggleTheme")}
                aria-pressed={activeTheme === "dark"}
                className="text-muted hover:bg-accent-soft hover:text-accent focus-visible:bg-accent-soft inline-flex size-11 items-center justify-center rounded-full transition-colors"
              >
                <span key={activeTheme} className="theme-icon-enter">
                  {activeTheme === "dark" ? (
                    <Sun size={17} aria-hidden="true" />
                  ) : (
                    <Moon size={17} aria-hidden="true" />
                  )}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
