import Link from "next/link";
import Image from "next/image";

export default function RsvpCta() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 md:px-24">
      <div className="relative w-96 md:w-[32rem] aspect-[4/5] mx-auto md:mx-0">
        <Image
          src="/flower-2.png"
          alt=""
          fill
          sizes="(min-width: 768px) 448px, 320px"
          className="object-contain object-top"
        />
      </div>
      <div className="flex flex-col items-center md:items-start gap-8">
        <p className="text-3xl md:text-5xl italic text-center md:text-left max-w-md">
          We can&apos;t wait to celebrate with you.
        </p>
        <Link
          href="/rsvp"
          className="border border-brand-gold text-brand-gold px-24 py-10 text-4xl tracking-wide hover:bg-brand-gold/10 transition"
        >
          RSVP
        </Link>
      </div>
    </section>
  );
}
