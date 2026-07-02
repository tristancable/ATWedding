"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

export default function PhotoBanner() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1]);

  return (
    <section ref={ref} className="relative w-full h-[70vh] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ scale }}>
        <Image src="/dahlia-banner.jpg" alt="" fill className="object-cover" />
      </motion.div>
    </section>
  );
}
