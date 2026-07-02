"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-6 md:px-16 bg-brand-bg/90 backdrop-blur-sm">
      <span className="font-script italic text-3xl md:text-4xl">
        Aubrey &amp; Tristan
      </span>
      <div className="flex items-center gap-8">
        <Link
          href="/"
          className={`text-lg ${
            pathname === "/" ? "underline underline-offset-4" : ""
          }`}
        >
          Home
        </Link>
        <Link
          href="/rsvp"
          className="border border-brand-cream/60 px-8 py-3 text-lg tracking-wide hover:bg-brand-cream/10 transition"
        >
          RSVP
        </Link>
      </div>
    </nav>
  );
}
