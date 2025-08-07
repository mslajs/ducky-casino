import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Image from "next/image";
import { getGuideBySlug } from "@/lib/strapi";

interface GuidePageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: GuidePageProps) {
  const guide = await getGuideBySlug(params.slug);
  if (!guide) return {};
  return {
    title: `${guide.title} | Bonusankka Guides`,
    description: guide.excerpt,
    openGraph: {
      images: [guide.coverImage?.data?.attributes.url ?? ""],
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const guide = await getGuideBySlug(params.slug);
  if (!guide) notFound();

  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10 space-y-6">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-center">
          {guide.title}
        </h1>
        {guide.coverImage?.data?.attributes.url && (
          <div className="relative w-full h-64 sm:h-96">
            <Image
              src={guide.coverImage.data.attributes.url}
              alt={guide.title}
              fill
              className="object-cover rounded-lg"
            />
          </div>
        )}
        <article
          className="prose prose-blue max-w-none"
          dangerouslySetInnerHTML={{ __html: guide.content }}
        />
      </main>
      <Footer />
    </>
  );
}
