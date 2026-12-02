import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import "@/app/globals.css";
import Link from "next/link";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  variable: "--font-manrope",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "404 — Страница не найдена | Steiden",
  description: "Запрошенная страница не найдена. Вернитесь на главную страницу портфолио Steiden.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0C14",
};

export default function GlobalNotFound() {
  return (
    <html lang="ru" className={`dark ${manrope.variable} ${geistMono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Перейти к содержимому
        </Link>
        <main
          id="main-content"
          tabIndex={-1}
          aria-labelledby="global-not-found-title"
          className="bg-background relative isolate flex min-h-screen items-center justify-center overflow-hidden px-5 py-20 text-center sm:px-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(113,103,248,0.2),transparent_48%)]"
          />
          <section className="mx-auto flex max-w-[720px] flex-col items-center">
            <p className="text-accent font-mono text-xs tracking-[0.28em]">STEIDEN / 404</p>
            <p
              aria-hidden="true"
              className="from-foreground via-foreground/75 to-accent/50 mt-5 bg-gradient-to-b bg-clip-text text-[clamp(8rem,28vw,17rem)] leading-[0.78] font-semibold tracking-[-0.1em] text-transparent select-none"
            >
              404
            </p>
            <h1
              id="global-not-found-title"
              className="text-foreground mt-8 text-3xl font-semibold tracking-tight sm:text-4xl"
            >
              Страница не найдена
            </h1>
            <p className="text-muted mt-4 max-w-[520px] text-base leading-7">
              Возможно, адрес был изменён или страница больше не существует.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Link
                href="/ru"
                className="button-sheen bg-accent-button text-on-accent hover:bg-accent-button-hover inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-[background-color,box-shadow] duration-300 hover:shadow-[0_12px_34px_rgba(89,79,219,0.24)] focus-visible:outline-offset-4"
              >
                На главную <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link
                href="/en"
                className="border-border bg-surface text-foreground hover:border-accent hover:text-accent inline-flex min-h-12 items-center rounded-full border px-6 text-sm font-semibold transition-colors focus-visible:outline-offset-4"
              >
                English
            </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
