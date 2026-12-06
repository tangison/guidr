"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export function BentoArchive() {
  const sectionRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const cards = el.querySelectorAll<HTMLElement>("[data-bento-card]");
      if (!cards.length) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          cards,
          { y: 32, scale: 0.97 },
          {
            y: 0,
            scale: 1,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );

        return () => mm.revert();
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="bento-heading"
      className="bg-[#0F0F13] px-6 py-32 text-[#F6F4EF] md:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-14 max-w-2xl">
          <h2
            id="bento-heading"
            className="font-display text-heading font-semibold text-[#F6F4EF]"
          >
            Honest rates straight from the jetty.
          </h2>
          <p className="mt-4 max-w-[54ch] text-body text-[#F6F4EF]/78">
            Every departure lists the outfitter&apos;s own published Namibian dollar rate, pickup point, and cancellation rule before you send a request.
          </p>
        </div>

        {/* Mathematically verified 4x3 = 12-cell gapless Bento Grid (5 cards: 4 + 2 + 1 + 1 + 4 = 12) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[290px] grid-flow-dense">
          {/* Card 1: 2x2 (4 cells) */}
          <Link
            data-bento-card
            href="/experiences/walvis-bay-dolphin-and-seal-catamaran"
            className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#16161B] p-7 md:col-span-2 lg:col-span-2 lg:row-span-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <img
              src="/images/generated/bento_walvis_lagoon_1796493924304.jpg"
              alt="Expedition catamaran sailing across glassy slate water with Atlantic dolphins at Walvis Bay."
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="scrim absolute inset-0" />
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                  Coastal cruises and desert tracks
                </h3>
                <p className="mt-2 max-w-[44ch] text-meta text-[#F6F4EF]/82">
                  Dawn dolphin catamarans at Walvis Bay, hot-air balloons over Sossusvlei, and stargazing camps under Spitzkoppe granite.
                </p>
              </div>
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6F4EF] text-[#08080A] transition-transform duration-300 group-hover:scale-110">
                <ArrowUpRight size={18} weight="bold" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 2: 2x1 (2 cells) */}
          <Link
            data-bento-card
            href="/experiences?sort=price-asc"
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#16161B] p-7 md:col-span-2 lg:col-span-2 lg:row-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <img
              src="/images/generated/exp_sossusvlei_balloon_1796495224955.jpg"
              alt="Hot air balloon drifting silently over red star dunes at Sossusvlei at first light."
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="scrim absolute inset-0" />
            <div className="relative z-10 flex items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                  Zero checkout markups
                </h3>
                <p className="mt-1.5 max-w-[46ch] text-meta text-[#F6F4EF]/82">
                  Every listing mirrors the outfitter&apos;s published Namibian dollar rate.
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-[#08080A]/60 text-[#F6F4EF] backdrop-blur-md transition-colors group-hover:bg-[#FF661A] group-hover:border-[#FF661A] group-hover:text-[#08080A]">
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Card 3: 1x1 (1 cell) */}
          <Link
            data-bento-card
            href="/destinations"
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#16161B] p-6 lg:col-span-1 lg:row-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <img
              src="/images/generated/bento_scenic_flight_1796493926333.jpg"
              alt="Overhead aerial geometry of ochre desert dunes meeting Atlantic surf."
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="scrim absolute inset-0" />
            <div className="relative z-10">
              <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                Mapped local regions
              </h3>
              <p className="mt-1 text-meta text-[#F6F4EF]/82">
                Seasons, drive times, and field notes.
              </p>
            </div>
          </Link>

          {/* Card 4: 1x1 (1 cell) */}
          <Link
            data-bento-card
            href="/how-it-works"
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-[#16161B] p-6 lg:col-span-1 lg:row-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            <img
              src="/images/generated/exp_pelican_kayaking_1796495223444.jpg"
              alt="Sea kayaks gliding past playful Cape fur seals in morning mist at Pelican Point."
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="scrim absolute inset-0" />
            <div className="relative z-10">
              <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                Direct WhatsApp replies
              </h3>
              <p className="mt-1 text-meta text-[#F6F4EF]/82">
                Answers from guides within 24 hours.
              </p>
            </div>
          </Link>

          {/* Card 5: 4x1 (4 cells) */}
          <div
            data-bento-card
            className="group relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-white/10 bg-[#16161B] p-7 md:col-span-2 lg:col-span-4 lg:row-span-1 lg:flex-row lg:items-center lg:px-10"
          >
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex -space-x-3">
                {[
                  {
                    src: "/images/generated/exp_etosha_wildlife_1796495223180.jpg",
                    alt: "African elephant and giraffes beside an Etosha salt pan waterhole at sunset",
                  },
                  {
                    src: "/images/generated/exp_fish_river_canyon_1796495223047.jpg",
                    alt: "Sunrise light grazing the cliffs of Fish River Canyon",
                  },
                  {
                    src: "/images/generated/exp_kolmanskop_rockart_1796495224917.jpg",
                    alt: "Sunlit Namib sand banked inside an abandoned Kolmanskop room",
                  },
                ].map((thumb) => (
                  <div
                    key={thumb.src}
                    className="h-14 w-14 overflow-hidden rounded-2xl border border-white/20 bg-[#08080A]"
                  >
                    <img
                      src={thumb.src}
                      alt={thumb.alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
              <div>
                <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                  Draft a multi-day route from live departures
                </h3>
                <p className="mt-1 text-meta text-[#F6F4EF]/75">
                  Our planner quotes only real catalogue listings and genuine operator rates.
                </p>
              </div>
            </div>
            <Link
              href="/planner"
              className="btn btn-accent btn-lg shrink-0 self-start lg:self-auto"
            >
              Open route planner
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
