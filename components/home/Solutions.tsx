"use client";

import Link from "next/link";
import { m as motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE, PillLead, PillLink, focusRing } from "../ui";

const solutions = [
  {
    title: "Website Designing & Development",
    href: "/services/website-development-company-in-delhi",
  },
  {
    title: "Search Engine Optimization",
    href: "/services/search-engine-optimization",
  },
  {
    title: "Social Media Optimization",
    href: "/services/social-media-optimization",
  },
  { title: "Performance Marketing", href: "/services/performance-marketing" },
  {
    title: "Online Reputation Management",
    href: "/services/online-reputation-management",
  },
  {
    title: "Graphic Designing & Video Editing",
    href: "/services/graphic-design-services-in-delhi",
  },
];

const rise: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: (d: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: d, ease: EASE },
  }),
};
const grid: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};
const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/**
 * "Complete digital marketing solutions": the pitch and calls to action on top,
 * then six plain cards where the number and the service name are the whole design.
 */
export default function Solutions() {
  const reduce = useReducedMotion();

  return (
    <motion.section
      className="px-2 py-4 md:px-3 md:py-6"
      initial={reduce ? "show" : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      <div className="rounded-[32px] bg-[var(--surface)] py-10 md:py-12">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-5">
              <motion.h2
                custom={0}
                variants={rise}
                className="text-[clamp(1.9rem,3.3vw,2.75rem)] font-semibold leading-[1.08] tracking-[-0.035em] [text-wrap:balance]"
              >
                We Provide Complete{" "}
                <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_68%,var(--cyan)_68%,var(--cyan)_92%,transparent_92%)] px-1 -mx-1 [-webkit-box-decoration-break:clone]">
                  Digital Marketing Solutions in Delhi
                </span>
              </motion.h2>
              <motion.div custom={0.1} variants={rise}>
                <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-[var(--muted)]">
                  From building your online identity to strengthening your
                  digital presence, we provide complete{" "}
                  <strong className="font-semibold text-[var(--ink)]">
                    digital marketing solutions in Delhi
                  </strong>{" "}
                  under one roof. One team, connected strategies, and every
                  digital touchpoint working towards your brand&apos;s growth.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <PillLead source="services-header">
                    Get a free recommendation
                  </PillLead>
                  <PillLink href="/services">View all services</PillLink>
                </div>
              </motion.div>
            </div>

            <motion.ul
              variants={grid}
              className="border-t border-[var(--line-strong)] lg:col-span-7"
            >
              {solutions.map((s, i) => (
                <motion.li
                  key={s.href}
                  variants={item}
                  className="border-b border-[var(--line)]"
                >
                  <Link
                    href={s.href}
                    className={`group flex items-center gap-3 rounded-xl px-1 py-3 transition-[background-color,transform] duration-300 ease-[var(--ease-out)] active:scale-[0.995] motion-reduce:transition-none sm:gap-4 sm:px-3 sm:py-4 ${focusRing}`}
                  >
                    <span
                      aria-hidden
                      className="w-[3.5rem] flex-none serif text-[3.25rem] font-normal leading-none tracking-[-0.02em] tabular-nums text-[var(--link)] transition-colors duration-300 group-hover:text-[var(--teal)] group-focus-visible:text-[var(--teal)] sm:w-[3.75rem]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-[1.5rem] font-bold leading-[1.1] tracking-[-0.035em] text-[var(--ink)] transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 motion-reduce:transition-none sm:text-[1.75rem]">
                      {s.title}
                    </span>

                    <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[var(--paper)] text-[var(--ink)] transition-[transform,background-color] duration-300 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:bg-[var(--cyan)] group-focus-visible:rotate-45 group-focus-visible:bg-[var(--cyan)] motion-reduce:transition-none">
                      <ArrowUpRight className="h-5 w-5" aria-hidden />
                    </span>
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
