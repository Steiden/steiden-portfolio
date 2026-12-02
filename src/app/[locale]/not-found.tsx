import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/config/i18n/navigation";
import { SiteFooter } from "@/widgets/site-footer";

export default async function NotFound() {
  const [t, footer] = await Promise.all([
    getTranslations("notFound"),
    getTranslations("footer"),
  ]);

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        aria-labelledby="not-found-title"
        className="relative isolate flex min-h-[calc(100svh-76px)] items-center justify-center overflow-hidden px-5 py-20 sm:px-8"
      >
        <title>{t("title")} | Steiden</title>
        <meta name="description" content={t("description")} />
        <meta name="robots" content="noindex, nofollow" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(113,103,248,0.16),transparent_48%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[min(90vw,680px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/10"
        />
        <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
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
            id="not-found-title"
            className="mt-8 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
          >
            {t("title")}
          </h1>
          <p className="mt-4 max-w-[520px] text-base leading-7 text-muted">
            {t("description")}
          </p>
          <Link
            href="/"
            className="button-sheen mt-9 inline-flex min-h-12 items-center gap-3 rounded-full bg-accent-button px-6 text-sm font-semibold text-on-accent shadow-[0_8px_28px_rgba(89,79,219,0.16)] transition-[background-color,box-shadow] duration-300 hover:bg-accent-button-hover hover:shadow-[0_12px_34px_rgba(89,79,219,0.24)] focus-visible:outline-offset-4"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {t("backHome")}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </main>
      <SiteFooter
        copyright={footer("copyright")}
        credit={footer("credit")}
        socialLabel={footer("socialLabel")}
      />
    </>
  );
}
