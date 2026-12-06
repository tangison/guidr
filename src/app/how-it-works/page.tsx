import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  MessageCircle,
  ClipboardCheck,
  CalendarCheck2,
  Banknote,
  ShieldCheck,
  Footprints,
} from "lucide-react";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import {
  ScrollRevealClip,
  ScrollStaggerGrid,
  ScrollSplitBand,
} from "@/components/site/scroll-choreography";

export const metadata: Metadata = {
  alternates: { canonical: "/how-it-works" },
  title: "How it works",
  description:
    "Find a guided experience, request it, the operator confirms on WhatsApp, then pay and travel. Every step, plainly.",
};

const TRAVELLER_STEPS = [
  {
    icon: Search,
    title: "Find it",
    text: "Search by place, date and pace. Filters for family-friendly, duration and price. Every listing states its cancellation policy up front.",
  },
  {
    icon: MessageCircle,
    title: "Request it",
    text: "One form sends your dates, party size and any notes. No account needed; a WhatsApp number speeds everything up.",
  },
  {
    icon: ClipboardCheck,
    title: "Get the yes",
    text: "The operator confirms, usually within four hours in the daytime, always within 24. If they cannot take the date, we offer alternatives.",
  },
  {
    icon: CalendarCheck2,
    title: "Take the trip",
    text: "A voucher with the meeting point, the guide's contact and the plan. After the trip, a review helps the next traveller.",
  },
];

const PAYMENT_POINTS = [
  {
    icon: Banknote,
    title: "Today, while we launch: pay the operator",
    text: "After confirmation you get the operator's bank details with a unique reference, or their own payment page. Upload the proof of payment in the booking thread; the operator marks it received.",
  },
  {
    icon: ShieldCheck,
    title: "At launch: pay through Guidr",
    text: "Card payments will run through the site: you pay once, we hold the operator's share until the trip runs, and settle them on an agreed schedule. The split is recorded on every booking.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-14 lg:py-20">
        <header className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.04] text-ink">
              A request, a confirmation, a trip.
            </h1>
          </div>
          <p className="max-w-[46ch] text-body text-ink-700 lg:ml-auto lg:text-right">
            Guidr is deliberately simple: you deal with the guide, the guide
            deals with you, and we keep the information honest and the
            paperwork light.
          </p>
        </header>

        <div className="mt-10 grid gap-4 md:grid-cols-[1.45fr_1fr]">
          <ScrollRevealClip>
            <figure className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface md:h-full md:aspect-auto md:min-h-[300px]">
              <Image
                src="/images/generated/demo_guide_field_briefing_1796517600140.jpg"
                alt="Namibian field guide checking a desert paper map across a Land Cruiser hood at sunrise."
                fill
                priority
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </figure>
          </ScrollRevealClip>
          <ScrollRevealClip delay={0.1}>
            <figure className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface md:h-full md:aspect-auto md:min-h-[300px]">
              <Image
                src="/images/generated/demo_spitzkoppe_granite_arch_1796517600613.jpg"
                alt="Morning sun across Erongo acacia plains seen through the Spitzkoppe granite arch."
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </figure>
          </ScrollRevealClip>
        </div>

        <ScrollStaggerGrid>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2">
            {TRAVELLER_STEPS.map((s) => (
              <li
                key={s.title}
                data-scroll-item
                className="rounded-2xl border border-line bg-surface p-6 sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-sheet text-terracotta-700">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-5 text-body font-semibold text-ink">
                  {s.title}
                </h2>
                <p className="mt-2 text-body text-ink-700">
                  {s.text}
                </p>
              </li>
            ))}
          </ol>
        </ScrollStaggerGrid>

        {/* Payment */}
        <section
          aria-labelledby="payment"
          className="mt-16 rounded-2xl bg-ink p-8 text-paper sm:p-12"
        >
          <h2
            id="payment"
            className="font-display text-heading text-paper"
          >
            Money, on the record.
          </h2>
          <p className="mt-4 max-w-[60ch] text-body text-paper/80">
            Guidr is built on the marketplace model: one payment, a recorded
            split, and the operator&apos;s share settled after the trip runs.
            While the site is launching, payment moves directly between you and
            the operator by one of two routes:
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {PAYMENT_POINTS.map((p) => (
              <div
                key={p.title}
                className="rounded-xl border border-white/10 bg-white/5 p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/10 text-orange">
                  <p.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-body font-semibold text-paper">
                  {p.title}
                </h3>
                <p className="mt-2 text-meta text-paper/75">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 border-t border-white/15 pt-6 text-meta text-paper/70">
            If anything goes wrong (a late reply, a dispute, a refund question),
            the booking thread keeps every event, and the Guidr team can step in
            and read exactly what happened.
          </p>
        </section>

        {/* Cancellations */}
        <section
          aria-labelledby="cancellation"
          className="mt-20"
        >
          <ScrollSplitBand className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-16 lg:items-center">
          <div>
            <h2
              id="cancellation"
              className="font-display text-heading text-ink"
            >
              Three cancellation policies, stated up front
            </h2>
            <p className="mt-4 text-body text-ink-700">
              Every listing carries one of three cancellation presets, chosen by
              the operator and shown before you request. No hidden terms, no
              fine print released after booking.
            </p>
          </div>
          <div className="divide-y divide-line rounded-2xl border border-line bg-sheet">
            {[
              {
                name: "Flexible",
                rule: "Free cancellation up to 24 hours before the trip.",
              },
              {
                name: "Moderate",
                rule: "Free cancellation up to 48 hours before the trip.",
              },
              {
                name: "Strict",
                rule: "Free cancellation up to 7 days before the trip.",
              },
            ].map((c) => (
              <div key={c.name} className="flex items-start gap-4 p-5 sm:p-6">
                <Footprints
                  className="mt-0.5 h-5 w-5 shrink-0 text-terracotta-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-body font-semibold text-ink">{c.name}</p>
                  <p className="mt-0.5 text-meta text-ink-700">{c.rule}</p>
                </div>
              </div>
            ))}
          </div>
          </ScrollSplitBand>
        </section>

        {/* CTA */}
        <section className="mt-20 flex flex-col items-start gap-5 rounded-2xl border border-line bg-surface p-8 sm:p-10">
          <div>
            <h2 className="font-display text-heading text-ink">
              Still deciding?
            </h2>
            <p className="mt-2 max-w-[60ch] text-body text-ink-700">
              Ask the planner to sketch a plan for your dates: it only uses real
              catalogue experiences and honest prices, or message a human on
              WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/planner" className="btn btn-primary btn-lg">
              <span className="btn-pip" aria-hidden="true" />
              Try the planner
            </Link>
            <WhatsAppButton
              message="Hi Guidr, I have a question about booking a tour."
              size="lg"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
