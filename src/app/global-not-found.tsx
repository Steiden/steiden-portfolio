import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { ArrowUpRight } from "lucide-react";
import "@/app/globals.css";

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
        </a>
        <main
          id="main-content"
          tabIndex={-1}
          aria-labelledby="global-not-found-title"
          className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-background px-5 py-20 text-center sm:px-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(113,103,248,0.2),transparent_48%)]"
          />
          <section className="mx-auto flex max-w-[720px] flex-col items-center">
            <p className="font-mono text-xs tracking-[0.28em] text-accent">
              STEIDEN / 404
            </p>
            <p
              aria-hidden="true"
              className="mt-5 select-none bg-gradient-to-b from-foreground via-foreground/75 to-accent/50 bg-clip-text text-[clamp(8rem,28vw,17rem)] leading-[0.78] font-semibold tracking-[-0.1em] text-transparent"
            >
              404
            </p>
            <h1
              id="global-not-found-title"
              className="mt-8 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            >
              Страница не найдена
            </h1>
            <p className="mt-4 max-w-[520px] text-base leading-7 text-muted">
              Возможно, адрес был изменён или страница больше не существует.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="/ru"
                className="button-sheen inline-flex min-h-12 items-center gap-2 rounded-full bg-accent-button px-6 text-sm font-semibold text-on-accent transition-[background-color,box-shadow] duration-300 hover:bg-accent-button-hover hover:shadow-[0_12px_34px_rgba(89,79,219,0.24)] focus-visible:outline-offset-4"
              >
                На главную <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a
                href="/en"
                className="inline-flex min-h-12 items-center rounded-full border border-border bg-surface px-6 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:outline-offset-4"
              >
                English
              </a>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
