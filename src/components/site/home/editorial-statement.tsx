"use client";

import * as React from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

function ScrubWords({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-scrub-word
          className="inline-block mr-[0.26em]"
        >
          {word}
        </span>
      ))}
    </>
  );
}

export function EditorialStatement() {
  const sectionRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const words = el.querySelectorAll<HTMLElement>("[data-scrub-word]");
      const pills = el.querySelectorAll<HTMLElement>("[data-inline-pill]");
      if (!words.length) return;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 56%",
              scrub: 0.5,
            },
          }
        );

        if (pills.length) {
          gsap.fromTo(
            pills,
            { scale: 0.72, opacity: 0.35, y: 8 },
            {
              scale: 1,
              opacity: 1,
              y: 0,
              ease: "none",
              stagger: 0.16,
              scrollTrigger: {
                trigger: el,
                start: "top 75%",
                end: "bottom 58%",
                scrub: 0.6,
              },
            }
          );
        }

        return () => mm.revert();
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Direct booking editorial statement"
      className="relative bg-[#08080A] px-6 py-32 text-[#F6F4EF] md:py-44"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-heading font-semibold leading-[1.2] text-[#F6F4EF]">
          <ScrubWords text="Namibia rewards travellers who step past" />
          <span
            data-inline-pill
            role="img"
            aria-label="Hot air balloon drifting over sunlit red star dunes of Sossusvlei"
            className="inline-image"
            style={{
              backgroundImage:
                "url(/images/generated/exp_sossusvlei_balloon_1796495224955.jpg)",
            }}
          />
          <ScrubWords text="generic tour warehouses and speak directly" />
          <span
            data-inline-pill
            role="img"
            aria-label="Sea kayaks paddling past Cape fur seals in calm Pelican Point waters"
            className="inline-image"
            style={{
              backgroundImage:
                "url(/images/generated/exp_pelican_kayaking_1796495223444.jpg)",
            }}
          />
          <ScrubWords text="with the boat captains, dune guides, and trackers" />
          <span
            data-inline-pill
            role="img"
            aria-label="Wild elephant and giraffes reflected in a golden-hour Etosha waterhole"
            className="inline-image"
            style={{
              backgroundImage:
                "url(/images/generated/exp_etosha_wildlife_1796495223180.jpg)",
            }}
          />
          <ScrubWords text="who actually run the route." />
        </h2>
      </div>
    </section>
  );
}
