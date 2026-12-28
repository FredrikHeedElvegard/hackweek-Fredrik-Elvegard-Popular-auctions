import { Link } from "@tanstack/react-router";

export const Logo = () => (
  <Link to="/" className="flex items-center gap-1">
    <span className="-rotate-1 rounded-sm border-2 border-wood-grain bg-[#c9a175] px-2 py-0.5 font-serif text-base font-bold uppercase tracking-wide text-ink shadow-md">
      Popular
    </span>
    <span className="translate-y-1 rotate-1 rounded-sm border-2 border-wood-grain bg-[#b8875a] px-2 py-0.5 font-serif text-base font-bold uppercase tracking-wide text-ink shadow-md">
      Auctions
    </span>
  </Link>
);
