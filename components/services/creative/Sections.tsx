"use client";

import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { Check, Crosshair, Play } from "lucide-react";
import { PillLead, SectionHead, WhatsAppPill, whatsappHref, fadeUp, focusRing, inView, maskUp, stagger } from "../../ui";

/* Sections shared by the graphic design and video editing service pages. */

const pad = (n: number) => String(n).padStart(2, "0");

// a swipeable row on phones, a grid from md up (so long card lists don't stack into a tall column)
const swipeRow =
  "scrollbar-hide -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-1 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0";

function Intro({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <motion.p
      {...inView}
      variants={fadeUp}
      className={`mt-6 max-w-3xl text-lg leading-relaxed ${dark ? "text-white/70" : "text-[var(--muted)]"}`}
    >
      {children}
    </motion.p>
  );
}

/* ---------- platforms ---------- */

export type Platform = { name: string; icon: React.ReactNode; desc: string };

/** One card per platform: icon, name and what we focus on. */
export function PlatformGrid({
  id,
  title,
  intro,
  items,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  items: Platform[];
}) {
  // literal class names so Tailwind generates them
  const grid = items.length >= 5 ? "md:grid-cols-3 lg:grid-cols-5" : "md:grid-cols-2 lg:grid-cols-4";
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap">
        <SectionHead title={title} />
        {intro && <Intro>{intro}</Intro>}
        <motion.ul
          {...inView}
          variants={stagger(0.06, 0.1)}
          className={`${swipeRow} mt-12 md:mt-14 ${grid}`}
        >
          {items.map((p) => (
            <motion.li
              key={p.name}
              variants={fadeUp}
              className="group flex w-[72%] flex-none snap-start flex-col rounded-[24px] bg-[var(--surface)] p-6 ring-1 ring-inset ring-[var(--line)] transition-shadow sm:w-[300px] md:w-auto duration-500 hover:shadow-[0_24px_48px_-28px_rgba(1,28,64,0.35)]"
            >
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--ink)] text-[var(--cyan)] transition-transform duration-500 group-hover:-rotate-6"
              >
                {p.icon}
              </span>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{p.name}</h3>
              <p className="mt-2 leading-relaxed text-[var(--muted)]">{p.desc}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- services with focus and audience ---------- */

export type SpecService = {
  icon: React.ReactNode;
  title: string;
  desc: string;
  /** what we pay most attention to, shown in a highlighted box */
  focus: string;
  /** who it suits, shown as tags */
  goodFor?: string[];
};

/**
 * Service cards built to be scanned: icon and title, one line of copy, the focus in a highlighted box
 * and the audience as tags. The number sits faintly in the corner.
 */
export function SpecServices({
  id,
  title,
  intro,
  items,
  cta,
  source,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  items: SpecService[];
  cta: string;
  source: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-2 md:px-3">
      <div className="mx-auto max-w-[1600px] rounded-[32px] bg-[var(--surface)] py-16 md:py-24">
        <div className="wrap">
          <SectionHead title={title} actions={<PillLead source={source}>{cta}</PillLead>} />
          {intro && <Intro>{intro}</Intro>}
          <motion.ul
            {...inView}
            variants={stagger(0.05, 0.1)}
            // pt-2: room for the hover lift, which the phone scroller would otherwise clip
            className={`${swipeRow} mt-10 pt-2 md:mt-12 md:grid-cols-2 lg:grid-cols-3`}
          >
            {items.map((s, i) => (
              <motion.li
                key={s.title}
                variants={fadeUp}
                className="group relative flex w-[84%] flex-none snap-start flex-col overflow-hidden rounded-[24px] bg-[var(--paper)] p-6 transition-[transform,box-shadow,background-color] duration-500 hover:-translate-y-1 hover:bg-[var(--surface)] hover:shadow-[0_28px_56px_-30px_rgba(1,28,64,0.45)] hover:ring-1 hover:ring-inset hover:ring-[var(--line)] sm:w-[340px] md:w-auto md:p-7"
              >
                {/* teal rule that draws across the top on hover */}
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[var(--teal)] transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--ink)] text-[var(--cyan)] transition-colors duration-500 group-hover:bg-[var(--cyan)] group-hover:text-[var(--ink)]"
                  >
                    {s.icon}
                  </span>
                  <span aria-hidden className="serif text-4xl leading-none text-[var(--ink)]/15">
                    {pad(i + 1)}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-[var(--muted)]">{s.desc}</p>

                <div className="mt-auto pt-6">
                  <div className="rounded-2xl bg-[var(--surface)] p-4 ring-1 ring-inset ring-[var(--line)] transition-colors duration-500 group-hover:bg-[var(--cyan)]/25 group-hover:ring-[var(--teal)]/30">
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--link)]">
                      <Crosshair aria-hidden className="h-3.5 w-3.5" strokeWidth={2.5} />
                      Our focus
                    </p>
                    <p className="mt-2 text-[0.95rem] font-medium leading-snug">{s.focus}</p>
                  </div>

                  {s.goodFor && s.goodFor.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--muted)]">Good for</p>
                      <ul className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.goodFor.map((g) => (
                          <li
                            key={g}
                            className="rounded-full bg-[var(--surface)] px-3 py-1 text-sm ring-1 ring-inset ring-[var(--line)]"
                          >
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- video projects ---------- */

export type VideoProject = {
  /** client or category, e.g. "D2C skincare brand" */
  client: string;
  /** one of the filter tabs */
  category: string;
  goal: string;
  /** one line on what we edited */
  edit: string;
  /** an .mp4 in /public, or a YouTube video id */
  video: { mp4: string; poster?: string } | { youtube: string };
  /** vertical (9:16) or wide (16:9) */
  vertical?: boolean;
};

function ProjectPlayer({ p }: { p: VideoProject }) {
  const [playing, setPlaying] = useState(false);
  if ("mp4" in p.video) {
    return (
      <video
        src={p.video.mp4}
        poster={p.video.poster}
        controls
        preload="none"
        playsInline
        className="h-full w-full object-cover"
        aria-label={`${p.client}: ${p.goal}`}
      />
    );
  }
  const id = p.video.youtube;
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={`${p.client}: ${p.goal}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      />
    );
  }
  // thumbnail first, so the page doesn't load a YouTube player per card
  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className={`group/play relative block h-full w-full cursor-pointer ${focusRing}`}
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 flex items-center justify-center bg-[var(--ink)]/25">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--cyan)] text-[var(--ink)] transition-transform duration-300 group-hover/play:scale-110">
          <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden />
        </span>
      </span>
      <span className="sr-only">Play {p.client} video</span>
    </button>
  );
}

/** Filterable grid of project videos. Renders nothing until projects are added. */
export function VideoProjects({
  id,
  title,
  intro,
  filters,
  projects,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  /** tab labels after "All"; tabs with no project are hidden */
  filters: string[];
  projects: VideoProject[];
}) {
  const [active, setActive] = useState("All");
  if (projects.length === 0) return null;
  const tabs = ["All", ...filters.filter((f) => projects.some((p) => p.category === f))];
  const shown = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap">
        <SectionHead title={title} />
        {intro && <Intro>{intro}</Intro>}

        <div role="group" aria-label="Filter projects" className="scrollbar-hide -mx-4 mt-10 flex gap-2 overflow-x-auto px-4">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={active === t}
              onClick={() => setActive(t)}
              className={`h-10 flex-none cursor-pointer rounded-full px-5 text-[0.95rem] font-medium transition-colors duration-300 ${focusRing} ${
                active === t
                  ? "bg-[var(--ink)] text-white"
                  : "bg-[var(--surface)] ring-1 ring-inset ring-[var(--line)] hover:bg-[var(--paper)]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <motion.ul layout className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((p) => (
              <motion.li
                key={p.client + p.goal}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex flex-col overflow-hidden rounded-[24px] bg-[var(--surface)] p-3 ring-1 ring-inset ring-[var(--line)]"
              >
                <div
                  className={`relative overflow-hidden rounded-[18px] bg-[var(--ink)] ${
                    p.vertical ? "mx-auto aspect-[9/16] w-full max-w-[300px]" : "aspect-video"
                  }`}
                >
                  <ProjectPlayer p={p} />
                </div>
                <div className="px-3 pb-3 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--link)]">{p.category}</p>
                  <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{p.client}</h3>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-[var(--muted)]">
                    <span className="font-medium text-[var(--ink)]">Goal:</span> {p.goal}
                  </p>
                  <p className="mt-1 text-[0.95rem] leading-relaxed text-[var(--muted)]">{p.edit}</p>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- pricing ---------- */

export type Plan = { name: string; summary: string; bestFor: string; points: string[]; featured?: boolean };

/** Plan cards without fixed prices: each ends in a quote request. The featured plan is navy. */
export function PricingPlans({
  id,
  title,
  intro,
  plans,
  cta,
  source,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  plans: Plan[];
  cta: string;
  source: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap">
        <SectionHead title={title} />
        {intro && <Intro>{intro}</Intro>}
        <motion.ul {...inView} variants={stagger(0.08, 0.1)} className="mt-12 grid gap-3 md:mt-14 lg:grid-cols-3">
          {plans.map((p) => (
            <motion.li
              key={p.name}
              variants={fadeUp}
              className={`flex flex-col rounded-[28px] p-7 md:p-8 ${
                p.featured
                  ? "bg-[var(--ink)] text-white shadow-[0_40px_80px_-40px_rgba(1,28,64,0.7)]"
                  : "bg-[var(--surface)] ring-1 ring-inset ring-[var(--line)]"
              }`}
            >
              <h3 className="text-2xl font-semibold tracking-tight">{p.name}</h3>
              <p className={`mt-2 leading-relaxed ${p.featured ? "text-white/70" : "text-[var(--muted)]"}`}>{p.summary}</p>
              <p
                className={`mt-6 rounded-2xl px-4 py-3 text-[0.95rem] leading-snug ${
                  p.featured ? "bg-white/10" : "bg-[var(--paper)]"
                }`}
              >
                <span className={`block text-xs font-semibold uppercase tracking-[0.06em] ${p.featured ? "text-[var(--cyan)]" : "text-[var(--link)]"}`}>
                  Best for
                </span>
                {p.bestFor}
              </p>
              <ul className="mt-6 space-y-3">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed">
                    <Check
                      aria-hidden
                      className={`mt-1 h-4 w-4 flex-none ${p.featured ? "text-[var(--cyan)]" : "text-[var(--teal)]"}`}
                      strokeWidth={2.5}
                    />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <p className={`mb-4 text-sm ${p.featured ? "text-white/60" : "text-[var(--muted)]"}`}>Price on request</p>
                <PillLead source={`${source}-${p.name.toLowerCase().replace(/\s+/g, "-")}`} tone={p.featured ? "cyan" : "ink"}>
                  {cta}
                </PillLead>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/** White panel for pricing copy without plan cards: heading on the left, copy and button on the right. */
export function PricingNote({
  id,
  title,
  text,
  cta,
  source,
}: {
  id?: string;
  title: string;
  text: React.ReactNode;
  cta: string;
  source: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap">
        <motion.div
          {...inView}
          variants={stagger(0.1)}
          className="grid gap-8 rounded-[32px] bg-[var(--surface)] p-8 ring-1 ring-inset ring-[var(--line)] md:p-12 lg:grid-cols-12 lg:gap-16 lg:p-16"
        >
          <h2 className="h-section lg:col-span-6">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span variants={maskUp} className="block">
                {title}
              </motion.span>
            </span>
          </h2>
          <motion.div variants={fadeUp} className="lg:col-span-6 lg:pt-2">
            <p className="text-lg leading-relaxed text-[var(--muted)]">{text}</p>
            <div className="mt-8">
              <PillLead source={source}>{cta}</PillLead>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- why choose us ---------- */

/** Navy panel: heading and intro on the left, titled reasons with ticks on the right. */
export function WhyPanel({
  id,
  title,
  intro,
  items,
  cta,
  source,
}: {
  id?: string;
  title: string;
  intro?: React.ReactNode;
  items: { title: string; desc: string }[];
  cta: string;
  source: string;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-2 md:px-3">
      <div className="mx-auto max-w-[1600px] overflow-hidden rounded-[32px] bg-[var(--ink)] py-20 text-white md:py-28">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div {...inView} variants={stagger(0.1)} className="lg:col-span-5">
            <h2 className="h-section">
              <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
                <motion.span variants={maskUp} className="block">
                  {title}
                </motion.span>
              </span>
            </h2>
            {intro && (
              <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-white/70">
                {intro}
              </motion.p>
            )}
            <motion.div variants={fadeUp} className="mt-8">
              <PillLead source={source} tone="cyan">
                {cta}
              </PillLead>
            </motion.div>
          </motion.div>

          <motion.ul {...inView} variants={stagger(0.07, 0.1)} className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {items.map((it, i) => (
              <motion.li
                key={it.title}
                variants={fadeUp}
                className={`flex gap-4 rounded-[22px] bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 transition-colors duration-300 hover:bg-white/[0.1] md:p-6 ${
                  items.length % 2 === 1 && i === items.length - 1 ? "sm:col-span-2" : ""
                }`}
              >
                <span
                  aria-hidden
                  className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-[var(--cyan)] text-[var(--ink)]"
                >
                  <Check className="h-4 w-4" strokeWidth={2.5} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold leading-snug">{it.title}</h3>
                  <p className="mt-1 leading-relaxed text-white/70">{it.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

/* ---------- what's included ---------- */

/** Heading on the left, a ruled checklist on the right. */
export function IncludedList({ id, title, items }: { id?: string; title: string; items: string[] }) {
  return (
    <section id={id} className="scroll-mt-24 py-14 md:py-20">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:gap-16">
        <motion.div {...inView} variants={stagger(0.1)} className="lg:col-span-5">
          <h2 className="h-section">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span variants={maskUp} className="block">
                {title}
              </motion.span>
            </span>
          </h2>
        </motion.div>
        <motion.ul
          {...inView}
          variants={stagger(0.05, 0.1)}
          className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7"
        >
          {items.map((it) => (
            <motion.li key={it} variants={fadeUp} className="flex items-start gap-3 border-b border-[var(--line)] py-4">
              <span
                aria-hidden
                className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-[var(--teal)]/12 text-[var(--teal)]"
              >
                <Check size={14} strokeWidth={2.5} />
              </span>
              <span className="leading-relaxed">{it}</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

/* ---------- closing call to action ---------- */

/** Navy band to end the page: heading, a line of copy, the quote button and WhatsApp. */
export function ClosingCta({
  title,
  text,
  cta,
  source,
  whatsappMessage,
}: {
  title: string;
  text: string;
  cta: string;
  source: string;
  /** pre-filled WhatsApp text; the site-wide default when omitted */
  whatsappMessage?: string;
}) {
  return (
    <section className="px-2 py-6 md:px-3">
      <motion.div
        {...inView}
        variants={stagger(0.1)}
        className="relative isolate mx-auto max-w-[1600px] overflow-hidden rounded-[32px] bg-[var(--ink)] py-20 text-center text-white md:py-28"
      >
        <span
          aria-hidden
          className="absolute left-1/2 top-0 -z-10 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--teal)]/30 blur-[120px]"
        />
        <div className="wrap">
          <h2 className="h-section mx-auto max-w-3xl">
            <span className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
              <motion.span variants={maskUp} className="block">
                {title}
              </motion.span>
            </span>
          </h2>
          <motion.p variants={fadeUp} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
            {text}
          </motion.p>
          <motion.div variants={fadeUp} className="mt-9 flex flex-wrap justify-center gap-3">
            <PillLead source={source} tone="cyan">
              {cta}
            </PillLead>
            <WhatsAppPill href={whatsappMessage ? whatsappHref(whatsappMessage) : undefined} dark />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
