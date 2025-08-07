import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BonusCard } from "@/components/BonusCard";
import { GuideCard } from "@/components/GuideCard";
import { getBonusOffers, getGuides } from "@/lib/strapi";

export default async function Home() {
  const [bonuses, guides] = await Promise.all([
    getBonusOffers({}),
    getGuides({ limit: 3 }),
  ]);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-16">
        <section className="text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Claim the Best Casino &amp; Betting Bonuses
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We scour the web to bring you the hottest welcome offers. Compare and pick your perfect bonus.
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Top Bonuses</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bonuses.map((bonus) => (
              <BonusCard key={bonus.id} bonus={bonus} />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Guides &amp; Tips</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {guides.map((guide) => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
