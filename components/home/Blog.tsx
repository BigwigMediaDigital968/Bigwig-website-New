"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { m as motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PillLink, Reveal, fadeUp, focusRing, inView, stagger } from "../ui";

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  author: string;
  coverImage: string;
  datePublished: string;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Blog() {
  const [loading, setLoading] = useState(true);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE}/viewblog`);
        const data: BlogPost[] = await res.json();
        setBlogs(
          data
            .sort((a, b) => new Date(b.datePublished).getTime() - new Date(a.datePublished).getTime())
            .slice(0, 4),
        );
      } catch (error) {
        console.error("Error fetching blogs:", error);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const [featured, ...rest] = blogs;

  return (
    <section className="px-2 py-4 md:px-3 md:py-6">
      <div className="rounded-[32px] bg-[var(--surface)] py-10">
        <div className="wrap">
          <motion.div
            {...inView}
            variants={stagger(0.1)}
            className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-12"
          >
            <div>
              <motion.p variants={fadeUp} className="text-[0.95rem] font-medium text-[var(--link)]">
                Our blog
              </motion.p>
              <motion.h2
                variants={fadeUp}
                className="mt-2 max-w-4xl text-[clamp(1.9rem,3.5vw,3rem)] font-bold leading-[1.05] tracking-[-0.045em] [text-wrap:balance]"
              >
                Insights that Inspire{" "}
                <span className="[box-decoration-break:clone] bg-[linear-gradient(transparent_68%,var(--cyan)_68%,var(--cyan)_92%,transparent_92%)] px-1 -mx-1 [-webkit-box-decoration-break:clone]">
                  Smarter Decisions
                </span>
              </motion.h2>
            </div>
            <motion.div variants={fadeUp} className="flex-none">
              <PillLink href="/blogs" tone="ink">
                View all articles
              </PillLink>
            </motion.div>
          </motion.div>

          <div className="mt-7 md:mt-8">
            {loading ? (
              <div className="grid gap-6 lg:grid-cols-12" aria-busy="true" aria-label="Loading articles">
                <div className="aspect-[16/12] animate-pulse rounded-[24px] bg-[var(--paper)] lg:col-span-7" />
                <div className="space-y-3 lg:col-span-5">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-28 animate-pulse rounded-[20px] bg-[var(--paper)]" />
                  ))}
                </div>
              </div>
            ) : !featured ? (
              <p className="rounded-[24px] bg-[var(--paper)] p-10 text-center text-[var(--muted)]">
                No articles to show right now.{" "}
                <Link href="/blogs" className="font-semibold text-[var(--link)] underline underline-offset-4">
                  Browse the blog
                </Link>
              </p>
            ) : (
              <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
                {/* the lead story: one big card */}
                <Reveal y={0} className="lg:col-span-6">
                  <Link
                    href={`/blogs/${featured.slug}`}
                    className={`group flex h-full flex-col rounded-[28px] bg-[var(--paper)] p-3 transition-shadow duration-300 hover:shadow-[0_24px_50px_-26px_rgba(1,28,64,0.4)] motion-reduce:transition-none ${focusRing}`}
                  >
                    <div className="relative overflow-hidden rounded-[20px]">
                      <img
                        src={featured.coverImage}
                        alt=""
                        loading="lazy"
                        width={1600}
                        height={900}
                        className="block h-auto w-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03] motion-reduce:transition-none"
                      />
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--ink)] px-3 py-1 text-[0.75rem] font-semibold text-white">
                        Latest
                      </span>
                    </div>
                    <div className="flex flex-1 items-end justify-between gap-4 px-3 pb-2 pt-4">
                      <div>
                        <p className="text-sm text-[var(--muted)]">
                          {featured.author} ·{" "}
                          <time dateTime={featured.datePublished}>{formatDate(featured.datePublished)}</time>
                        </p>
                        <h3 className="mt-1.5 text-[1.375rem] font-bold leading-[1.12] tracking-[-0.03em] line-clamp-2 md:text-[1.625rem]">
                          {featured.title}
                        </h3>
                      </div>
                      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-[var(--ink)] text-white transition-[transform,background-color,color] duration-300 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:bg-[var(--cyan)] group-hover:text-[var(--ink)] motion-reduce:transition-none">
                        <ArrowUpRight className="h-5 w-5" aria-hidden />
                        <span className="sr-only">Read article</span>
                      </span>
                    </div>
                  </Link>
                </Reveal>

                {/* the next stories: a quiet stack */}
                <motion.ul {...inView} variants={stagger(0.12, 0.2)} className="flex flex-col gap-3 lg:col-span-6">
                  {rest.map((post, i) => (
                    <motion.li variants={fadeUp} key={post._id} className="flex-1">
                      <Link
                        href={`/blogs/${post.slug}`}
                        className={`group flex h-full items-center gap-4 rounded-[24px] bg-[var(--paper)] p-3 transition-[background-color,box-shadow] duration-300 hover:bg-[#dbf4f7] motion-reduce:transition-none ${focusRing}`}
                      >
                        <div className="w-32 shrink-0 self-center overflow-hidden rounded-[16px] sm:w-44">
                          <img
                            src={post.coverImage}
                            alt=""
                            loading="lazy"
                            width={640}
                            height={360}
                            className="block h-auto w-full transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-105 motion-reduce:transition-none"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[0.8125rem] text-[var(--muted)]">
                            <span className="font-semibold tabular-nums text-[var(--link)]">{String(i + 2).padStart(2, "0")}</span>
                            {" · "}
                            <time dateTime={post.datePublished}>{formatDate(post.datePublished)}</time>
                          </p>
                          <h3 className="mt-1 text-[1.0625rem] font-bold leading-[1.2] tracking-[-0.015em] line-clamp-3 md:text-[1.1875rem]">
                            {post.title}
                          </h3>
                        </div>
                        <span className="mr-1 hidden h-9 w-9 flex-none items-center justify-center rounded-full bg-white text-[var(--ink)] transition-[transform,background-color] duration-300 ease-[var(--ease-out)] group-hover:rotate-45 group-hover:bg-[var(--cyan)] motion-reduce:transition-none sm:flex">
                          <ArrowUpRight className="h-4 w-4" aria-hidden />
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
