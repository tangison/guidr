"use client";

import * as React from "react";
import {
  Compass,
  MapTrifold,
  Binoculars,
  Anchor,
  SunHorizon,
  WhatsappLogo,
  Mountains,
  NavigationArrow,
} from "@phosphor-icons/react";

const ITEMS = [
  { label: "Swakopmund Dunes", icon: Compass },
  { label: "Walvis Bay Lagoon", icon: Anchor },
  { label: "Sossusvlei Sunrise", icon: SunHorizon },
  { label: "Etosha Waterholes", icon: Binoculars },
  { label: "Damaraland Trackers", icon: MapTrifold },
  { label: "Spitzkoppe Dark Sky", icon: Mountains },
  { label: "Fish River Canyon", icon: NavigationArrow },
  { label: "Direct WhatsApp Booking", icon: WhatsappLogo },
];

export function KineticMarquee() {
  return (
    <section
      aria-label="Namibian territories and booking principles"
      className="relative w-full overflow-hidden border-y border-white/10 bg-[#0C0C0F] py-6 text-[#F6F4EF]"
    >
      <div className="marquee-track flex items-center gap-12 pr-12">
        {[...ITEMS, ...ITEMS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={`${item.label}-${idx}`}
              className="flex items-center gap-3.5 whitespace-nowrap"
            >
              <Icon
                size={18}
                weight="duotone"
                className="text-[#FF661A] shrink-0"
                aria-hidden="true"
              />
              <span className="font-display text-body font-medium text-[#F6F4EF]/88">
                {item.label}
              </span>
              <span
                className="ml-8 h-1 w-1 rounded-full bg-white/25"
                aria-hidden="true"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
