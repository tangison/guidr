import type { Metadata } from "next";
import Image from "next/image";
import { PlannerChat } from "@/components/site/planner-chat";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { ScrollRevealClip } from "@/components/site/scroll-choreography";

export const metadata: Metadata = {
  alternates: { canonical: "/planner" },
  title: "AI trip planner",
  description:
    "Plan your Namibia trip with the Guidr planner. Itineraries built from real catalogue experiences and honest prices, never invented ones.",
};

export default function PlannerPage() {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-14 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.25fr] lg:gap-16">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.04] text-ink">
              A believable plan, not a brochure.
            </h1>
            <p className="mt-5 max-w-[50ch] text-body text-ink-700">
              Tell the planner your days, your people, and your budget. It
              answers with an itinerary made only of real catalogue experiences
              at their listed prices, so a plan you like is a plan you can
              actually book.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {[
                {
                  title: "Honest data only",
                  text: "The planner sees the same catalogue you do. If it names a price, it is the operator's listed rate in N$.",
                },
                {
                  title: "Cards, not promises",
                  text: "Every recommendation arrives as a listing card you can open, inspect, and request with the guide's name on it.",
                },
                {
                  title: "WhatsApp when you want a human",
                  text: "Any plan can be handed to us on WhatsApp. A person who knows the coast will read it with you.",
                },
              ].map((f) => (
                <li key={f.title} className="py-4">
                  <p className="text-body font-semibold text-ink">{f.title}</p>
                  <p className="mt-1 text-meta text-ink-700">
                    {f.text}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <WhatsAppButton
                message="Hi Guidr, I'd like help planning my trip in Namibia."
                size="lg"
              />
            </div>

            <div className="mt-10 grid grid-cols-3 gap-3">
              {[
                {
                  src: "/images/generated/demo_living_desert_gecko_1796517599272.jpg",
                  alt: "Namib palmato gecko resting on golden sand grains.",
                },
                {
                  src: "/images/generated/demo_sandboarding_dune_1796517599843.jpg",
                  alt: "Sandboarder descending a steep coastal Namib dune face.",
                },
                {
                  src: "/images/generated/demo_sesriem_canyon_1796517599462.jpg",
                  alt: "Hikers inside sunlit Sesriem Canyon slot cliffs.",
                },
              ].map((p, idx) => (
                <ScrollRevealClip key={p.src} delay={idx * 0.08}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="180px"
                      className="object-cover"
                    />
                  </div>
                </ScrollRevealClip>
              ))}
            </div>
          </div>
          <div>
            <PlannerChat />
          </div>
        </div>
      </div>
    </div>
  );
}
