"use client";

import { m as motion, useReducedMotion, type Variants } from "framer-motion";
import { Briefcase, Equal, Plus, Target, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { EASE, PillLead } from "../ui";

type Pillar = { num: string; title: string; desc: string; icon: LucideIcon; bg: string; chip: string };

// Three things we learn first. Fills climb the same white -> cyan scale as the process chart below.
const pillars: Pillar[] = [
  {
    num: "01",
    title: "We Understand Your Business",
    desc: "Before we market your brand, we get to know it. Your goals, vision, offerings, and challenges help us build marketing strategies that align with your business objectives.",
    icon: Briefcase,
    bg: "#ffffff",
    chip: "var(--paper)",
  },
  {
    num: "02",
    title: "We Understand Your Market",
    desc: "Every market has its own opportunities and competition. We study industry trends, analyse competitors, and identify where your brand can make a stronger impact.",
    icon: TrendingUp,
    bg: "#dbf4f7",
    chip: "#ffffff",
  },
  {
    num: "03",
    title: "We Understand Your Customers",
    desc: "The right marketing starts with the right audience. We understand your customers’ interests, needs, and online behaviour to create experiences that connect with the people who matter.",
    icon: Users,
    bg: "var(--cyan)",
    chip: "rgba(255,255,255,0.6)",
  },
];

const card: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.12 + i * 0.12, ease: EASE } }),
};
const sign: Variants = {
  hidden: { opacity: 0, scale: 0 },
  show: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 420, damping: 18, delay: 0.5 + i * 0.12 },
  }),
};
const result: Variants = {
  hidden: { opacity: 0, y: 30, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, delay: 0.6, ease: EASE } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: EASE } }),
};

const hoverLift = { y: -6, transition: { type: "spring" as const, stiffness: 320, damping: 22 } };

// A sign badge sits in the gap between two tiles: bottom edge when stacked, right edge when side by side.
const badge =
  "absolute -bottom-[1.4rem] left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-[var(--ink)] text-[var(--cyan)] shadow-lg";
const toRight = (bp: "md" | "lg") =>
  bp === "md"
    ? "md:-right-[2rem] md:bottom-auto md:left-auto md:top-1/2 md:-translate-y-1/2 md:translate-x-0"
    : "lg:-right-[2rem] lg:bottom-auto lg:left-auto lg:top-1/2 lg:-translate-y-1/2 lg:translate-x-0";

/** "How we grow your brand": Business + Market + Customers = one customised strategy, in a single row. */
export default function Approach() {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className="px-2 py-4 md:px-3 md:py-6"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      <div className="relative overflow-hidden rounded-[32px] bg-[var(--surface)] py-12 md:py-14">
        {/* faint dot grid + brand glows: a blueprint feel behind the idea */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.55] [background-image:radial-gradient(rgba(1,28,64,0.13)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
        />
        <div aria-hidden className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-[var(--cyan)]/40 blur-[110px]" />
        <div aria-hidden className="absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[var(--teal)]/25 blur-[110px]" />

        <div className="wrap relative">
          {/* intro: question on the left, the answer's first line on the right */}
          <div className="grid gap-4 lg:grid-cols-12 lg:items-center lg:gap-10">
            <motion.h2
              custom={0}
              variants={rise}
              className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] [text-wrap:balance] lg:col-span-6"
            >
              Thinking How We Gonna{" "}
              <span className="bg-[linear-gradient(100deg,var(--link),var(--teal))] bg-clip-text text-transparent">
                Make Your Brand Grow?
              </span>
            </motion.h2>
            <motion.p
              custom={0.1}
              variants={rise}
              className="leading-relaxed text-[var(--muted)] lg:col-span-6 lg:border-l lg:border-[var(--line-strong)] lg:pl-8"
            >
              Growth doesn&apos;t happen by chance. As a{" "}
              <strong className="font-semibold text-[var(--ink)]">digital marketing company in Delhi</strong>, we start by
              understanding what makes your business different, where your opportunities lie, and what your audience
              actually wants.
            </motion.p>
          </div>

          {/* the equation: three tiles + one result */}
          <ol className="mt-8 grid gap-9 md:grid-cols-3 md:gap-8 lg:mt-10 lg:grid-cols-[1fr_1fr_1fr_1.2fr]">
            {pillars.map((p, i) => {
              const Icon = p.icon;
              const last = i === pillars.length - 1;
              return (
                <motion.li
                  key={p.num}
                  custom={i}
                  variants={card}
                  whileHover={hoverLift}
                  className="group relative flex flex-col rounded-[24px] p-5 ring-1 ring-inset ring-[var(--line)] lg:p-6"
                  style={{ background: p.bg }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-xl text-[var(--ink)] transition-colors duration-300 group-hover:bg-[var(--ink)] group-hover:text-[var(--cyan)]"
                      style={{ background: p.chip }}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span
                      className="serif text-5xl leading-none text-[var(--ink)]/15 transition-colors duration-300 group-hover:text-[var(--ink)]/35"
                      aria-hidden
                    >
                      {p.num}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight">
                    <span className="sr-only">Step {p.num}: </span>
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink)]/70">{p.desc}</p>

                  {/* + between the tiles, = before the result */}
                  <motion.span aria-hidden custom={i} variants={sign} className={`${badge} ${last ? toRight("lg") : toRight("md")}`}>
                    {last ? <Equal className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </motion.span>
                </motion.li>
              );
            })}

            {/* the sum: a column beside the tiles on desktop, a full-width band below on tablet */}
            <motion.li
              variants={result}
              className="relative flex flex-col justify-between gap-5 overflow-hidden rounded-[24px] bg-[var(--ink)] p-6 text-white shadow-[0_30px_70px_-35px_rgba(1,28,64,0.7)] md:col-span-3 md:flex-row md:items-center md:gap-8 md:p-7 lg:col-span-1 lg:flex-col lg:items-stretch lg:gap-5 lg:p-6"
            >
              <div aria-hidden className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[var(--cyan)]/25 blur-[80px]" />
              <div aria-hidden className="absolute -bottom-24 -left-12 h-48 w-48 rounded-full bg-[var(--teal)]/25 blur-[80px]" />

              <div className="relative md:max-w-xl lg:max-w-none">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--cyan)] text-[var(--ink)]">
                  <Target className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-xl font-semibold leading-tight tracking-[-0.01em]">
                  We create a <span className="text-[var(--cyan)]">Customized Strategy</span> For your Business
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  No copy-paste strategies here. We bring everything together into a customized digital marketing
                  strategy designed around your goals, audience, and growth opportunities.
                </p>
              </div>
              <div className="relative md:flex-none">
                <PillLead source="approach-strategy" tone="cyan" className="w-full justify-between whitespace-nowrap !text-sm md:w-auto md:justify-center lg:w-full lg:justify-between">
                  Get your customised strategy
                </PillLead>
              </div>
            </motion.li>
          </ol>
        </div>
      </div>
    </motion.section>
  );
}
