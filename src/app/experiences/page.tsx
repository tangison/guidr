import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ExperienceCard } from "@/components/site/experience-card";
import { ExperienceFilters } from "@/components/site/experience-filters";
import { FootprintTrail } from "@/components/site/logo";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import {
  ScrollRevealClip,
  ScrollStaggerGrid,
} from "@/components/site/scroll-choreography";
import { searchExperiences, getAllDestinations } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/experiences" },
  title: "Experiences",
  description:
    "Browse guided tours and activities across Namibia: the coast, the desert, the wild. Honest prices from local operators.",
};

type SearchParams = Promise<{
  q?: string;
  destination?: string;
  category?: string;
  sort?: string;
}>;

export default async function ExperiencesPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const [results, destinations] = await Promise.all([
    searchExperiences({
      q: sp.q,
      destination: sp.destination,
      category: sp.category,
      sort: sp.sort,
    }),
    getAllDestinations(),
  ]);

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-14 lg:py-20">
        <header className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.04] text-ink">
              Every guided experience we list
            </h1>
          </div>
          <p className="max-w-[46ch] text-body text-ink-700 lg:ml-auto lg:text-right">
            Sixteen experiences across seven destinations, each run by a local
            operator. Listed rates are the operator&apos;s own; demo listings are
            labelled clearly until launch partners go live.
          </p>
        </header>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              src: "/images/generated/demo_sandboarding_dune_1796517599843.jpg",
              alt: "Sandboarder carving down an apricot coastal Namib dune face near Swakopmund.",
              label: "Coast & dunes",
            },
            {
              src: "/images/generated/demo_living_desert_gecko_1796517599272.jpg",
              alt: "Translucent Namib palmato gecko resting on rippled golden morning desert sand.",
              label: "Living desert",
            },
            {
              src: "/images/generated/demo_twyfelfontein_rockart_1796517599942.jpg",
              alt: "Ancient San giraffe petroglyphs etched into weathered sandstone in Damaraland.",
              label: "Ancient heritage",
            },
          ].map((plate, i) => (
            <ScrollRevealClip key={plate.src} delay={i * 0.08}>
              <figure className="group relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface">
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="scrim absolute inset-0 opacity-75" />
                <figcaption className="absolute bottom-3.5 left-4 z-10 text-meta font-medium text-[#F6F4EF]">
                  {plate.label}
                </figcaption>
              </figure>
            </ScrollRevealClip>
          ))}
        </div>

        <div className="mt-10">
          <ExperienceFilters
            destinations={destinations.map((d) => ({ slug: d.slug, name: d.name }))}
          />
        </div>

        <p className="mt-8 text-meta text-ink-500 tabular" role="status">
          {results.length} {results.length === 1 ? "experience" : "experiences"}
          {sp.q ? ` matching “${sp.q}”` : ""}
        </p>

        {results.length > 0 ? (
          <ScrollStaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((exp, i) => (
              <ExperienceCard key={exp.id} experience={exp} priority={i < 3} />
            ))}
          </ScrollStaggerGrid>
        ) : (
          <div className="mt-6 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
            <FootprintTrail className="mx-auto h-9" color="var(--line-strong)" />
            <h2 className="font-display mt-5 text-heading text-ink">
              No tours match yet.
            </h2>
            <p className="mx-auto mt-2 max-w-md text-body text-ink-700">
              Try another date or category, or ask the planner: it will
              suggest the closest experiences in the catalogue.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/planner" className="btn btn-primary btn-md">
                <span className="btn-pip" aria-hidden="true" />
                Ask the planner
              </Link>
              <WhatsAppButton message="Hi Guidr, I'm looking for a tour and could use some help." />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
