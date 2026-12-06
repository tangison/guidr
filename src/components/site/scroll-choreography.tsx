"use client";

import * as React from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/**
 * Architectural clip-path wipe reveal for editorial photography frames.
 * Only animates clip-path and inner image scale/opacity via GSAP ScrollTrigger.
 */
export function ScrollRevealClip({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          el,
          {
            clipPath: "inset(10% 0% 0% 0% round 1.25rem)",
            opacity: 0.4,
            y: 22,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 1.25rem)",
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              toggleActions: "play none none none",
            },
          }
        );
        return () => mm.revert();
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Scroll-linked vertical depth scrub for full-bleed hero and editorial plates.
 * Applies differential yPercent movement purely on transform inside overflow-hidden containers.
 */
export function ScrollParallaxFrame({
  children,
  className = "",
  distance = 10,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const target = el.firstElementChild as HTMLElement | null;
      if (!target) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          target,
          { scale: 1.09, yPercent: -distance * 0.45 },
          {
            scale: 1.02,
            yPercent: distance * 0.65,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
        return () => mm.revert();
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}

/**
 * Calibrated spatial stagger entrance for card grids, feature steps, and lists.
 * Targets direct child items with [data-scroll-item] or direct children.
 */
export function ScrollStaggerGrid({
  children,
  className = "",
  stagger = 0.07,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const explicit = el.querySelectorAll<HTMLElement>("[data-scroll-item]");
      const items = explicit.length
        ? Array.from(explicit)
        : (Array.from(el.children) as HTMLElement[]);
      if (!items.length) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          items,
          { y: 26, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
        return () => mm.revert();
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Opposing split-editorial reveal for alternating destination spreads and narrative bands.
 */
export function ScrollSplitBand({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const cols = Array.from(el.children) as HTMLElement[];
      if (cols.length < 2) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          cols[0],
          { x: -20, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );
        gsap.fromTo(
          cols[1],
          { x: 20, opacity: 0.3 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              toggleActions: "play none none none",
            },
          }
        );
        return () => mm.revert();
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
