"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { List, X, ArrowRight, Compass, CaretDown } from "@phosphor-icons/react";
import { GuidrWordmark, GuidrLockup } from "@/components/site/logo";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const NAV = [
  { href: "/destinations", label: "Destinations" },
  { href: "/experiences", label: "Experiences" },
  { href: "/planner", label: "Planner" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/for-operators", label: "Operators" },
];

const QUICK_REGIONS = [
  { id: "coast", label: "Swakopmund & Walvis Bay" },
  { id: "sossusvlei", label: "Sossusvlei & Deadvlei" },
  { id: "etosha", label: "Etosha Wildlife" },
  { id: "damaraland", label: "Damaraland & Spitzkoppe" },
  { id: "south", label: "Fish River & Kolmanskop" },
];

const QUICK_DAYS = ["2 to 3 days", "4 to 6 days", "7+ days"];
const QUICK_PACE = ["Balanced pace", "Active & dunes", "Photography & slow"];

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const [plannerOpen, setPlannerOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [region, setRegion] = React.useState(QUICK_REGIONS[0].label);
  const [days, setDays] = React.useState(QUICK_DAYS[0]);
  const [pace, setPace] = React.useState(QUICK_PACE[0]);

  const progressRef = React.useRef<HTMLDivElement>(null);
  const panelRef = React.useRef<HTMLDivElement>(null);

  const pathname = usePathname();
  const router = useRouter();
  const hasHero = pathname === "/" || pathname === "/for-operators";

  React.useEffect(() => {
    let raf = 0;
    const updateScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (progressRef.current) {
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
        progressRef.current.style.transform = `scaleX(${p})`;
      }
    };

    const onScroll = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(updateScroll);
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  React.useEffect(() => {
    setOpen(false);
    setPlannerOpen(false);
  }, [pathname]);

  // Close navbar trip sketcher on Escape or outside click
  React.useEffect(() => {
    if (!plannerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlannerOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setPlannerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onClick);
    };
  }, [plannerOpen]);

  function launchQuickPlan(e: React.FormEvent) {
    e.preventDefault();
    const prompt = `Plan ${days} in ${region} at a ${pace.toLowerCase()} pace, using real departures and published prices.`;
    setPlannerOpen(false);
    router.push(`/planner?q=${encodeURIComponent(prompt)}`);
  }

  const transparentTop = hasHero && !scrolled && !plannerOpen;

  return (
    <>
      <header
        ref={panelRef}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
          transparentTop
            ? "border-b border-transparent bg-transparent text-[#F6F4EF]"
            : "border-b border-white/10 bg-[#08080A]/94 text-[#F6F4EF] backdrop-blur-xl"
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-10">
          {/* Stronger architectural wordmark */}
          <Link
            href="/"
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
            aria-label="Guidr home"
          >
            <GuidrWordmark
              className="h-7 w-auto"
              color="#F6F4EF"
              accent="#FF661A"
            />
          </Link>

          {/* Single-line navigation links */}
          <nav aria-label="Main" className="hidden lg:flex items-center gap-7">
            {NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "text-meta font-medium whitespace-nowrap shrink-0 underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange",
                    active
                      ? "text-[#F6F4EF] underline"
                      : "text-[#F6F4EF]/78 hover:text-[#F6F4EF]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Integrated Quick Route Sketcher toggle + mobile drawer */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setPlannerOpen((v) => !v)}
              aria-expanded={plannerOpen}
              aria-controls="nav-route-sketcher"
              className="btn btn-white btn-sm hidden sm:inline-flex"
            >
              <Compass size={15} weight="bold" aria-hidden="true" />
              Plan a route
              <CaretDown
                size={13}
                weight="bold"
                aria-hidden="true"
                className={cn(
                  "transition-transform duration-200",
                  plannerOpen ? "rotate-180" : "rotate-0"
                )}
              />
            </button>

            <Sheet open={open} onOpenChange={setOpen}>
              <button
                type="button"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-white/8 text-[#F6F4EF] hover:bg-white/16 transition-colors lg:hidden focus-visible:outline-2 focus-visible:outline-orange"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                aria-expanded={open}
              >
                <List size={18} weight="bold" aria-hidden="true" />
              </button>
              <SheetContent
                side="right"
                className="w-[300px] bg-[#0A0A0D] text-[#F6F4EF] p-0 flex flex-col border-l border-white/15"
              >
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <div className="flex h-16 items-center justify-between border-b border-white/12 px-5">
                  <GuidrLockup className="h-9 w-auto" color="#F6F4EF" accent="#FF661A" />
                  <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#F6F4EF] hover:bg-white/10 transition-colors"
                    onClick={() => setOpen(false)}
                    aria-label="Close menu"
                  >
                    <X size={18} weight="bold" aria-hidden="true" />
                  </button>
                </div>
                <nav aria-label="Mobile" className="flex flex-col px-3 py-5">
                  {NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="rounded-xl px-4 py-3 text-body font-medium text-[#F6F4EF]/80 hover:bg-white/8 hover:text-[#F6F4EF] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/about"
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3 text-body font-medium text-[#F6F4EF]/80 hover:bg-white/8 hover:text-[#F6F4EF] transition-colors"
                  >
                    About
                  </Link>
                </nav>
                <div className="mt-auto flex flex-col gap-3 border-t border-white/12 p-5">
                  <Link
                    href="/planner"
                    onClick={() => setOpen(false)}
                    className="btn btn-white btn-lg btn-block"
                  >
                    Plan my trip
                  </Link>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      "Hi Guidr, I have a question about a tour."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-dark-ghost btn-md btn-block"
                  >
                    Ask on WhatsApp
                  </a>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Scroll-craft progress rail along header bottom hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-white/5"
        >
          <div
            ref={progressRef}
            className="h-full w-full origin-left bg-[#FF661A] will-change-transform"
            style={{ transform: "scaleX(0)" }}
          />
        </div>

        {/* Integrated Quick Route Sketcher Drawer anchored directly under Navbar */}
        {plannerOpen && (
          <div
            id="nav-route-sketcher"
            className="border-t border-white/10 bg-[#0A0A0E]/98 text-[#F6F4EF] shadow-e2 backdrop-blur-2xl"
          >
            <form
              onSubmit={launchQuickPlan}
              className="mx-auto grid max-w-[1360px] gap-5 px-6 py-6 lg:grid-cols-[1.25fr_0.95fr_0.95fr_auto] lg:items-end lg:px-10"
            >
              <div>
                <label
                  htmlFor="nav-region"
                  className="block text-meta font-medium text-[#F6F4EF]/65"
                >
                  Region
                </label>
                <select
                  id="nav-region"
                  value={region}
                  onChange={(e) => setRegion(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 text-meta font-medium text-[#F6F4EF] focus:outline-none focus:border-[#FF661A]"
                >
                  {QUICK_REGIONS.map((r) => (
                    <option key={r.id} value={r.label} className="bg-[#0F0F13] text-[#F6F4EF]">
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="nav-days"
                  className="block text-meta font-medium text-[#F6F4EF]/65"
                >
                  Trip length
                </label>
                <select
                  id="nav-days"
                  value={days}
                  onChange={(e) => setDays(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 text-meta font-medium text-[#F6F4EF] focus:outline-none focus:border-[#FF661A]"
                >
                  {QUICK_DAYS.map((d) => (
                    <option key={d} value={d} className="bg-[#0F0F13] text-[#F6F4EF]">
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="nav-pace"
                  className="block text-meta font-medium text-[#F6F4EF]/65"
                >
                  Travel style
                </label>
                <select
                  id="nav-pace"
                  value={pace}
                  onChange={(e) => setPace(e.target.value)}
                  className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-white/6 px-3.5 text-meta font-medium text-[#F6F4EF] focus:outline-none focus:border-[#FF661A]"
                >
                  {QUICK_PACE.map((p) => (
                    <option key={p} value={p} className="bg-[#0F0F13] text-[#F6F4EF]">
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-3">
                <button type="submit" className="btn btn-accent btn-md whitespace-nowrap">
                  Build itinerary
                  <ArrowRight size={15} weight="bold" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        )}
      </header>
      {!hasHero && <div className="h-16 lg:h-[72px] bg-paper" aria-hidden="true" />}
    </>
  );
}
