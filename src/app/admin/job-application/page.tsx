"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Mail,
  Phone,
  Search,
  X,
} from "lucide-react";
import { EmptyState, PageHeader, Pagination, Panel } from "../../../../components/admin/AdminUI";

const ITEMS_PER_PAGE = 20;

interface JobApplication {
  _id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  experience: string;
  cctc: string;
  ectc: string;
  noticePeriod: string;
  coverLetter: string;
  resumeUrl?: string;
  createdAt: string;
}

/* ---------- helpers ---------- */

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a7ebf2] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d1726]";

const initials = (name = "") =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase() || "?";

/** yyyy-mm-dd in the viewer's local time zone (matches <input type="date">). */
const localDay = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const formatDay = (d: Date) => {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  if (localDay(d) === localDay(today)) return "Today";
  if (localDay(d) === localDay(yesterday)) return "Yesterday";
  return d.toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: d.getFullYear() === today.getFullYear() ? undefined : "numeric",
  });
};

const formatTime = (d: Date) => d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

const appliedLabel = (d: Date) => {
  const day = formatDay(d);
  const when = day === "Today" || day === "Yesterday" ? day.toLowerCase() : `on ${day}`;
  return `Applied ${when} at ${formatTime(d)}`;
};

const canPreview =(url?: string) => !!url && /\.pdf($|\?)/i.test(url);

function Avatar({ name, size = "md" }: { name: string; size?: "md" | "lg" }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full bg-[#26658c]/45 font-semibold text-[#a7ebf2] ring-1 ring-inset ring-[#a7ebf2]/20 ${
        size === "lg" ? "h-12 w-12 text-base" : "h-9 w-9 text-xs"
      }`}
    >
      {initials(name)}
    </span>
  );
}

/* ---------- page ---------- */

export default function JobApplicationsPage() {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [query, setQuery] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewingId, setViewingId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/api/all`)
      .then((res) => res.json())
      .then((data) => {
        if (!Array.isArray(data)) throw new Error(data?.message || "Unexpected response");
        const sorted = [...data].sort(
          (a: JobApplication, b: JobApplication) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        setApplications(sorted);
        setStatus("ready");
      })
      .catch((err) => {
        console.error("Error fetching applications:", err);
        setStatus("error");
      });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((a) => {
      if (selectedDate && localDay(new Date(a.createdAt)) !== selectedDate) return false;
      if (!q) return true;
      return [a.fullName, a.email, a.mobileNumber].some((v) => v?.toLowerCase().includes(q));
    });
  }, [applications, query, selectedDate]);

  useEffect(() => setCurrentPage(1), [query, selectedDate]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const pageItems = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const viewingIndex = viewingId ? filtered.findIndex((a) => a._id === viewingId) : -1;
  const viewing = viewingIndex >= 0 ? filtered[viewingIndex] : null;
  const closePanel = useCallback(() => setViewingId(null), []);

  const hasFilters = !!query || !!selectedDate;
  const clearFilters = () => {
    setQuery("");
    setSelectedDate("");
  };

  const summary =
    status === "loading"
      ? "Loading…"
      : hasFilters
        ? `${filtered.length} of ${applications.length} applications`
        : `${applications.length} application${applications.length === 1 ? "" : "s"} · newest first`;

  return (
    <div>
      <PageHeader title="Job Applications" description={summary} />

      {/* Toolbar */}
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1 sm:max-w-sm">
          <Search size={16} aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/50" />
          <label htmlFor="app-search" className="sr-only">
            Search applications
          </label>
          <input
            id="app-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, email or phone"
            className="bw-input h-10 !pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <label htmlFor="filter-date" className="text-sm text-white/65">
            Applied on
          </label>
          <input
            id="filter-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bw-input h-10 w-auto [color-scheme:dark]"
          />
        </div>
        {hasFilters && (
          <button type="button" onClick={clearFilters} className={`bw-btn-ghost h-10 ${focusRing}`}>
            <X size={14} aria-hidden /> Clear filters
          </button>
        )}
      </div>

      {status === "loading" ? (
        <Panel bodyClassName="">
          <ul aria-busy="true" aria-label="Loading applications" className="divide-y divide-white/[0.06]">
            {Array.from({ length: 4 }).map((_, i) => (
              <li key={i} className="flex items-center gap-3 px-5 py-4">
                <span className="h-9 w-9 animate-pulse rounded-full bg-white/10 motion-reduce:animate-none" />
                <span className="h-3 w-48 animate-pulse rounded bg-white/10 motion-reduce:animate-none" />
              </li>
            ))}
          </ul>
        </Panel>
      ) : status === "error" ? (
        <EmptyState
          title="Couldn’t load applications"
          description="The server didn’t respond. Check your connection and reload the page."
          action={
            <button type="button" className={`bw-btn-primary ${focusRing}`} onClick={() => location.reload()}>
              Reload
            </button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={hasFilters ? "No matching applications" : "No applications yet"}
          description={
            hasFilters
              ? "Try a different name, email or date — or clear the filters to see everything."
              : "Applications submitted on the careers page will appear here."
          }
          action={
            hasFilters ? (
              <button type="button" className={`bw-btn-sm ${focusRing}`} onClick={clearFilters}>
                Clear filters
              </button>
            ) : undefined
          }
        />
      ) : (
        <>
          <Panel bodyClassName="">
            {/* Column headings (desktop) */}
            <div
              aria-hidden
              className="hidden grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_104px] gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-medium uppercase tracking-wide text-white/60 md:grid"
            >
              <span>Candidate</span>
              <span>Experience</span>
              <span>CTC · current → expected</span>
              <span>Applied</span>
              <span />
            </div>

            <ul className="divide-y divide-white/[0.06]">
              {pageItems.map((app) => {
                const applied = new Date(app.createdAt);
                return (
                  <li key={app._id}>
                    <button
                      type="button"
                      onClick={() => setViewingId(app._id)}
                      aria-label={`View application from ${app.fullName}`}
                      className={`group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-5 py-4 text-left transition-colors duration-150 hover:bg-white/[0.04] md:grid-cols-[minmax(0,2.2fr)_minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,0.9fr)_104px] ${focusRing} focus-visible:ring-inset focus-visible:ring-offset-0`}
                    >
                      {/* Candidate */}
                      <span className="flex min-w-0 items-center gap-3">
                        <Avatar name={app.fullName} />
                        <span className="min-w-0">
                          <span className="block truncate text-[15px] font-medium text-white">{app.fullName}</span>
                          <span className="block truncate text-[13px] text-white/65">
                            {app.email}
                            {app.mobileNumber && <span className="text-white/40"> · </span>}
                            {app.mobileNumber}
                          </span>
                        </span>
                      </span>

                      {/* Experience */}
                      <span className="hidden min-w-0 text-sm md:block">
                        <span className="block truncate text-white/90">{app.experience || "—"}</span>
                        {app.noticePeriod && (
                          <span className="block truncate text-[13px] text-white/60">{app.noticePeriod} notice</span>
                        )}
                      </span>

                      {/* CTC */}
                      <span className="hidden min-w-0 truncate text-sm tabular-nums text-white/90 md:block">
                        {app.cctc || app.ectc ? (
                          <>
                            {app.cctc || "—"}
                            <span className="px-1.5 text-white/40">→</span>
                            <span className="font-medium text-white">{app.ectc || "—"}</span>
                          </>
                        ) : (
                          "—"
                        )}
                      </span>

                      {/* Applied */}
                      <span className="hidden text-sm md:block">
                        <span className="block text-white/90">{formatDay(applied)}</span>
                        <span className="block text-[13px] text-white/60">{formatTime(applied)}</span>
                      </span>

                      {/* View affordance */}
                      <span className="flex items-center justify-end gap-2">
                        {app.resumeUrl && (
                          <FileText size={16} aria-label="Has resume" className="hidden text-[#a7ebf2]/80 sm:block" />
                        )}
                        <span className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-[13px] font-medium text-white/85 transition-colors duration-150 group-hover:border-[#a7ebf2]/50 group-hover:text-white">
                          View
                          <ChevronRight size={14} aria-hidden className="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                        </span>
                      </span>

                      {/* Mobile meta line */}
                      <span className="col-span-2 flex flex-wrap gap-x-3 gap-y-1 pl-12 text-[13px] text-white/65 md:hidden">
                        {app.experience && <span>{app.experience}</span>}
                        {(app.cctc || app.ectc) && (
                          <span className="tabular-nums">
                            {app.cctc || "—"} → {app.ectc || "—"}
                          </span>
                        )}
                        <span>
                          {formatDay(applied)}, {formatTime(applied)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Panel>

          <div className="mt-5">
            <Pagination page={currentPage} totalPages={totalPages} onChange={setCurrentPage} />
          </div>
        </>
      )}

      {viewing && (
        <ApplicationDrawer
          app={viewing}
          position={viewingIndex + 1}
          total={filtered.length}
          onPrev={viewingIndex > 0 ? () => setViewingId(filtered[viewingIndex - 1]._id) : undefined}
          onNext={viewingIndex < filtered.length - 1 ? () => setViewingId(filtered[viewingIndex + 1]._id) : undefined}
          onClose={closePanel}
        />
      )}
    </div>
  );
}

/* ---------- detail drawer ---------- */

function Fact({ label, value, emphasis }: { label: string; value?: ReactNode; emphasis?: boolean }) {
  return (
    <div className="rounded-lg bg-white/[0.04] px-3.5 py-3 ring-1 ring-inset ring-white/[0.06]">
      <dt className="text-xs font-medium text-white/60">{label}</dt>
      <dd className={`mt-1 break-words text-[15px] tabular-nums ${emphasis ? "font-semibold text-white" : "text-white/90"}`}>
        {value || <span className="text-white/40">Not provided</span>}
      </dd>
    </div>
  );
}

function ApplicationDrawer({
  app,
  position,
  total,
  onPrev,
  onNext,
  onClose,
}: {
  app: JobApplication;
  position: number;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}) {
  const [shown, setShown] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const applied = new Date(app.createdAt);

  // Enter animation, focus management, scroll lock.
  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => setShown(true));
    closeRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  // Keyboard: Esc closes, ←/→ switch applicant (unless typing in a field).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
        return;
      }
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, onPrev, onNext]);

  const navBtn = `flex h-9 w-9 items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent ${focusRing}`;

  return createPortal(
    <div className="fixed inset-0 z-[1000]" role="presentation">
      {/* Backdrop */}
      <div
        aria-hidden
        onMouseDown={onClose}
        className={`absolute inset-0 bg-black/60 backdrop-blur-[2px] transition-opacity duration-200 motion-reduce:transition-none ${
          shown ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Panel */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-title"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[1180px] flex-col border-l border-white/10 bg-[#0b1422] shadow-2xl shadow-black/50 transition-transform duration-[250ms] ease-out motion-reduce:transition-none ${
          shown ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Top bar */}
        <header className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 sm:px-6">
          <div className="flex items-center gap-1">
            <button type="button" onClick={onPrev} disabled={!onPrev} aria-label="Previous application" className={navBtn}>
              <ChevronLeft size={18} />
            </button>
            <button type="button" onClick={onNext} disabled={!onNext} aria-label="Next application" className={navBtn}>
              <ChevronRight size={18} />
            </button>
            <span className="ml-1 text-sm tabular-nums text-white/60">
              {position} of {total}
            </span>
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close application" className={navBtn}>
            <X size={18} />
          </button>
        </header>

        {/* Candidate header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-5 sm:px-6">
          <div className="flex min-w-0 items-center gap-4">
            <Avatar name={app.fullName} size="lg" />
            <div className="min-w-0">
              <h2 id="application-title" className="truncate text-xl font-semibold tracking-tight text-white">
                {app.fullName}
              </h2>
              <p className="mt-0.5 text-sm text-white/65">
                {appliedLabel(applied)}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {app.email && (
              <a href={`mailto:${app.email}`} className={`bw-btn-primary h-9 ${focusRing}`}>
                <Mail size={15} aria-hidden /> Email
              </a>
            )}
            {app.mobileNumber && (
              <a href={`tel:${app.mobileNumber}`} className={`bw-btn-ghost h-9 border border-white/15 ${focusRing}`}>
                <Phone size={15} aria-hidden /> Call
              </a>
            )}
            {app.resumeUrl && (
              <a
                href={app.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`bw-btn-ghost h-9 border border-white/15 ${focusRing}`}
              >
                <ExternalLink size={15} aria-hidden /> Open resume
              </a>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
          {/* Details */}
          <aside className="shrink-0 space-y-6 border-white/10 px-4 py-5 sm:px-6 lg:w-[360px] lg:overflow-y-auto lg:border-r">
            <section aria-labelledby="contact-h">
              <h3 id="contact-h" className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-white/60">
                Contact
              </h3>
              <ul className="space-y-1">
                <li>
                  <a
                    href={`mailto:${app.email}`}
                    className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm text-[#a7ebf2] hover:bg-white/[0.05] ${focusRing}`}
                  >
                    <Mail size={16} aria-hidden className="shrink-0 text-white/50" />
                    <span className="break-all">{app.email || "—"}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${app.mobileNumber}`}
                    className={`flex items-center gap-3 rounded-lg px-2 py-2 text-sm tabular-nums text-white/90 hover:bg-white/[0.05] ${focusRing}`}
                  >
                    <Phone size={16} aria-hidden className="shrink-0 text-white/50" />
                    {app.mobileNumber || "—"}
                  </a>
                </li>
              </ul>
            </section>

            <section aria-labelledby="profile-h">
              <h3 id="profile-h" className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-white/60">
                Profile
              </h3>
              <dl className="grid grid-cols-2 gap-2">
                <Fact label="Experience" value={app.experience} />
                <Fact label="Notice period" value={app.noticePeriod} />
                <Fact label="Current CTC" value={app.cctc} />
                <Fact label="Expected CTC" value={app.ectc} emphasis />
              </dl>
            </section>

            <section aria-labelledby="note-h">
              <h3 id="note-h" className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-white/60">
                Note from candidate
              </h3>
              {app.coverLetter ? (
                <p className="whitespace-pre-wrap break-words rounded-lg border-l-2 border-[#a7ebf2]/50 bg-white/[0.03] px-4 py-3 text-[15px] leading-relaxed text-white/85">
                  {app.coverLetter}
                </p>
              ) : (
                <p className="text-sm text-white/50">The candidate didn’t add a note.</p>
              )}
            </section>

            <p className="text-[13px] text-white/50">
              Received {applied.toLocaleString(undefined, { dateStyle: "full", timeStyle: "short" })}
            </p>
          </aside>

          {/* Resume */}
          <section aria-label="Resume" className="flex min-h-[70vh] flex-1 flex-col bg-black/20 p-3 sm:p-4 lg:min-h-0">
            {canPreview(app.resumeUrl) ? (
              <iframe
                key={app._id}
                src={app.resumeUrl}
                title={`Resume of ${app.fullName}`}
                className="h-full min-h-[60vh] w-full flex-1 rounded-lg bg-white lg:min-h-0"
              />
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-white/15 px-6 text-center">
                <FileText size={32} aria-hidden className="text-white/35" />
                {app.resumeUrl ? (
                  <>
                    <p className="text-[15px] font-medium text-white/85">This resume can’t be previewed here</p>
                    <p className="max-w-sm text-sm text-white/60">
                      It was uploaded before in-page previews were supported. Open it in a new tab to download it.
                    </p>
                    <a
                      href={app.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`bw-btn-primary mt-1 ${focusRing}`}
                    >
                      <ExternalLink size={15} aria-hidden /> Open resume
                    </a>
                  </>
                ) : (
                  <p className="text-[15px] text-white/70">No resume was attached to this application.</p>
                )}
              </div>
            )}
          </section>
        </div>
      </section>
    </div>,
    document.body,
  );
}
