"use client";

import Image from "next/image";
import { m as motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE, PillLead, PillLink } from "../ui";

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: EASE } }),
};

// The top of real sites we delivered (cropped from the full-page screenshots), fanned out like prints on a desk: the proof sits next to the promise.
const work = [
  { name: "Rehnoor Jewels", img: "/portfolio/rehnoor-jewels-showcase.png", cls: "left-0 top-0 w-[76%]", rotate: -3 },
  { name: "Dr. Manish Aggarwal", img: "/industry/healthcare/drmanishaggarwal.jpg", cls: "right-0 top-[7.25rem] w-[76%] sm:top-[8.5rem]", rotate: 2.5 },
  { name: "Fortune Asia Realty", img: "/portfolio/fortuneasia.webp", cls: "bottom-0 left-[6%] w-[70%]", rotate: -1.5 },
];

/** "Why do brands trust us": the bold question and the promise on the left, real work on the right, then the calls to action. */
export default function WhyTrust() {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className="px-2 py-4 md:px-3 md:py-6"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="overflow-hidden rounded-[32px] bg-[var(--ink)] py-12 text-white md:py-16">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-6">
            <motion.h2
              custom={0}
              variants={rise}
              className="text-[clamp(2.1rem,4.2vw,3.5rem)] font-medium leading-[1.04] tracking-[-0.04em] [text-wrap:balance]"
            >
              Why Do Brand <span className="text-[var(--cyan)]">Trust Us?</span>
            </motion.h2>

            <motion.p
              custom={0.12}
              variants={rise}
              className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-white/75 md:text-[1.125rem]"
            >
              Great partnerships are built on more than promises. They grow through consistent efforts, transparent
              communication, creative thinking, and work that makes a difference. At BigWig Media, we believe every brand
              deserves a strategy that reflects its ambitions. We work closely with our clients, understand their
              expectations, and focus on delivering meaningful digital growth.
            </motion.p>

            <motion.div custom={0.24} variants={rise} className="mt-8 flex flex-wrap items-center gap-3">
              <PillLead source="why-trust" tone="cyan">
                Get a free strategy session
              </PillLead>
              <PillLink href="/portfolio" tone="ghostDark">
                See our work
              </PillLink>
            </motion.div>
          </div>

          <motion.div custom={0.2} variants={rise} className="relative h-[22rem] sm:h-[26rem] lg:col-span-6">
            {work.map((w) => (
              <motion.figure
                key={w.name}
                style={{ rotate: w.rotate }}
                whileHover={reduce ? undefined : { rotate: 0, y: -8, zIndex: 10 }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
                className={`absolute ${w.cls} transform-gpu overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-20px_rgba(0,0,0,0.65)] [backface-visibility:hidden] [outline:1px_solid_transparent]`}
              >
                <div className="relative aspect-[2.14/1]">
                  <Image
                    src={w.img}
                    alt={`${w.name} website designed by BigWig Media Digital`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 80vw"
                    className="object-cover object-top"
                  />
                </div>
                <span aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/30" />
              </motion.figure>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
