"use client";

import Image from "next/image";
import { m as motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE, PillLead, PillLink } from "../ui";

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: EASE } }),
};

// A collage: the team, plus the work we make for brands. White rings cut each tile out of the ones behind it.
const collage = [
  {
    src: "/home/about-image-1.png",
    alt: "The Bigwig Media Digital team working together in the office on digital marketing strategy",
    cls: "left-0 top-0 w-[60%] z-0",
    ratio: "aspect-[4/5]",
    pos: "object-[50%_40%]",
    sizes: "(min-width: 1024px) 22vw, 55vw",
    rotate: -2,
  },
  {
    src: "/portfolio/rehnoor-jewels-showcase.png",
    alt: "Rehnoor Jewels website designed by BigWig Media Digital",
    cls: "right-0 top-2 w-[46%] z-10",
    ratio: "aspect-[4/3]",
    pos: "object-top",
    sizes: "(min-width: 1024px) 18vw, 45vw",
    rotate: 3,
  },
  {
    src: "/portfolio/fortuneasia.webp",
    alt: "Fortune Asia Realty website designed by BigWig Media Digital",
    cls: "bottom-12 right-1 w-[58%] z-10",
    ratio: "aspect-[4/3]",
    pos: "object-top",
    sizes: "(min-width: 1024px) 18vw, 45vw",
    rotate: -2,
  },
];

/** "About BigWig Media Digital": the team on one side; the story, led by its first sentence, on the other. */
export default function AboutUs() {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className="px-2 py-4 md:px-3 md:py-6"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="rounded-[32px] bg-[var(--surface)] py-12 md:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
          <motion.div custom={0.1} variants={rise} className="relative isolate h-[27rem] sm:h-[31rem] lg:col-span-5">
            {/* a flat cyan block the tiles sit on */}
            <span aria-hidden className="absolute bottom-6 right-2 -z-10 h-[62%] w-[58%] rounded-[28px] bg-[var(--cyan)]" />

            {collage.map((t) => (
              <motion.figure
                key={t.alt}
                style={{ rotate: t.rotate }}
                whileHover={reduce ? undefined : { rotate: 0, y: -6, zIndex: 20 }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                className={`absolute ${t.cls} transform-gpu overflow-hidden rounded-3xl bg-[var(--paper)] shadow-[0_22px_44px_-22px_rgba(1,28,64,0.55)] ring-4 ring-[var(--surface)] [backface-visibility:hidden]`}
              >
                <div className={`relative ${t.ratio}`}>
                  <Image src={t.src} alt={t.alt} fill sizes={t.sizes} className={`object-cover ${t.pos}`} />
                </div>
              </motion.figure>
            ))}
          </motion.div>

          <div className="lg:col-span-7">
            <motion.h2
              custom={0}
              variants={rise}
              className="text-[clamp(2rem,3.8vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
            >
              About{" "}
              <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_68%,var(--cyan)_68%,var(--cyan)_92%,transparent_92%)] px-1 -mx-1 [-webkit-box-decoration-break:clone]">
                BigWig Media Digital
              </span>
            </motion.h2>

            <motion.p
              custom={0.1}
              variants={rise}
              className="mt-7 text-[1.125rem] font-medium leading-[1.4] tracking-[-0.015em] text-[var(--ink)] md:text-[1.375rem]"
            >
              We are BigWig Media Digital, a team of creative thinkers, marketing strategists, and digital enthusiasts who
              believe that every brand has a story worth telling.
            </motion.p>

            <motion.div
              custom={0.2}
              variants={rise}
              className="mt-6 grid gap-5 text-[1.0625rem] leading-relaxed text-[var(--muted)] md:grid-cols-2 md:gap-8"
            >
              <p>
                Our approach combines creativity with data-driven decisions. We don&apos;t just focus on getting your brand
                noticed; we work towards building its online presence, connecting with the right audience, and creating
                opportunities for long-term growth.
              </p>
              <p>
                As a{" "}
                <strong className="font-semibold text-[var(--ink)]">digital marketing agency in Delhi NCR</strong>, we
                partner with businesses looking to strengthen their digital presence and make their marketing efforts
                count.
              </p>
            </motion.div>

            <motion.div custom={0.3} variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
              <PillLead source="about-us">Talk to our team</PillLead>
              <PillLink href="/about">More about us</PillLink>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
