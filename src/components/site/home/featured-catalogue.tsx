"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { ExperienceCard } from "@/components/site/experience-card";
import type { ExperienceWithRelations } from "@/lib/data";
import { cn } from "@/lib/utils";

const FILTERS = [
  { key: "all", label: "All featured" },
  { key: "coast", label: "Coast" },
  { key: "desert", label: "Desert" },
  { key: "wildlife", label: "Wildlife" },
  { key: "flights", label: "Scenic flights" },
  { key: "stargazing", label: "Stargazing" },
];

export function FeaturedCatalogue({
  experiences,
}: {
  experiences: ExperienceWithRelations[];
}) {
  const [filter, setFilter] = React.useState("all");

  const visible = React.useMemo(() => {
    if (filter === "all") return experiences.slice(0, 6);
    return experiences
      .filter((e) => {
        try {
          const cats = JSON.parse(e.categories) as string[];
          return cats.includes(filter);
        } catch {
          return false;
        }
      })
      .slice(0, 6);
  }, [experiences, filter]);

  return (
    <section
      aria-labelledby="top-experiences"
      className="bg-paper px-6 py-32 text-ink md:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="top-experiences"
              className="font-display max-w-2xl text-heading font-semibold text-ink"
            >
              Launch departures ready to book.
            </h2>
            <p className="mt-4 max-w-[54ch] text-body text-ink-700">
              Every tour shows its operator&apos;s published N$ rate, duration,
              group ceiling, and exact cancellation terms upfront.
            </p>
          </div>
          <Link href="/experiences" className="btn btn-primary btn-md self-start lg:self-auto">
            Browse all 16 experiences
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Connected segmented filter tabs */}
        <div className="mt-10">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-2xl border border-line bg-surface p-1"
            role="tablist"
            aria-label="Filter featured experiences"
          >
            {FILTERS.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "h-9 rounded-xl px-4 text-meta font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange",
                    active
                      ? "bg-ink text-paper"
                      : "text-ink-700 hover:text-ink"
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gapless Bento grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 grid-flow-dense">
          {visible.map((exp, i) => {
            const isHeroTile = filter === "all" && i === 0;
            return (
              <div
                key={exp.id}
                className={cn(
                  "h-full",
                  isHeroTile && "sm:col-span-2 lg:row-span-2"
                )}
              >
                <ExperienceCard experience={exp} feature={isHeroTile} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
