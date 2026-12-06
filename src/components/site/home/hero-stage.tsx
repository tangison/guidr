"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export function HeroStage() {
  const heroRef = React.useRef<HTMLElement>(null);
  const pointerFrame = React.useRef<number | null>(null);

  useGSAP(
    () => {
      const el = heroRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        // Initial entrance choreography
        gsap.fromTo(
          el.querySelectorAll("[data-hero-reveal]"),
          { y: 24, opacity: 0.99 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.08,
            ease: "power3.out",
          }
        );

        // Plane 1: Far desert horizon image (slowest depth drift)
        const bg = el.querySelector("[data-hero-bg]");
        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.12, yPercent: 0 },
            {
              scale: 1.03,
              yPercent: 11,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // Plane 2: Atmospheric dune ridge mist veil (counter-drift + opacity dissolve)
        const mist = el.querySelector("[data-hero-mist]");
        if (mist) {
          gsap.fromTo(
            mist,
            { yPercent: 0, opacity: 0.85 },
            {
              yPercent: -10,
              opacity: 0.35,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // Plane 3: Subject editorial typography rising between depth planes
        const subject = el.querySelector("[data-hero-subject]");
        if (subject) {
          gsap.fromTo(
            subject,
            { yPercent: 0, opacity: 1 },
            {
              yPercent: -16,
              opacity: 0.25,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        // Plane 4: Foreground dune ridge horizon cut & subtle card anchor (fastest parallax)
        const fg = el.querySelector("[data-hero-fg]");
        if (fg) {
          gsap.fromTo(
            fg,
            { yPercent: 0 },
            {
              yPercent: -24,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top top",
                end: "bottom top",
                scrub: 0.6,
              },
            }
          );
        }

        return () => mm.revert();
      });
    },
    { scope: heroRef }
  );

  // Subtle pointer depth across planes on non-touch desktop
  React.useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const bg = el.querySelector<HTMLElement>("[data-hero-bg]");
    const subject = el.querySelector<HTMLElement>("[data-hero-subject]");
    if (!bg || !subject) return;

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      if (pointerFrame.current) cancelAnimationFrame(pointerFrame.current);
      pointerFrame.current = requestAnimationFrame(() => {
        gsap.to(bg, {
          x: nx * -16,
          duration: 0.85,
          ease: "power2.out",
          overwrite: "auto",
        });
        gsap.to(subject, {
          x: nx * 8,
          y: ny * 4,
          duration: 0.85,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    };

    el.addEventListener("mousemove", handleMove);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      if (pointerFrame.current) cancelAnimationFrame(pointerFrame.current);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="grain relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#08080A] px-6 py-32 text-center text-[#F6F4EF] md:py-44"
    >
      {/* Plane 1: Far photographic Namib horizon plate */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          data-hero-bg
          src="/images/generated/hero_namib_horizon_1796493923975.jpg"
          alt="Sunlit razor ridge of a towering Namib sand dune overlooking silver Atlantic mist."
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-88 contrast-110 will-change-transform"
        />
        <div
          data-hero-mist
          className="absolute inset-0 will-change-transform"
          style={{
            background:
              "radial-gradient(ellipse 78% 64% at 50% 45%, rgba(8,8,10,0.34) 0%, rgba(8,8,10,0.72) 62%, rgba(8,8,10,0.96) 100%)",
          }}
        />
      </div>

      {/* Plane 3: Primary subject editorial typography */}
      <div
        data-hero-subject
        className="relative z-10 mx-auto w-full max-w-6xl will-change-transform"
      >
        <h1
          data-hero-reveal
          className="font-display mx-auto max-w-4xl text-[clamp(3rem,6vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.035em] text-[#F6F4EF]"
        >
          Namibia, guided without the middleman.
        </h1>

        <p
          data-hero-reveal
          className="mx-auto mt-6 max-w-xl text-body text-[#F6F4EF]/85"
        >
          Direct bookings with local boat captains, desert trackers, and bush pilots at published Namibian dollar rates.
        </p>

        <div data-hero-reveal className="mt-9 flex justify-center">
          <Link href="/planner" className="btn btn-white btn-lg">
            Plan your itinerary
            <ArrowRight size={17} weight="bold" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Plane 4: Foreground sculpted dune silhouette crest anchoring hero bottom */}
      <div
        data-hero-fg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-6 z-20 h-28 md:h-36 will-change-transform"
      >
        <svg
          viewBox="0 0 1440 140"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <path
            d="M0,96 C320,28 620,126 980,46 C1180,4 1340,40 1440,68 L1440,140 L0,140 Z"
            fill="#08080A"
          />
        </svg>
      </div>
    </section>
  );
}
