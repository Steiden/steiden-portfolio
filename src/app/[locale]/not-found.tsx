import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/config/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm tracking-[0.3em] text-accent">404</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-md text-muted">{t("description")}</p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-border px-5 py-3 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
      >
        {t("backHome")}
      </Link>
    </main>
  );
}
