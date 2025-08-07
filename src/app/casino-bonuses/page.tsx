import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BonusCard } from "@/components/BonusCard";
import { getBonusOffers } from "@/lib/strapi";

export const metadata = {
  title: "Best Casino Bonuses | Bonusankka",
  description: "Compare the latest online casino bonus offers and pick the best one for you.",
};

export default async function CasinoBonusesPage() {
  const bonuses = await getBonusOffers({ categorySlug: "casino-bonuses" });
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <h1 className="text-3xl font-extrabold">Casino Bonus Offers</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bonuses.map((bonus) => (
            <BonusCard key={bonus.id} bonus={bonus} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
