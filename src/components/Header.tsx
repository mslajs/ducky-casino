import Link from "next/link";
import { Menu } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/casino-bonuses", label: "Casino Bonuses" },
  { href: "/betting-bonuses", label: "Betting Bonuses" },
  { href: "/guides", label: "Guides" },
];

export const Header = () => {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <Link href="/" className="font-bold text-xl">
          Bonusankka
        </Link>
        <nav className="hidden md:flex gap-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-700 hover:text-gray-900 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {/* Mobile menu placeholder */}
        <button className="md:hidden p-2 text-gray-700" aria-label="Open menu">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};
