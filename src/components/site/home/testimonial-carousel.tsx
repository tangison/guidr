"use client";

import * as React from "react";
import { ArrowLeft, ArrowRight, Quotes } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const DISPATCHES = [
  {
    quote:
      "We sent one message on Tuesday afternoon for Pelican Point kayaking and had mooring coordinates back from the guide himself within ninety minutes.",
    author: "Anika van der Merwe",
    context: "Cape Town · Walvis Bay and Swakopmund route",
    image: "/images/generated/exp_pelican_kayaking_1796495223444.jpg",
    alt: "Sea kayaks paddling alongside wild Cape fur seals in calm Pelican Point waters.",
  },
  {
    quote:
      "Every Namibian dollar figure on Guidr matched the skipper's printed chalkboard rate at the jetty, with zero checkout padding or hidden fees.",
    author: "Jonas Lindqvist",
    context: "Stockholm · 7-day coast-to-Etosha self-drive",
    image: "/images/generated/exp_etosha_wildlife_1796495223180.jpg",
    alt: "Elephant and giraffes beside an Etosha National Park waterhole at golden sunset.",
  },
  {
    quote:
      "Tracking desert elephants along the dry Aba-Huab riverbed with a Damaraland guide who knew every matriarch by scar was worth the entire flight south.",
    author: "Theresa Klinkenberg",
    context: "Zurich · Damaraland and Spitzkoppe circuit",
    image: "/images/generated/pinned_damaraland_track_1796493925747.jpg",
    alt: "Open-top expedition 4x4 parked along a rocky Damaraland riverbed.",
  },
  {
    quote:
      "Offline access saved our morning when reception vanished past Solitaire, so our Sossusvlei gate voucher and meeting pin opened cleanly from cache.",
    author: "Marcus Boateng",
    context: "London · Sossusvlei sunrise balloon and Deadvlei",
    image: "/images/generated/exp_kolmanskop_rockart_1796495224917.jpg",
    alt: "Golden desert sand banked inside a sunlit abandoned historic house at Kolmanskop.",
  },
];

export function TestimonialCarousel() {
  const [index, setIndex] = React.useState(0);
  const quoteRef = React.useRef<HTMLDivElement>(null);
  const sectionRef = React.useRef<HTMLElement>(null);
  const current = DISPATCHES[index];

  const prev = () =>
    setIndex((i) => (i - 1 + DISPATCHES.length) % DISPATCHES.length);
  const next = () => setIndex((i) => (i + 1) % DISPATCHES.length);

  useGSAP(
    () => {
      const target = quoteRef.current;
      if (!target) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          target,
          { opacity: 0.4, y: 10 },
          { opacity: 1, y: 0, duration: 0.42, ease: "power2.out" }
        );
      });
    },
    { dependencies: [index], scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Traveller field dispatches"
      className="border-t border-white/10 bg-[#08080A] px-6 py-32 text-[#F6F4EF] md:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div
          ref={quoteRef}
          className="grid items-center gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-16"
        >
          <div className="group relative aspect-square overflow-hidden rounded-3xl border border-white/12 bg-[#111115]">
            <img
              src={current.image}
              alt={current.alt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <Quotes
                size={32}
                weight="fill"
                className="text-[#FF661A]"
                aria-hidden="true"
              />
              <blockquote className="font-display mt-6 text-heading font-medium text-[#F6F4EF]">
                “{current.quote}”
              </blockquote>
            </div>

            <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-body font-semibold text-[#F6F4EF]">
                  {current.author}
                </p>
                <p className="mt-0.5 text-meta text-[#F6F4EF]/65">
                  {current.context}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous traveller note"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F4EF] hover:bg-[#F6F4EF] hover:text-[#08080A] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF661A]"
                >
                  <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next traveller note"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F4EF] hover:bg-[#F6F4EF] hover:text-[#08080A] transition-colors focus-visible:outline-2 focus-visible:outline-[#FF661A]"
                >
                  <ArrowRight size={16} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
