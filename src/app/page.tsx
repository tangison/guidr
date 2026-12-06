import Link from "next/link";
import { ArrowRight, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { HeroStage } from "@/components/site/home/hero-stage";
import { KineticMarquee } from "@/components/site/home/kinetic-marquee";
import { EditorialStatement } from "@/components/site/home/editorial-statement";
import { BentoArchive } from "@/components/site/home/bento-archive";
import { SossusvleiSunPeak } from "@/components/site/home/sossusvlei-sun-peak";
import { PinnedArchive } from "@/components/site/home/pinned-archive";
import { HorizontalAccordions } from "@/components/site/home/horizontal-accordions";
import { FeaturedCatalogue } from "@/components/site/home/featured-catalogue";
import { TestimonialCarousel } from "@/components/site/home/testimonial-carousel";
import { WaitlistForm } from "@/components/site/waitlist-form";
import { getAllExperiences } from "@/lib/data";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: "Guidr",
      url: "https://getguidr.com",
      description:
        "Marketplace for guided tours and activities in Namibia. Curated local operators, honest prices, WhatsApp-first booking.",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://getguidr.com/experiences?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      name: "Guidr",
      url: "https://getguidr.com",
      logo: "https://getguidr.com/logo.svg",
      sameAs: [
        "https://instagram.com/getguidr",
        "https://facebook.com/getguidr",
      ],
    },
  ],
};

export default async function HomePage() {
  const allExperiences = await getAllExperiences();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />

      <HeroStage />
      <KineticMarquee />
      <EditorialStatement />
      <BentoArchive />
      <SossusvleiSunPeak />
      <PinnedArchive />
      <HorizontalAccordions />
      <FeaturedCatalogue experiences={allExperiences} />
      <TestimonialCarousel />

      {/* Action: Direct Planner CTA + Offline App Waitlist without nested card-in-card cages */}
      <section
        aria-labelledby="action-cta"
        className="grain relative border-t border-white/10 bg-[#08080A] px-6 py-32 text-[#F6F4EF] md:py-44"
      >
        <div className="mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <h2
              id="action-cta"
              className="font-display max-w-2xl text-heading font-semibold text-[#F6F4EF]"
            >
              Ready to plan your Namibia route?
            </h2>
            <p className="mt-5 max-w-[50ch] text-body text-[#F6F4EF]/78">
              Sketch a day-by-day trip from live departures, or join the
              waitlist for our offline mobile field guide built for low-signal
              desert roads.
            </p>

            <div className="mt-8">
              <Link href="/planner" className="btn btn-accent btn-lg">
                Open trip planner
                <ArrowRight size={17} weight="bold" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="mb-3.5 text-body font-medium text-[#F6F4EF]/85">
                Get notified when the offline iOS and Android field app launches:
              </p>
              <WaitlistForm tone="dark" />
              <p className="mt-4 flex items-center gap-2 text-meta text-[#F6F4EF]/58">
                <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
                Single launch notification only. Never shared or sold.
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[460px]">
            <div className="grid grid-cols-2 gap-3">
              <div className="group aspect-square overflow-hidden rounded-2xl border border-white/15 bg-[#111115]">
                <img
                  src="/images/generated/exp_fish_river_canyon_1796495223047.jpg"
                  alt="Morning light sweeping across the terracotta cliffs of Fish River Canyon."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="group aspect-square overflow-hidden rounded-2xl border border-white/15 bg-[#111115]">
                <img
                  src="/images/generated/exp_kolmanskop_rockart_1796495224917.jpg"
                  alt="Curved drift of Namib sand resting inside a sunlit room at Kolmanskop."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="group col-span-2 aspect-[16/9] overflow-hidden rounded-2xl border border-white/15 bg-[#111115]">
                <img
                  src="/images/generated/exp_sossusvlei_balloon_1796495224955.jpg"
                  alt="Hot air balloon drifting quietly across red star dunes in Sossusvlei at dawn."
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
