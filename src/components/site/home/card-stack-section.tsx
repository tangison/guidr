"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react";
import { gsap, useGSAP, ScrollTrigger } from "@/lib/gsap";

const STACK_CARDS = [
  {
    region: "Walvis Bay",
    title: "Pelican Point and Lagoon Catamaran",
    description:
      "Depart before the Atlantic wind picks up alongside bottlenose dolphins, Cape fur seals, and fresh lagoon oysters.",
    href: "/experiences/walvis-bay-dolphin-and-seal-catamaran",
    image: "/images/generated/bento_walvis_lagoon_1796493924304.jpg",
    alt: "Catamaran gliding across glassy Walvis Bay lagoon beside breaching dolphins.",
    rate: "From N$ 600",
  },
  {
    region: "Sossusvlei",
    title: "Sunrise Balloon Flight Over Star Dunes",
    description:
      "Drift silently over apricot desert ridges at first light before touching down for breakfast under a camelthorn.",
    href: "/experiences/sossusvlei-sunrise-balloon-flight",
    image: "/images/generated/exp_sossusvlei_balloon_1796495224955.jpg",
    alt: "Hot air balloon floating over sweeping apricot-red star dunes of Sossusvlei at dawn.",
    rate: "From N$ 9,920",
  },
  {
    region: "Etosha",
    title: "Etosha Waterhole Wildlife Day",
    description:
      "Spend a full day at open limestone waterholes tracking elephants, giraffes, lions, and black rhino.",
    href: "/experiences/etosha-waterhole-safari",
    image: "/images/generated/exp_etosha_wildlife_1796495223180.jpg",
    alt: "Wild African elephant and giraffes drinking beside a reflective Etosha salt pan waterhole at sunset.",
    rate: "From N$ 2,200",
  },
  {
    region: "Spitzkoppe",
    title: "Granite Arch Dark-Sky Camp",
    description:
      "Telescopes beneath dark desert skies framed by illuminated red granite arches.",
    href: "/experiences/spitzkoppe-stargazing-camp",
    image: "/images/generated/pinned_spitzkoppe_cosmos_1796493925846.jpg",
    alt: "Spitzkoppe granite arch lit warmly beneath the Milky Way.",
    rate: "From N$ 1,400",
  },
];

export function CardStackSection() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const stage = stageRef.current;
      if (!section || !stage) return;

      const cards = gsap.utils.toArray<HTMLElement>(
        stage.querySelectorAll("[data-stack-card]")
      );
      if (cards.length < 2) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.set(cards, { position: "absolute", inset: 0 });
          gsap.set(cards.slice(1), { yPercent: 108, scale: 0.96 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: `+=${(cards.length - 1) * 850}`,
              pin: true,
              scrub: 0.65,
              anticipatePin: 1,
            },
          });

          cards.forEach((card, i) => {
            if (i === 0) return;
            const prev = cards[i - 1];
            tl.to(
              prev,
              {
                scale: 0.92,
                opacity: 0.35,
                yPercent: -4,
                duration: 1,
                ease: "none",
              },
              i - 1
            ).to(
              card,
              {
                yPercent: 0,
                scale: 1,
                duration: 1,
                ease: "none",
              },
              i - 1
            );
          });

          return () => {
            ScrollTrigger.getAll().forEach((st) => {
              if (st.trigger === section) st.kill();
            });
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="stack-heading"
      className="relative bg-[#0C0C10] px-6 py-28 text-[#F6F4EF] lg:py-32"
    >
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-10 max-w-2xl">
          <h2
            id="stack-heading"
            className="font-display text-heading font-semibold text-[#F6F4EF]"
          >
            Four signature routes across Namibia.
          </h2>
          <p className="mt-3 max-w-[48ch] text-body text-[#F6F4EF]/75">
            Scroll through coastal lagoon cruises, clay pan climbs, canyon drives, and night-sky camps.
          </p>
        </div>

        <div
          ref={stageRef}
          className="relative flex flex-col gap-6 lg:block lg:h-[540px] lg:overflow-hidden"
        >
          {STACK_CARDS.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              data-stack-card
              className="group relative grid overflow-hidden rounded-3xl border border-white/14 bg-[#141419] lg:h-full lg:grid-cols-[1.15fr_0.85fr] focus-visible:outline-2 focus-visible:outline-orange"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full">
                <img
                  src={card.image}
                  alt={card.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#08080A]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#141419]/85" />
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-10 lg:p-12">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-meta font-medium text-[#FF661A]">
                    {card.region}
                  </span>
                  <span className="text-meta font-semibold text-[#F6F4EF]/85 tabular">
                    {card.rate}
                  </span>
                </div>

                <div className="my-6">
                  <h3 className="font-display text-heading font-semibold text-[#F6F4EF]">
                    {card.title}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-body text-[#F6F4EF]/78">
                    {card.description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-meta font-semibold text-[#F6F4EF]">
                    Inspect full departure details
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F6F4EF] text-[#08080A] transition-transform duration-300 group-hover:scale-110">
                    <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
