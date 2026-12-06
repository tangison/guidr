import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { GuidrLockup, FootprintTrail, FootprintIcon } from "@/components/site/logo";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import {
  ScrollRevealClip,
  ScrollStaggerGrid,
} from "@/components/site/scroll-choreography";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About",
  description:
    "Guidr is the friendly local alternative to global booking sites: curated Namibian operators, honest prices, WhatsApp-first. Built by Tangison Studio.",
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[920px] px-5 lg:px-10 py-14 lg:py-24">
        <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.04] text-ink">
          The friendly local alternative.
        </h1>

        <div className="mt-8 space-y-6 text-body text-ink-700">
          <p>
            Global booking sites make Namibia look like a warehouse of
            activities: same filters, same stock photos, a 20 percent markup and
            a support queue in another hemisphere. Travellers deserve better,
            and so do the operators who actually run the trips.
          </p>
          <p>
            Guidr is a marketplace for guided tours and activities built the way
            a local would build it. Curated operators instead of an open flood.
            WhatsApp instead of ticket queues. The operator&apos;s own price,
            paid directly to the operator, instead of a middleman markup. And an
            AI planner that only recommends trips that exist, at prices that are
            real.
          </p>
          <p>
            We launch where we live: on the coast in Swakopmund and Walvis Bay.
            From there, inland: Sossusvlei, Etosha, Damaraland, Fish River,
            Spitzkoppe. Every operator is approved by a human, every listing is
            reviewed before it goes live, and every review is tied to a
            completed booking.
          </p>
        </div>

        <ScrollRevealClip className="mt-10">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-line bg-surface">
            <Image
              src="/images/generated/demo_guide_field_briefing_1796517600140.jpg"
              alt="Namibian field guide planning desert tracks across a Land Cruiser hood at sunrise."
              fill
              priority
              sizes="(max-width: 960px) 100vw, 920px"
              className="object-cover"
            />
          </div>
        </ScrollRevealClip>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <ScrollRevealClip delay={0.05}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src="/images/generated/demo_sesriem_canyon_1796517599462.jpg"
                alt="Late-afternoon light grazing layered conglomerate cliffs inside Sesriem Canyon."
                fill
                sizes="(max-width: 640px) 100vw, 460px"
                className="object-cover"
              />
            </div>
          </ScrollRevealClip>
          <ScrollRevealClip delay={0.12}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src="/images/generated/demo_twyfelfontein_rockart_1796517599942.jpg"
                alt="Ancient San giraffe rock engravings etched into sandstone slabs at Twyfelfontein."
                fill
                sizes="(max-width: 640px) 100vw, 460px"
                className="object-cover"
              />
            </div>
          </ScrollRevealClip>
        </div>

        <FootprintTrail className="my-12 h-9" color="var(--orange)" />

        <ScrollStaggerGrid className="grid gap-8 border-t border-line pt-10 sm:grid-cols-3">
          {[
            {
              title: "Honest data",
              text: "The interface and the AI show only prices and availability that come from real records. Demo listings are labelled as demo.",
            },
            {
              title: "WhatsApp first",
              text: "Every key moment (request, confirmation, payment, reminder) has a WhatsApp path. Because that is how Namibia actually communicates.",
            },
            {
              title: "The money, on the record",
              text: "One payment, a recorded split, and the operator's share settled after the trip runs. While we launch, payment moves directly between traveller and operator.",
            },
          ].map((v) => (
            <div key={v.title}>
              <h2 className="flex items-center gap-2 text-body font-semibold text-ink">
                <FootprintIcon className="h-4 w-auto" color="var(--orange)" />
                {v.title}
              </h2>
              <p className="mt-2 text-body text-ink-700">
                {v.text}
              </p>
            </div>
          ))}
        </ScrollStaggerGrid>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mt-16 rounded-2xl border border-line bg-surface p-8 sm:p-10"
        >
          <h2 id="contact-heading" className="font-display text-heading text-ink">
            Talk to us
          </h2>
          <p className="mt-2 max-w-[60ch] text-body text-ink-700">
            WhatsApp is fastest. Email works too. We answer in the daytime,
            Windhoek time, and usually much faster.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <WhatsAppButton message="Hi Guidr, I have a question." size="lg" />
            <Link
              href="mailto:hello@getguidr.com"
              className="text-meta font-medium text-ink underline underline-offset-4 hover:text-terracotta-700"
            >
              hello@getguidr.com
            </Link>
          </div>
          <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-body sm:grid-cols-2">
            <div>
              <dt className="text-meta text-ink-500">
                Domain
              </dt>
              <dd className="mt-1 text-ink">getguidr.com</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-500">
                Based
              </dt>
              <dd className="mt-1 text-ink">Swakopmund, Namibia</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-500">
                For operators
              </dt>
              <dd className="mt-1 text-ink">operators@getguidr.com</dd>
            </div>
            <div>
              <dt className="text-meta text-ink-500">
                Press and brand
              </dt>
              <dd className="mt-1 text-ink">press@getguidr.com</dd>
            </div>
          </dl>
        </section>

        {/* Credits */}
        <div className="mt-12 flex flex-col items-start gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <GuidrLockup className="h-14 w-auto" color="#110808" accent="#FF7700" />
          <p className="text-meta text-ink-500">
            Built by{" "}
            <a
              href="https://studio.tangison.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink underline underline-offset-4 hover:text-terracotta-700"
            >
              Tangison Studio
            </a>
            , a division of Tangison Technologies.
          </p>
        </div>
      </div>
    </div>
  );
}
