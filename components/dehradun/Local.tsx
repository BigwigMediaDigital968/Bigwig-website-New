"use client";

import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { branches } from "@/data/offices";
import { WhatsAppPill, focusRing } from "../ui";
import { useBrief, useBriefLabels } from "./Brief";
import { DEHRADUN_WHATSAPP_HREF, areas } from "./content";

const office = branches.find((b) => b.city === "Dehradun")!;

/**
 * Dehradun drawn loosely (not to scale) in a 1000×600 box: the Mussoorie hills along the top, the Rispana and
 * Bindal rivers running south through the city, and the main roads out of Clock Tower. Area pins in content.ts
 * are percentages of the same box. Used on this section's map and in the hero's preview.
 */
export function Rivers({
  className = "",
  water,
  road,
  labels,
}: {
  className?: string;
  water: string;
  road: string;
  /** colour for the river and hill names; omit to leave them out */
  labels?: string;
}) {
  return (
    // stretched (not cropped) to its box, so percentage pins stay where they belong at any aspect ratio
    <svg viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden className={className}>
      {/* Mussoorie foothills */}
      <path
        fill={road}
        d="M0 0 H1000 V40 C 900 70, 820 30, 730 58 C 640 86, 560 40, 470 62 C 380 84, 300 44, 210 70 C 130 92, 60 60, 0 78 Z"
      />
      {/* contour lines stepping down from the hills into the valley */}
      <g fill="none" stroke={road} strokeWidth="2">
        <path d="M0 112 C 70 92, 140 126, 220 104 C 310 80, 380 124, 470 100 C 560 78, 640 122, 730 96 C 820 72, 900 112, 1000 84" />
        <path d="M0 146 C 90 128, 160 158, 250 140 C 340 122, 420 156, 500 140 C 600 120, 680 154, 760 134 C 850 114, 930 146, 1000 126" />
        <path d="M0 182 C 120 168, 220 192, 330 178 C 440 164, 520 190, 620 176 C 720 162, 820 186, 1000 168" />
        {/* the Shivaliks to the south */}
        <path d="M0 520 C 140 500, 240 530, 360 512 C 520 488, 640 530, 780 508 C 880 492, 940 512, 1000 500" />
        <path d="M0 556 C 160 540, 280 566, 420 548 C 580 528, 720 562, 860 544 C 920 536, 960 544, 1000 538" />
      </g>
      <g fill="none" stroke={road} strokeWidth="6" strokeLinecap="round">
        {/* Rajpur Road, north to Clock Tower */}
        <path d="M640 40 C 610 130, 560 220, 470 312" />
        {/* Chakrata Road, west */}
        <path d="M470 312 C 360 290, 200 300, 0 380" />
        {/* Haridwar Road, south-east */}
        <path d="M470 312 C 600 380, 780 450, 1000 520" />
        {/* Saharanpur Road, south-west */}
        <path d="M470 312 C 430 420, 380 500, 330 600" />
        {/* Sahastradhara Road, north-east */}
        <path d="M560 220 C 700 190, 840 150, 1000 120" />
      </g>
      <g fill="none" stroke={water} strokeWidth="14" strokeLinecap="round">
        {/* Rispana */}
        <path d="M720 70 C 700 180, 740 260, 700 360 S 640 520, 660 600" />
        {/* Bindal */}
        <path d="M390 70 C 400 170, 360 250, 380 340 S 450 500, 430 600" />
      </g>
      {labels && (
        <g fill={labels} fontSize="22" fontStyle="italic" fontFamily="var(--font-numeral), Georgia, serif">
          <text x="80" y="40">Mussoorie hills</text>
          <text x="720" y="470">Rispana</text>
          <text x="300" y="420">Bindal</text>
        </g>
      )}
    </svg>
  );
}

/**
 * The local case: the office on the left, a map of the city on the right. Each neighbourhood on the map is a
 * button that fills the "from people around …" blank in the hero sentence.
 */
export default function Local() {
  const { brief, set, toForm } = useBrief();
  const { area } = useBriefLabels();

  return (
    <section className="px-2 md:px-3">
      <div className="mx-auto max-w-[1600px] rounded-[32px] bg-[var(--surface)] py-14 md:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="h-section max-w-[20ch]">
              Your digital marketing agency in Dehradun, a few streets away.
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-[var(--muted)]">
              We plan around the neighbourhoods your customers live in, from Rajpur Road to Clock
              Tower, and you can always drop by the office.
            </p>
            <p className="mt-6 flex items-start gap-3 leading-relaxed">
              <MapPin className="mt-0.5 h-5 w-5 flex-none text-[var(--teal)]" aria-hidden />
              {office.address}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] font-semibold">
              <a href={office.phoneHref} className={`inline-flex items-center gap-2 rounded-sm text-[var(--link)] hover:underline ${focusRing}`}>
                <Phone className="h-4 w-4" aria-hidden />
                {office.phoneDisplay}
              </a>
              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-sm text-[var(--link)] hover:underline ${focusRing}`}
              >
                Get directions
                <ArrowUpRight className="h-4 w-4" aria-hidden />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </div>
            <WhatsAppPill href={DEHRADUN_WHATSAPP_HREF} className="mt-7" />
          </div>

          <div className="lg:col-span-7">
            <div
              role="group"
              aria-label="Neighbourhoods of Dehradun"
              className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[var(--ink)] sm:aspect-[16/10]"
            >
              <Rivers
                className="absolute inset-0 h-full w-full"
                water="#0b4a7d"
                road="rgba(255,255,255,0.07)"
                labels="rgba(255,255,255,0.45)"
              />
              {areas.map((a) => {
                const on = brief.area === a.id;
                // the dot sits on the point; near the right edge the label goes to its left
                const flip = a.x > 72;
                return (
                  <button
                    key={a.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => set({ area: a.id }, "dehradun-map")}
                    style={flip ? { right: `${100 - a.x}%`, top: `${a.y}%` } : { left: `${a.x}%`, top: `${a.y}%` }}
                    className={`group absolute flex -translate-y-1/2 items-center gap-1.5 rounded-full p-1.5 cursor-pointer ${
                      flip ? "translate-x-3 flex-row-reverse" : "-translate-x-3"
                    } ${focusRing}`}
                  >
                    <span
                      aria-hidden
                      className={`block h-3 w-3 flex-none rounded-full transition-[background-color,box-shadow,transform] duration-200 ease-[var(--ease-out)] ${
                        on
                          ? "bg-[var(--cyan)] shadow-[0_0_0_5px_rgba(167,235,242,0.3)]"
                          : "bg-white/60 group-hover:scale-125 group-hover:bg-white"
                      }`}
                    />
                    <span
                      className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-semibold ${
                        on ? "bg-[var(--cyan)] text-[var(--ink)]" : "text-white/75 group-hover:text-white max-sm:sr-only"
                      }`}
                    >
                      {a.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
              <p className="text-[var(--muted)]" aria-live="polite">
                {area ? (
                  <>
                    Planning for people around <span className="font-semibold text-[var(--ink)]">{area.label}</span>. Tap
                    another area to change it.
                  </>
                ) : (
                  "Tap your area to plan for the people around it."
                )}
              </p>
              <button
                type="button"
                onClick={() => toForm("dehradun-map")}
                className={`inline-flex items-center gap-1.5 rounded-sm font-semibold text-[var(--link)] hover:underline cursor-pointer ${focusRing}`}
              >
                Finish my plan
                <ArrowUpRight className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
