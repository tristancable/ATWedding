import Nav from "@/components/Nav";
import Image from "next/image";
import MarriedIntro from "@/components/MarriedIntro";
import PhotoBanner from "@/components/PhotoBanner";
import RsvpCta from "@/components/RsvpCta";
import FadeIn from "@/components/FadeIn";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />

      <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-8 md:px-24">
        <FadeIn>
          <div className="font-script italic text-5xl md:text-7xl leading-tight text-center">
            Aubrey Powell
            <br />
            &amp;
            <br />
            Tristan Cable
          </div>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="relative w-full aspect-[3/4] max-w-md mx-auto">
            <div className="absolute inset-0 rounded-t-full overflow-hidden">
              <Image
                src="/bridgedip.png"
                alt="Aubrey and Tristan in Venice"
                fill
                sizes="(min-width: 768px) 448px, 90vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </FadeIn>
      </section>

      <FadeIn>
        <MarriedIntro />
      </FadeIn>

      <PhotoBanner />

      <FadeIn>
        <RsvpCta />
      </FadeIn>
    </main>
  );
}
