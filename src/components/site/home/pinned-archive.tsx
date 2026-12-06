"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK, ScrollTrigger } from "@/lib/gsap";

const PLATES = [
  {
    src: "/images/generated/pinned_damaraland_track_1796493925747.jpg",
    alt: "Open-top olive 4x4 parked along a dry rocky Damaraland riverbed at golden hour.",
    title: "Published operator pricing",
    caption:
      "Every boat, 4x4, and desert walk displays the exact N$ rate published by the outfitter, never marked up for travellers.",
  },
  {
    src: "/images/generated/exp_pelican_kayaking_1796495223444.jpg",
    alt: "Expedition kayaks gliding alongside playful Cape fur seals off Pelican Point in morning mist.",
    title: "Direct WhatsApp confirmation",
    caption:
      "Requests go straight to the guide managing tomorrow's departure, with clear answers inside four daytime hours.",
  },
  {
    src: "/images/generated/bento_deadvlei_trees_1796493924496.jpg",
    alt: "Ancient blackened camelthorn silhouettes on the cracked clay pan of Deadvlei.",
    title: "Verified pickup coordinates",
    caption:
      "Every booking thread carries exact jetty or dune gate pins, group capacity limits, and cancellation rules up front.",
  },
  {
    src: "/images/generated/exp_swakopmund_dunes_atv_1796495224224.jpg",
    alt: "Riders crossing golden coastal Namib sand dunes along a single ridge trail near Swakopmund.",
    title: "Built for low-signal roads",
    caption:
      "Offline-ready itineraries and compact booking sheets ensure directions remain accessible miles past Swakopmund.",
  },
];

export function PinnedArchive() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const leftRef = React.useRef<HTMLDivElement>(null);
  const rightRef = React.useRef<HTMLDivElement>(null);
  const progressRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const left = leftRef.current;
      const right = rightRef.current;
      const bar = progressRef.current;
      if (!section || !left || !right) return;

      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const pinTrigger = ScrollTrigger.create({
            trigger: section,
            start: "top top+=96",
            end: () => `+=${Math.max(0, right.offsetHeight - left.offsetHeight)}`,
            pin: left,
            pinSpacing: false,
            anticipatePin: 1,
          });

          if (bar) {
            gsap.fromTo(
              bar,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: section,
                  start: "top top+=96",
                  end: () =>
                    `+=${Math.max(0, right.offsetHeight - left.offsetHeight)}`,
                  scrub: 0.3,
                },
              }
            );
          }

          right
            .querySelectorAll<HTMLElement>("[data-archive-plate]")
            .forEach((plate) => {
              gsap.fromTo(
                plate,
                { scale: 0.84, opacity: 0.55 },
                {
                  scale: 1,
                  opacity: 1,
                  ease: "none",
                  scrollTrigger: {
                    trigger: plate,
                    start: "top 94%",
                    end: "center 56%",
                    scrub: 0.5,
                  },
                }
              );

              gsap.fromTo(
                plate,
                { opacity: 1, filter: "brightness(1)" },
                {
                  opacity: 0.25,
                  filter: "brightness(0.65)",
                  ease: "none",
                  scrollTrigger: {
                    trigger: plate,
                    start: "top 14%",
                    end: "top -22%",
                    scrub: 0.5,
                  },
                }
              );
            });

          return () => {
            pinTrigger.kill();
          };
        }
      );

      mm.add("(max-width: 1023px) and " + MOTION_OK, () => {
        right
          .querySelectorAll<HTMLElement>("[data-archive-plate]")
          .forEach((plate) => {
            gsap.fromTo(
              plate,
              { scale: 0.88, opacity: 0.65 },
              {
                scale: 1,
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: plate,
                  start: "top 90%",
                  end: "center 58%",
                  scrub: 0.4,
                },
              }
            );
          });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="archive-heading"
      className="relative bg-[#08080A] px-6 py-32 text-[#F6F4EF] md:py-44"
    >
      <div className="mx-auto grid max-w-[1360px] gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
        {/* Pinned left editorial thesis */}
        <div ref={leftRef} className="lg:self-start">
          <h2
            id="archive-heading"
            className="font-display text-heading font-semibold text-[#F6F4EF]"
          >
            Designed around how local guides work.
          </h2>
          <p className="mt-5 max-w-[46ch] text-body text-[#F6F4EF]/78">
            In Namibia, the best wildlife trackers and marine captains run lean
            crews off WhatsApp rather than bloated booking warehouses. Guidr keeps
            pricing honest, terms plain, and every thread direct.
          </p>

          <div className="mt-8 hidden h-[2px] w-48 overflow-hidden rounded-full bg-white/12 lg:block">
            <div
              ref={progressRef}
              className="h-full w-full origin-left bg-[#FF661A]"
            />
          </div>

          <div className="mt-9">
            <Link href="/for-operators" className="btn btn-white btn-lg">
              Partner as an operator
              <ArrowRight size={17} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Scrolling gallery plates */}
        <div ref={rightRef} className="space-y-24 lg:space-y-32">
          {PLATES.map((plate) => (
            <figure
              key={plate.src}
              data-archive-plate
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#121216]"
            >
              <div className="relative aspect-[3/3.6] w-full overflow-hidden bg-[#18181E]">
                <img
                  src={plate.src}
                  alt={plate.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <figcaption className="p-7 sm:p-8">
                <h3 className="font-display text-body font-semibold text-[#F6F4EF]">
                  {plate.title}
                </h3>
                <p className="mt-2 max-w-[54ch] text-body text-[#F6F4EF]/75">
                  {plate.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
