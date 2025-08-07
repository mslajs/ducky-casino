import Link from "next/link";

export const Footer = () => (
  <footer className="border-t border-gray-200 mt-16 py-10 text-sm text-gray-600">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-3">
      <div>
        <h3 className="font-semibold mb-3">Navigation</h3>
        <ul className="space-y-2">
          <li>
            <Link href="/casino-bonuses" className="hover:underline">
              Casino Bonuses
            </Link>
          </li>
          <li>
            <Link href="/betting-bonuses" className="hover:underline">
              Betting Bonuses
            </Link>
          </li>
          <li>
            <Link href="/guides" className="hover:underline">
              Guides
            </Link>
          </li>
        </ul>
      </div>
      <div>
        <h3 className="font-semibold mb-3">Legal</h3>
        <ul className="space-y-2">
          <li>
            <Link href="#" className="hover:underline">
              Terms &amp; Conditions
            </Link>
          </li>
          <li>
            <Link href="#" className="hover:underline">
              Privacy Policy
            </Link>
          </li>
        </ul>
      </div>
      <div className="md:text-right">
        <p>18+ | Play Responsibly</p>
        <p className="mt-2">Bonusankka © {new Date().getFullYear()}</p>
      </div>
    </div>
  </footer>
);
