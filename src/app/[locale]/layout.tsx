import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/app/providers/theme-provider";
import { SiteHeader } from "@/widgets/site-header";
import { routing } from "@/shared/config/i18n/routing";
import { Analytics } from "@vercel/analytics/next";
import type { Locale } from "@/shared/config/i18n/routing";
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

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const metadata: Metadata = {
  title: {
    default: "Steiden — Frontend Developer",
    template: "%s | Steiden",
  },
  description: "Frontend Developer with Backend skills. Selected projects and experience.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://steiden.ru"),
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0c14" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fc" },
  ],
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale: requestedLocale } = await params;

  if (!hasLocale(routing.locales, requestedLocale)) {
    notFound();
  }

  const locale = requestedLocale as Locale;

  // Позволяет next-intl заранее подготовить локализованные статические страницы.
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${manrope.variable} ${geistMono.variable}`}>
        <Analytics />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <SiteHeader />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
