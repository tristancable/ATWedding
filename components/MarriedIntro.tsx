import Image from "next/image";

export default function MarriedIntro() {
  return (
    <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 md:px-24">
      <div className="relative w-80 md:w-[28rem] aspect-[2/3] mx-auto md:mx-0">
        <Image
          src="/flower-1.png"
          alt=""
          fill
          sizes="(min-width: 768px) 448px, 320px"
          className="object-contain object-top"
        />
      </div>
      <div>
        <p className="text-3xl md:text-5xl italic leading-snug max-w-xl">
          We&apos;re getting married! Join us for our ceremony, dinner, and
          reception to celebrate.
        </p>
        <p className="mt-10 text-6xl md:text-8xl italic">10.24.2026</p>
      </div>
    </section>
  );
}
