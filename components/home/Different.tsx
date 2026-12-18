"use client";

import { m as motion, useReducedMotion, type Variants } from "framer-motion";
import { EASE, PillLink } from "../ui";
import Testimonials from "./Testimonials";

const points = [
  {
    title: "We Focus on Your Goals, Not Just Deliverables.",
    body: "We believe marketing should contribute to real business objectives. That's why our strategies begin with understanding your goals rather than simply ticking off a list of services.",
    tone: "paper",
  },
  {
    title: "Creativity Backed by Strategy.",
    body: "We bring fresh ideas and thoughtful execution together with research, audience insights, and performance data. Every campaign has a purpose, and every creative decision has a reason.",
    tone: "ink",
  },
  {
    title: "Experience Across Different Businesses.",
    body: "Working with clients across different business categories has helped us understand that no two brands need the same approach. We bring those learnings into every new project.",
    tone: "cyan",
  },
  {
    title: "Transparent Work. Meaningful Progress.",
    body: "We value honest communication, consistent efforts, and measurable progress. We keep our clients informed so they understand what we're doing and why it matters.",
    tone: "paper",
  },
] as const;

const TONES = {
  paper: { card: "bg-[var(--paper)] text-[var(--ink)]", body: "text-[var(--muted)]", num: "text-[var(--link)]" },
  ink: { card: "bg-[var(--ink)] text-white", body: "text-white/75", num: "text-[var(--cyan)]" },
  cyan: { card: "bg-[#dbf4f7] text-[var(--ink)]", body: "text-[var(--ink-2)]", num: "text-[var(--link)]" },
} as const;

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (d: number) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: d, ease: EASE } }),
};
const grid: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08, delayChildren: 0.15 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/** "What makes us different": four principles as cards, then the bridge into the portfolio. */
export default function Different() {
  const reduce = useReducedMotion();

  return (
    <section className="px-2 py-4 md:px-3 md:py-6">
      <motion.div
        className="rounded-[32px] bg-[var(--surface)] py-12 md:py-16"
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
      >
        <div className="wrap">
          <motion.h2
            custom={0}
            variants={rise}
            className="max-w-4xl text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em] [text-wrap:balance]"
          >
            What Make Us{" "}
            <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_68%,var(--cyan)_68%,var(--cyan)_92%,transparent_92%)] px-1 -mx-1 [-webkit-box-decoration-break:clone]">
              Different From Others?
            </span>
          </motion.h2>

          <motion.ul variants={grid} className="mt-10 grid gap-4 md:grid-cols-2">
            {points.map((p, i) => {
              const t = TONES[p.tone];
              return (
                <motion.li key={p.title} variants={item} className={`flex flex-col rounded-[24px] p-7 md:p-8 ${t.card}`}>
                  <span className={`text-[1.75rem] font-medium leading-none tracking-[-0.04em] tabular-nums ${t.num}`} aria-hidden>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-7 text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] md:text-[1.5rem]">{p.title}</h3>
                  <p className={`mt-3 text-[1.0625rem] leading-relaxed ${t.body}`}>{p.body}</p>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </motion.div>
                <Testimonials />

      {/* the bridge into the case studies below */}
      <motion.div
        className="mt-3 rounded-[32px] bg-[var(--cyan)] py-12 text-[var(--ink)] md:mt-4 md:py-14"
        initial={reduce ? "show" : "hidden"}
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <div className="wrap grid gap-6 lg:grid-cols-12 lg:items-center lg:gap-14">
          <motion.h2
            custom={0}
            variants={rise}
            className="text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.05] tracking-[-0.04em] [text-wrap:balance] lg:col-span-6"
          >
            Our Work Speaks for Itself
          </motion.h2>
          <motion.div custom={0.12} variants={rise} className="lg:col-span-6">
            <p className="max-w-xl text-[1.0625rem] leading-relaxed text-[var(--ink-2)] md:text-[1.125rem]">
              Ideas are important, but execution is what makes the difference. Explore some of our projects, campaigns,
              and creative work that showcase how we turn marketing strategies into meaningful brand experiences.
            </p>
            <div className="mt-6">
              <PillLink href="/portfolio" tone="ink">Explore our work</PillLink>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
