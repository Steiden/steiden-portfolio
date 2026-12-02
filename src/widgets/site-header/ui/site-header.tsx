"use client";

import { useState } from "react";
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

export function SiteHeader() {
  const t = useTranslations("navigation");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const activeTheme = resolvedTheme ?? "dark";

  const changeLocale = (nextLocale: Locale) => {
    setIsLanguageOpen(false);
    setIsMobileOpen(false);
    router.replace(pathname, { locale: nextLocale });
  };

  const toggleTheme = () => {
    setTheme(activeTheme === "dark" ? "light" : "dark");
  };

  return (
    <header className="border-border/70 bg-background/85 sticky top-0 z-50 border-b backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between px-5 sm:px-8">
        <a
          href="#home"
          className="text-foreground hover:text-accent font-mono text-xl font-semibold tracking-tight transition-colors"
          aria-label="Steiden — home"
        >
          Steiden<span className="text-accent">.</span>
        </a>

        <nav aria-label={t("ariaLabel")} className="hidden items-center gap-8 lg:flex">
          {navigationItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              className="text-muted hover:text-foreground text-sm transition-colors"
            >
              {t(item.key)}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsLanguageOpen((isOpen) => !isOpen)}
              aria-label={t("changeLanguage")}
              aria-expanded={isLanguageOpen}
              className="text-muted hover:bg-surface hover:text-foreground inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm transition-colors"
            >
              <Globe2 size={16} aria-hidden="true" />
              <span>{locale.toUpperCase()}</span>
            </button>

            {isLanguageOpen && (
              <div className="border-border bg-surface absolute top-full right-0 mt-2 min-w-24 rounded-xl border p-1 shadow-xl">
                {locales.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => changeLocale(item.code)}
                    className={`hover:bg-background-secondary block w-full rounded-lg px-3 py-2 text-left text-sm transition-colors ${locale === item.code ? "text-accent" : "text-muted"}`}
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
            className="text-muted hover:bg-surface hover:text-foreground inline-flex size-10 items-center justify-center rounded-full transition-colors"
          >
            {activeTheme === "dark" ? (
              <Sun size={17} aria-hidden="true" />
            ) : (
              <Moon size={17} aria-hidden="true" />
            )}
          </button>

          <a
            href="#contact"
            className="bg-accent hover:bg-accent-hover ml-2 inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-medium text-white transition-colors"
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
          className="text-foreground hover:bg-surface inline-flex size-10 items-center justify-center rounded-full transition-colors lg:hidden"
        >
          {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileOpen && (
        <div className="border-border bg-background border-t px-5 py-5 lg:hidden">
          <nav aria-label={t("ariaLabel")} className="mx-auto flex max-w-[1200px] flex-col gap-1">
            {navigationItems.map((item) => (
              <a
                key={item.key}
                href={item.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-muted hover:bg-surface hover:text-foreground rounded-xl px-3 py-3 text-sm transition-colors"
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
              className="text-muted hover:bg-surface hover:text-foreground inline-flex size-10 items-center justify-center rounded-full"
            >
              {activeTheme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
