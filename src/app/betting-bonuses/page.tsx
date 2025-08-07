import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BonusCard } from "@/components/BonusCard";
import { getBonusOffers } from "@/lib/strapi";

export const metadata = {
  title: "Best Betting Bonuses | Bonusankka",
  description: "Find the top sportsbook welcome bonuses and free bet offers.",
};

export default async function BettingBonusesPage() {
  const bonuses = await getBonusOffers({ categorySlug: "betting-bonuses" });
  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <h1 className="text-3xl font-extrabold">Betting Bonus Offers</h1>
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
