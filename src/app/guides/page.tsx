import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { GuideCard } from "@/components/GuideCard";
import { getGuides } from "@/lib/strapi";

export const metadata = {
  title: "Casino & Betting Guides | Bonusankka",
  description: "Read our expert guides to get the most out of your online gaming experience.",
};

export default async function GuidesPage() {
  const guides = await getGuides();
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <h1 className="text-3xl font-extrabold">Guides &amp; Tips</h1>
        <div className="grid gap-6 md:grid-cols-3">
          {guides.map((guide) => (
            <GuideCard key={guide.id} guide={guide} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
