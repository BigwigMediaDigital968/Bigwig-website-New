"use client";

import { useEffect, useRef } from "react";
import { m as motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PillLead } from "../ui";

// Same content and the same video + navy overlay as the live homepage hero
const heroContent = {
  videoSrc: "/Bigwig-Website-Video.mp4",
  fallbackImage: "/home-hero.webp",
  subtitle:
    "We are a creative digital marketing agency in Delhi that turns ambitious brands into recognizable names. From building your online presence to generating meaningful growth, we bring the right strategy, creativity, and expertise to make your brand stand out.",
  ctaText: "Get a free strategy session",
};

const EASE = [0.2, 0.7, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Scroll parallax: video slowly zooms, copy drifts up and fades as the hero leaves
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (reduce) videoRef.current?.pause();
  }, [reduce]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] items-end md:h-[100svh] md:min-h-[640px] md:max-h-[980px] overflow-hidden bg-[var(--ink)] text-white"
    >
      {/* the poster is the first thing painted, so fetch it at high priority (React hoists this to <head>) */}
      <link rel="preload" as="image" href={heroContent.fallbackImage} fetchPriority="high" />
      <motion.video
        style={reduce ? undefined : { scale: videoScale, y: videoY }}
        ref={videoRef}
        autoPlay={!reduce}
        loop
        muted
        playsInline
        poster={heroContent.fallbackImage}
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover"
      >
        <source src={heroContent.videoSrc} type="video/mp4" />
      </motion.video>

      {/* navy wash, darker behind the copy */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(1,28,64,0.92)_0%,rgba(1,28,64,0.7)_45%,rgba(2,56,89,0.35)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(1,28,64,0.7),transparent_45%)]"
      />

      <div className="wrap pb-10 pt-28 md:pb-20 md:pt-0">
        <motion.div style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
          <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/80 sm:text-xs">
            <span aria-hidden className="h-px w-10 flex-none bg-[var(--cyan)] sm:w-14" />
            {/* plain h1 with only the label text: it is the LCP element, so it must be visible in the server HTML */}
            <h1 className="text-[inherit] font-[inherit] tracking-[inherit]">
              Digital Marketing Agency in Delhi
            </h1>
            
          </div>

          {/* the tagline is display text, not a heading */}
          <p className="mt-5 text-[clamp(1.25rem,4.6vw,1.75rem)] font-medium leading-tight tracking-[-0.01em] text-white/75 md:mt-6 md:text-3xl">
            Good Marketing Gets Attention.
          </p>
          {/* the impact line: largest, brightest, on its own lines */}
          <p className="mt-2 max-w-5xl [text-wrap:balance] text-[clamp(2.4rem,10.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em] text-white sm:text-6xl md:text-7xl lg:text-[5.25rem]">
            Great Marketing Gets Remembered.
          </p>

          <div className="mt-6 grid gap-6 md:mt-8 md:gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <motion.p {...rise(0.45)} className="max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base md:text-lg">
              {heroContent.subtitle}
            </motion.p>
          
          </div>

            <motion.div {...rise(0.6)} className="flex flex-wrap items-center gap-3 mt-5">
              <PillLead source="hero" tone="cyan">
                {heroContent.ctaText}
              </PillLead>
            </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
