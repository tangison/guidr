import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";
import {
  GuidrLockup,
  GuidrWordmark,
  FootprintIcon,
  FootprintTrail,
} from "@/components/site/logo";
import { ScrollStaggerGrid } from "@/components/site/scroll-choreography";

export const metadata: Metadata = {
  alternates: { canonical: "/brand" },
  title: "Brand",
  description:
    "The Guidr design system: lockup and footprint mark, warm paper, deep espresso ink, orange accent, Outfit & Plus Jakarta Sans typography.",
};

const CORE_COLORS = [
  {
    name: "Espresso Ink",
    token: "--ink",
    hex: "#08080A",
    use: "Primary typography, dark editorial stages, and the wordmark on paper.",
  },
  {
    name: "Warm Paper",
    token: "--paper",
    hex: "#F6F4EF",
    use: "Primary canvas ground across editorial pages and sections.",
  },
  {
    name: "Stone Surface",
    token: "--surface",
    hex: "#ECE9E1",
    use: "Quiet section contrast, feature cards, and form fields.",
  },
  {
    name: "Desert Orange",
    token: "--orange",
    hex: "#FF661A",
    use: "Signature button pips, active highlights, and hotspot rings.",
  },
  {
    name: "Accessible Terracotta",
    token: "--terracotta-700",
    hex: "#B03A04",
    use: "AA-compliant small accent text and links on paper surfaces.",
  },
  {
    name: "Sun Mustard",
    token: "--mustard",
    hex: "#FFB347",
    use: "Warm accents on dark espresso grounds only.",
  },
];

const TYPE_SCALE = [
  { label: "Display (Outfit)", cls: "font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06]", sample: "Namibia, guided properly." },
  { label: "Heading (Outfit)", cls: "font-display text-heading", sample: "Coast. Desert. Wild." },
  { label: "Subheading (Jakarta)", cls: "text-body font-semibold", sample: "Dolphin and seal catamaran cruise" },
  { label: "Body (Jakarta)", cls: "text-body font-normal", sample: "Tours and activities run by people who live here, priced honestly and booked over WhatsApp." },
  { label: "Meta (Jakarta)", cls: "text-meta font-medium text-terracotta-700 tabular", sample: "The launch catalogue · 3h · N$ 1,250" },
];

const RULES = [
  {
    title: "Warm ground, crisp dark ink",
    text: "Warm paper (#F6F4EF) and stone surface (#ECE9E1) stay calm and editorial. Espresso ink (#08080A) anchors buttons and dark bands.",
  },
  {
    title: "The wordmark is stroke-drawn",
    text: "The GUIDR capitals are 8-unit strokes with butt caps and round joins. Never replace them with a set typeface or add heavy shadows.",
  },
  {
    title: "Orange signals interaction",
    text: "Desert orange (#FF661A) marks interactive hotspots, active card outlines, and button pips, never cluttering static cards.",
  },
  {
    title: "Clear space",
    text: "Keep the width of the U clear on all sides of the lockup. Minimum on-screen width is 120px for the full lockup, 88px for the wordmark alone.",
  },
  {
    title: "Hairlines over heavy drops",
    text: "Structure comes from crisp 1px borders and generous editorial whitespace rather than thick boxes.",
  },
  {
    title: "Photography keeps one grade",
    text: "All imagery shares one Namibian editorial grade: terracotta sand, sunlit dunes, Atlantic mist, crisp shadow detail.",
  },
];

const ASSETS = [
  { href: "/brand/guidr-lockup-ink.svg", label: "Lockup, ink on transparent" },
  { href: "/brand/guidr-lockup-white.svg", label: "Lockup, white on transparent" },
  { href: "/brand/guidr-lockup-bone.svg", label: "Lockup, bone on transparent" },
  { href: "/brand/guidr-footprint-ink.svg", label: "Footprint, ink" },
  { href: "/brand/guidr-footprint-mustard.svg", label: "Footprint, mustard" },
  { href: "/brand/guidr-trail-mustard.svg", label: "Trail, mustard" },
];

export default function BrandPage() {
  return (
    <>
      {/* ============ Intro ============ */}
      <section className="bg-surface border-b border-line">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 pt-20 pb-16 lg:pt-28 lg:pb-24">
          <h1 className="font-display max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] text-ink">
            One mark, one trail.
          </h1>
          <p className="mt-6 max-w-[52ch] text-body text-ink-700">
            Everything Guidr publishes draws from the same focused kit: a
            stroke-drawn wordmark, a shoe print trail, warm paper, deep
            espresso ink, Outfit display headlines, and Plus Jakarta Sans UI.
          </p>
        </div>
      </section>

      {/* ============ The marks ============ */}
      <section aria-labelledby="marks" className="bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="marks" className="font-display text-heading text-ink">
            The marks
          </h2>
          <p className="mt-3 max-w-[52ch] text-body text-ink-700">
            The full lockup pairs the wordmark with the real shoe print at 2.4
            times cap height, rising above and sinking below the letters.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="flex min-h-[240px] flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-8">
              <GuidrLockup className="h-16 w-auto" color="#08080A" accent="#FF661A" />
              <p className="text-meta text-ink-500">Full lockup on surface</p>
            </div>
            <div className="flex min-h-[240px] flex-col justify-between gap-8 rounded-2xl bg-ink p-8">
              <GuidrLockup className="h-16 w-auto" color="#F6F4EF" accent="#FF661A" />
              <p className="text-meta text-paper/65">Full lockup on ink</p>
            </div>
            <div className="flex min-h-[240px] flex-col justify-between gap-8 rounded-2xl border border-line bg-sheet p-8">
              <div className="flex flex-wrap items-center gap-10">
                <GuidrWordmark className="h-12 w-auto" color="#08080A" accent="#FF661A" />
                <FootprintIcon className="h-16 w-auto" color="var(--ink)" />
                <FootprintTrail className="h-12 w-auto" color="var(--orange)" />
              </div>
              <p className="text-meta text-ink-500">Wordmark, footprint, trail</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ Colour ============ */}
      <section aria-labelledby="colour" className="bg-surface border-y border-line">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="colour" className="font-display text-heading text-ink">
            Colour
          </h2>
          <p className="mt-3 max-w-[52ch] text-body text-ink-700">
            Warm paper and stone meet deep espresso ink and desert orange accents.
          </p>
          <ScrollStaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_COLORS.map((c) => (
              <div key={c.name} className="overflow-hidden rounded-2xl border border-line bg-sheet">
                <div
                  className="h-28 border-b border-line"
                  style={{ backgroundColor: c.hex }}
                  role="img"
                  aria-label={`${c.name} swatch, ${c.hex}`}
                />
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-body font-semibold text-ink">{c.name}</h3>
                    <code className="tabular text-meta text-ink-500">{c.hex}</code>
                  </div>
                  <p className="mt-2 text-meta text-ink-700">{c.use}</p>
                  <code className="mt-3 block text-meta text-terracotta-700">{c.token}</code>
                </div>
              </div>
            ))}
          </ScrollStaggerGrid>
        </div>
      </section>

      {/* ============ Typography ============ */}
      <section aria-labelledby="type" className="bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="type" className="font-display text-heading text-ink">
            Typography
          </h2>
          <p className="mt-3 max-w-[52ch] text-body text-ink-700">
            Outfit carries display headlines, while Plus Jakarta Sans powers UI
            copy and locks prices and durations using tabular numerals.
          </p>
          <div className="mt-10 divide-y divide-line rounded-2xl border border-line bg-sheet">
            {TYPE_SCALE.map((t) => (
              <div key={t.label} className="grid gap-3 p-6 sm:grid-cols-[200px_1fr] sm:items-baseline">
                <span className="text-meta font-medium text-terracotta-700">{t.label}</span>
                <p className={`text-ink ${t.cls}`}>{t.sample}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Art direction ============ */}
      <section aria-labelledby="art" className="grain relative bg-ink text-paper">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="art" className="font-display text-heading text-paper">
            One grade across every photograph
          </h2>
          <ScrollStaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { src: "/images/generated/hero_namib_horizon_1796493923975.jpg", alt: "Sunrise over the dune sea.", cap: "Terracotta sand" },
              { src: "/images/generated/bento_walvis_lagoon_1796493924304.jpg", alt: "Catamaran dolphins on the Walvis Bay lagoon.", cap: "Atlantic lagoon" },
              { src: "/images/generated/pinned_spitzkoppe_cosmos_1796493925846.jpg", alt: "The Milky Way over Spitzkoppe.", cap: "Ink shadow" },
              { src: "/images/generated/demo_spitzkoppe_granite_arch_1796517600613.jpg", alt: "Spitzkoppe copper granite arch at dawn.", cap: "Ochre granite" },
              { src: "/images/generated/demo_twyfelfontein_rockart_1796517599942.jpg", alt: "Twyfelfontein giraffe rock engravings on red sandstone.", cap: "Ancient sandstone" },
              { src: "/images/generated/demo_living_desert_gecko_1796517599272.jpg", alt: "Translucent palmato gecko on sunlit Namib desert grains.", cap: "Living desert" },
            ].map((im) => (
              <figure key={im.src} className="overflow-hidden rounded-2xl">
                <div className="relative aspect-[4/3]">
                  <Image src={im.src} alt={im.alt} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover" />
                </div>
                <figcaption className="mt-3 text-meta text-paper/70">
                  {im.cap}
                </figcaption>
              </figure>
            ))}
          </ScrollStaggerGrid>
          <p className="mt-8 max-w-[52ch] text-body text-paper/75">
            Warm terracotta and ochre sand, sunlit sky, deep espresso shadow,
            and golden hour clarity.
          </p>
        </div>
      </section>

      {/* ============ Rules ============ */}
      <section aria-labelledby="rules" className="bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="rules" className="font-display text-heading text-ink">
            The rules
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {RULES.map((r) => (
              <div key={r.title} className="rounded-2xl border border-line bg-surface p-6">
                <h3 className="flex items-center gap-3 text-body font-semibold text-ink">
                  <FootprintIcon className="h-4 w-auto shrink-0" color="var(--orange)" />
                  {r.title}
                </h3>
                <p className="mt-3 text-meta text-ink-700">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ Assets ============ */}
      <section aria-labelledby="assets" className="bg-surface border-t border-line">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-16 lg:py-24">
          <h2 id="assets" className="font-display text-heading text-ink">
            Assets
          </h2>
          <p className="mt-3 max-w-[52ch] text-body text-ink-700">
            Vector originals, ready to use across print and digital.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ASSETS.map((a) => (
              <li key={a.href}>
                <a
                  href={a.href}
                  download
                  className="flex h-14 items-center justify-between gap-4 rounded-xl border border-line bg-sheet px-5 text-body font-medium text-ink-700 transition-colors hover:border-line-strong hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
                >
                  {a.label}
                  <Download className="h-4 w-4 shrink-0 text-terracotta-700" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-meta text-ink-500">
            For anything not covered here:{" "}
            <Link href="/about#contact" className="underline underline-offset-2 hover:text-ink">
              contact Guidr
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
