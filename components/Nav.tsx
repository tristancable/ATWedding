"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-6 md:px-16 bg-brand-nav/90 backdrop-blur-sm">
      {" "}
      <Link href="/" className="relative w-16 h-16 md:w-20 md:h-20 shrink-0">
        <Image
          src="/logo.png"
          alt="Aubrey & Tristan"
          fill
          sizes="(min-width: 768px) 160px, 128px"
          className="object-contain scale-[1.8] md:scale-[2]"
          priority
        />
      </Link>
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
