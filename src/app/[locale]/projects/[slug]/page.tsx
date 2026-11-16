import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";

type ProjectPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const t = await getTranslations("projects");

  // Пока контент проектов не добавлен, неизвестные slug корректно возвращают 404.
  if (!slug) {
    notFound();
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-24">
      <p className="font-mono text-sm text-accent">{t("label")}</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight">{slug}</h1>
      <p className="mt-4 max-w-xl text-muted">{t("placeholder")}</p>
    </main>
  );
}
