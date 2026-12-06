"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, SunHorizon } from "@phosphor-icons/react";
import { gsap, useGSAP, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type SolarStop = {
  id: string;
  time: string;
  angle: string;
  temp: string;
  title: string;
  note: string;
  p: number;
};

const SOLAR_STOPS: SolarStop[] = [
  {
    id: "dawn",
    time: "05:45",
    angle: "0°",
    temp: "11°C",
    title: "Civil dawn at Sesriem gate",
    note: "Blue shadow holds the eastern slipface while balloon crews fire burners inside the Naukluft basin.",
    p: 0,
  },
  {
    id: "crest",
    time: "06:20",
    angle: "8°",
    temp: "14°C",
    title: "First knife-edge crest light",
    note: "Low Atlantic mist clears. Only the razor spine of Big Daddy and Dune 45 ignites in raw copper.",
    p: 0.34,
  },
  {
    id: "deadvlei",
    time: "07:05",
    angle: "19°",
    temp: "19°C",
    title: "Deadvlei pan contrast",
    note: "Light spills down the west wall, throwing 900-year-old blackened camelthorn skeletons against bright clay.",
    p: 0.68,
  },
  {
    id: "high",
    time: "08:15",
    angle: "34°",
    temp: "26°C",
    title: "High morning glare",
    note: "Deep dune shadows vanish and sand temperatures climb fast. Canyon walks move inside cool Sesriem rock.",
    p: 1,
  },
];

function clamp01(v: number) {
  return Math.min(1, Math.max(0, v));
}

function getActiveStopIndex(p: number) {
  if (p < 0.2) return 0;
  if (p < 0.52) return 1;
  if (p < 0.84) return 2;
  return 3;
}

export function SossusvleiSunPeak() {
  const trackRef = React.useRef<HTMLElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const [sunProgress, setSunProgress] = React.useState(0.34);
  const [manualOverride, setManualOverride] = React.useState(false);

  const activeIdx = getActiveStopIndex(sunProgress);
  const activeStop = SOLAR_STOPS[activeIdx];
  const elevationDeg = Math.round(sunProgress * 34);
  const minuteOffset = Math.round(sunProgress * 150);
  const totalMinutes = 5 * 60 + 45 + minuteOffset;
  const hh = String(Math.floor(totalMinutes / 60)).padStart(2, "0");
  const mm = String(totalMinutes % 60).padStart(2, "0");

  useGSAP(
    () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;

      const media = gsap.matchMedia();
      media.add(MOTION_OK, () => {
        const st = ScrollTrigger.create({
          trigger: track,
          start: "top 18%",
          end: "bottom 82%",
          scrub: 0.35,
          onUpdate: (self) => {
            if (!manualOverride) {
              setSunProgress(clamp01(self.progress));
            }
          },
        });
        return () => st.kill();
      });

      return () => media.revert();
    },
    { scope: trackRef, dependencies: [manualOverride] }
  );

  // Interpolated cross-fade weights between 3 real Namibian dawn/dune plates
  const dawnWeight = clamp01(1 - sunProgress * 1.8);
  const crestWeight = clamp01(
    sunProgress <= 0.45
      ? sunProgress / 0.45
      : 1 - (sunProgress - 0.45) / 0.55
  );
  const panWeight = clamp01((sunProgress - 0.35) / 0.65);

  // Raking shadow mask moves cleanly across the frame as the sun climbs
  const shadowSplitPct = 18 + sunProgress * 72;
  const sunX = 16 + sunProgress * 66;
  const sunY = 74 - sunProgress * 54;

  function pickStop(stop: SolarStop) {
    setManualOverride(true);
    setSunProgress(stop.p);
  }

  function handleSliderChange(val: number) {
    setManualOverride(true);
    setSunProgress(clamp01(val));
  }

  return (
    <section
      ref={trackRef}
      aria-labelledby="sossusvlei-peak-heading"
      className="relative bg-[#08080A] text-[#F6F4EF] border-t border-white/10"
    >
      {/* Intentional quiet stillness lead-in before the peak */}
      <div className="mx-auto max-w-[1360px] px-6 pt-28 pb-14 lg:px-10 lg:pt-36 lg:pb-16">
        <div className="max-w-2xl">
          <p className="text-meta font-medium text-[#FF661A]">
            Sossusvlei &amp; Deadvlei · 24.7274° S, 15.2914° E
          </p>
          <h2
            id="sossusvlei-peak-heading"
            className="font-display mt-3 text-heading font-semibold text-[#F6F4EF]"
          >
            Ten minutes of dawn sunlight remakes the entire dune sea.
          </h2>
          <p className="mt-4 max-w-[54ch] text-body text-[#F6F4EF]/76">
            Scroll or drag the morning sun arc below to scrub shadow across
            Sossusvlei from Sesriem gate arrival to full Deadvlei contrast.
          </p>
        </div>
      </div>

      {/* Scroll-scrubbed sticky stage */}
      <div className="mx-auto max-w-[1360px] px-6 pb-28 lg:min-h-[145vh] lg:px-10 lg:pb-36">
        <div
          ref={stageRef}
          className="lg:sticky lg:top-24 overflow-hidden rounded-3xl border border-white/12 bg-[#0F0F13]"
        >
          <div className="grid lg:grid-cols-[1.28fr_0.72fr] lg:items-stretch">
            {/* Multi-plate Sossusvlei Shadow Scrub viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#08080A] lg:aspect-auto lg:min-h-[540px]">
              {/* Layer 1: Pre-dawn dune balloon horizon */}
              <img
                src="/images/generated/sossusvlei_balloon_dawn_1796494987693.jpg"
                alt="Hot air balloon drifting over red Namib sand dunes at dawn."
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
                style={{
                  opacity: 0.45 + dawnWeight * 0.55,
                  transform: `scale(${1.08 - sunProgress * 0.05})`,
                }}
              />

              {/* Layer 2: Razor Namib dune crest catching first copper light */}
              <img
                src="/images/generated/hero_namib_horizon_1796493923975.jpg"
                alt="Sunlit razor ridge dividing bright copper sand from deep eastern dune shadow."
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
                style={{
                  opacity: 0.25 + crestWeight * 0.75,
                  clipPath: `inset(0% ${Math.max(0, 100 - shadowSplitPct)}% 0% 0%)`,
                  transform: `scale(${1.04 + sunProgress * 0.03})`,
                }}
              />

              {/* Layer 3: High-contrast Deadvlei camelthorn & white clay pan */}
              <img
                src="/images/generated/bento_deadvlei_trees_1796493924496.jpg"
                alt="Blackened camelthorn silhouettes standing on white cracked clay against sunlit red dunes at Deadvlei."
                referrerPolicy="no-referrer"
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
                style={{
                  opacity: panWeight,
                  transform: `scale(${1.06 - panWeight * 0.05})`,
                }}
              />

              {/* Dynamic solar glow & directional ridge shadow veil */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `radial-gradient(circle 420px at ${sunX}% ${sunY}%, rgba(255,179,71,${0.14 + sunProgress * 0.16}) 0%, rgba(255,102,26,0.08) 38%, rgba(8,8,10,0.48) 100%)`,
                }}
              />

              {/* Measured bottom contrast scrim for readable solar telemetry */}
              <div className="scrim pointer-events-none absolute inset-0" />

              {/* Live solar elevation indicator in the sky arc */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#FFB347] bg-[#FF661A] shadow-[0_0_24px_rgba(255,102,26,0.9)] sm:block"
                style={{
                  left: `${sunX}%`,
                  top: `${sunY}%`,
                }}
              />

              {/* Bottom left coordinate & solar telemetry */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
                <div>
                  <p className="text-meta font-semibold text-[#FF661A] tabular">
                    {hh}:{mm} CAT · Sun {elevationDeg}° · {activeStop.temp}
                  </p>
                  <h3 className="font-display mt-1.5 text-heading font-semibold text-[#F6F4EF]">
                    {activeStop.title}
                  </h3>
                </div>
                {manualOverride && (
                  <button
                    type="button"
                    onClick={() => setManualOverride(false)}
                    className="rounded-lg border border-white/20 bg-[#08080A]/70 px-3 py-1.5 text-meta font-medium text-[#F6F4EF]/85 hover:border-white/40 hover:text-[#F6F4EF] transition-colors whitespace-nowrap"
                  >
                    Sync to scroll
                  </button>
                )}
              </div>
            </div>

            {/* Right interactive solar scrub panel & Sossusvlei departures */}
            <div className="flex flex-col justify-between border-t border-white/10 p-6 sm:p-8 lg:border-t-0 lg:border-l">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-meta font-semibold text-[#F6F4EF]">
                    <SunHorizon
                      size={18}
                      weight="duotone"
                      className="text-[#FF661A]"
                      aria-hidden="true"
                    />
                    Morning light dial
                  </span>
                  <span className="text-meta font-semibold text-[#F6F4EF]/70 tabular">
                    {hh}:{mm}
                  </span>
                </div>

                {/* Interactive manual scrubber */}
                <div className="mt-4">
                  <label htmlFor="sossusvlei-sun-slider" className="sr-only">
                    Scrub morning sun angle across Sossusvlei dunes
                  </label>
                  <input
                    id="sossusvlei-sun-slider"
                    type="range"
                    min={0}
                    max={100}
                    value={Math.round(sunProgress * 100)}
                    onChange={(e) =>
                      handleSliderChange(Number(e.target.value) / 100)
                    }
                    className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#FF661A]"
                  />
                </div>

                {/* Discrete time stops */}
                <div className="mt-5 grid grid-cols-2 gap-2">
                  {SOLAR_STOPS.map((stop, idx) => {
                    const selected = idx === activeIdx;
                    return (
                      <button
                        key={stop.id}
                        type="button"
                        onClick={() => pickStop(stop)}
                        className={cn(
                          "rounded-xl border px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-[#FF661A]",
                          selected
                            ? "border-[#FF661A] bg-[#FF661A]/14 text-[#F6F4EF]"
                            : "border-white/10 bg-white/[0.03] text-[#F6F4EF]/72 hover:border-white/25 hover:text-[#F6F4EF]"
                        )}
                      >
                        <span className="block text-meta font-semibold tabular">
                          {stop.time} · {stop.angle}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-[#F6F4EF]/65">
                          {stop.title}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <p className="mt-6 text-body text-[#F6F4EF]/82">
                  {activeStop.note}
                </p>
              </div>

              {/* Real Sossusvlei departures matched to the dawn window */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-meta font-medium text-[#F6F4EF]/60">
                  Real Sossusvlei departures in this light window
                </p>
                <div className="mt-3 space-y-2.5">
                  <Link
                    href="/experiences/sossusvlei-sunrise-balloon-flight"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-meta hover:border-[#FF661A]/60 transition-colors"
                  >
                    <span className="font-medium text-[#F6F4EF]">
                      Sunrise Balloon Flight
                    </span>
                    <span className="font-semibold text-[#FF661A] tabular whitespace-nowrap">
                      From N$ 9,920
                    </span>
                  </Link>
                  <Link
                    href="/experiences/sesriem-canyon-walk"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-meta hover:border-[#FF661A]/60 transition-colors"
                  >
                    <span className="font-medium text-[#F6F4EF]">
                      Sesriem Canyon Guided Walk
                    </span>
                    <span className="font-semibold text-[#FF661A] tabular whitespace-nowrap">
                      From N$ 950
                    </span>
                  </Link>
                </div>

                <div className="mt-5">
                  <Link
                    href="/destinations/sossusvlei"
                    className="btn btn-accent btn-md btn-block"
                  >
                    Explore Sossusvlei departures
                    <ArrowRight size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
