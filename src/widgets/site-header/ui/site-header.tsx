"use client";

import { useEffect, useState } from "react";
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
  { href: "#experience", key: "experience" },
  { href: "#contact", key: "contact" },
] as const;

export function SiteHeader() {
  const t = useTranslations("navigation");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const activeTheme = isMounted ? resolvedTheme : "dark";

  const changeLocale = (nextLocale: Locale) => {
    setIsLanguageOpen(false);
    setIsMobileOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const toggleTheme = () => {
    setTheme(activeTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="font-mono text-xl font-semibold tracking-tight text-foreground transition-colors hover:text-accent"
          aria-label="Steiden — home"
        >
          Steiden<span className="text-accent">.</span>
        </a>

        <nav aria-label={t("ariaLabel")} className="hidden items-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-foreground"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 sm:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLanguageOpen((isOpen) => !isOpen)}
              aria-label={t("changeLanguage")}
              aria-expanded={isLanguageOpen}
              className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
            >
              <Globe2 size={16} aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
            </button>

            {isLanguageOpen && (
              <div className="absolute right-0 top-full mt-2 min-w-24 rounded-xl border border-border bg-surface p-1 shadow-xl">
                {locales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => changeLocale(item.code)}
                    className={`block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-background-secondary ${locale === item.code ? "text-accent" : "text-muted"}`}
                    aria-current={locale === item.code ? "true" : undefined}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t("toggleTheme")}
            className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface hover:text-foreground"
          >
            {activeTheme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="ml-2 inline-flex h-10 items-center gap-2 rounded-full bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            {t("contactButton")}
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen((isOpen) => !isOpen)}
          aria-label={isMobileOpen ? t("closeMenu") : t("openMenu")}
          aria-expanded={isMobileOpen}
          className="inline-flex size-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-surface sm:hidden"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="border-t border-border bg-background px-5 py-5 sm:hidden">
          <nav aria-label={t("ariaLabel")} className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-muted transition-colors hover:bg-surface hover:text-foreground"
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="mx-auto mt-4 flex max-w-[1200px] items-center justify-between border-t border-border pt-4">
            <div className="flex items-center gap-2">
              {locales.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => changeLocale(item.code)}
                  className={`rounded-lg px-3 py-2 text-sm ${locale === item.code ? "bg-accent-soft text-accent" : "text-muted"}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t("toggleTheme")}
              className="inline-flex size-10 items-center justify-center rounded-full text-muted hover:bg-surface hover:text-foreground"
            >
              {activeTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
