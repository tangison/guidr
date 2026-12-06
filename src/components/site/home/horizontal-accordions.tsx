"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

const TERRITORIES = [
  {
    region: "Atlantic Coast",
    title: "Swakopmund and Walvis Bay",
    text: "Cold Benguela swells meet towering red dunes: morning dolphin catamarans, seal kayaking off Pelican Point, and dune fat-biking.",
    image: "/images/generated/exp_swakopmund_dunes_atv_1796495224224.jpg",
    alt: "Expedition quad bikes cresting wind-rippled coastal dunes beside Atlantic mist near Swakopmund.",
    href: "/destinations/walvis-bay",
  },
  {
    region: "Namib Naukluft",
    title: "Sossusvlei and Deadvlei",
    text: "Silent dawn balloon flights above apricot star dunes followed by guided walks across the white clay pan of Deadvlei.",
    image: "/images/generated/bento_deadvlei_trees_1796493924496.jpg",
    alt: "Blackened camelthorn trees against a towering sunlit red dune wall at Deadvlei.",
    href: "/destinations/sossusvlei",
  },
  {
    region: "Northern Basin",
    title: "Etosha and Damaraland",
    text: "Full-day waterhole drives and specialist desert-elephant tracking along ancient dry riverbeds in Damaraland.",
    image: "/images/generated/exp_etosha_wildlife_1796495223180.jpg",
    alt: "Bull elephant and giraffes reflected in a sunlit Etosha National Park waterhole.",
    href: "/destinations/etosha",
  },
  {
    region: "Granite and Canyon",
    title: "Spitzkoppe and Fish River",
    text: "Overnight dark-sky astronomy beneath towering inselbergs and geological rim walks over Africa's largest canyon.",
    image: "/images/generated/exp_fish_river_canyon_1796495223047.jpg",
    alt: "Sunrise light grazing the deep winding sandstone gorge of Fish River Canyon.",
    href: "/destinations/fish-river",
  },
];

export function HorizontalAccordions() {
  const [active, setActive] = React.useState(0);
  const sectionRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = sectionRef.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          el.querySelectorAll("[data-accordion-slice]"),
          { y: 24 },
          {
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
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
      aria-labelledby="territories-heading"
      className="bg-[#0F0F13] px-6 py-32 text-[#F6F4EF] md:py-44"
    >
      <div className="mx-auto max-w-[1360px]">
        <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2
            id="territories-heading"
            className="font-display max-w-2xl text-heading font-semibold text-[#F6F4EF]"
          >
            Seven regions along one desert road.
          </h2>
          <Link
            href="/destinations"
            className="btn btn-dark-ghost btn-md self-start lg:self-auto"
          >
            View all destinations
            <ArrowRight size={15} weight="bold" aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive Horizontal Accordion slices */}
        <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row lg:gap-2">
          {TERRITORIES.map((item, idx) => {
            const isActive = active === idx;
            return (
              <Link
                key={item.title}
                href={item.href}
                data-accordion-slice
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                className="group relative isolate flex-1 overflow-hidden rounded-3xl border border-white/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF661A]"
                style={{ flexGrow: isActive ? 3.5 : 1 }}
              >
                <div className="relative h-[320px] w-full lg:h-full">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className={`object-cover transition-transform duration-700 ease-out ${
                      isActive ? "scale-100" : "scale-105 lg:grayscale-[35%]"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-500 ${
                      isActive
                        ? "bg-gradient-to-t from-[#08080A]/92 via-[#08080A]/35 to-transparent"
                        : "bg-[#08080A]/55"
                    }`}
                  />

                  {/* Collapsed vertical title on desktop */}
                  <div
                    className={`pointer-events-none absolute inset-0 hidden items-end justify-center pb-10 transition-opacity duration-300 lg:flex ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                    aria-hidden="true"
                  >
                    <span
                      className="font-display text-body font-semibold text-[#F6F4EF]/90 whitespace-nowrap"
                      style={{ writingMode: "vertical-rl", rotate: "180deg" }}
                    >
                      {item.title}
                    </span>
                  </div>

                  {/* Expanded overlay content */}
                  <div
                    className={`absolute inset-x-0 bottom-0 p-7 sm:p-9 transition-[opacity,transform] duration-500 ${
                      isActive
                        ? "translate-y-0 opacity-100"
                        : "lg:pointer-events-none lg:translate-y-4 lg:opacity-0"
                    }`}
                  >
                    <p className="text-meta font-medium text-[#FF661A]">
                      {item.region}
                    </p>
                    <h3 className="font-display mt-1.5 text-heading font-semibold text-[#F6F4EF]">
                      {item.title}
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-body text-[#F6F4EF]/82">
                      {item.text}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
