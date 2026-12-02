import type { Metadata, Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { ThemeProvider } from "@/app/providers/theme-provider";
import { SiteHeader } from "@/widgets/site-header";
import { ScrollAmbientLight } from "@/shared/ui/scroll-ambient-light";
import { routing } from "@/shared/config/i18n/routing";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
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

type MetadataProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: MetadataProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "metadata" });
  const title = t("title");
  const description = t("description");

  return {
    applicationName: "Steiden",
    authors: [{ name: "Daniil Baldin", url: "https://steiden.ru" }],
    creator: "Steiden",
    publisher: "Steiden",
    category: "technology",
    keywords: [
      "Steiden",
      "Frontend Developer",
      "React",
      "Next.js",
      "TypeScript",
      "Web Development",
      "Portfolio",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    referrer: "strict-origin-when-cross-origin",
    title: {
      default: title,
      template: "%s | Steiden",
    },
    description,
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://steiden.ru"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ru: "/ru",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      siteName: "Steiden",
      title,
      description,
      locale: locale === "ru" ? "ru_RU" : "en_US",
      url: `/${locale}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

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
  const [messages, navigation] = await Promise.all([getMessages(), getTranslations("navigation")]);

  return (
    <html lang={locale} suppressHydrationWarning>
      <body className={`${manrope.variable} ${geistMono.variable}`}>
        <Analytics />
        <SpeedInsights />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider>
            <ScrollAmbientLight />
            <a className="skip-link" href="#main-content">
              {navigation("skipToContent")}
            </a>
            <SiteHeader />
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
