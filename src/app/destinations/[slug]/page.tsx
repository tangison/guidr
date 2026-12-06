import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Sun, CarFront, MapPin, ChevronRight, Footprints } from "lucide-react";
import { db } from "@/lib/db";
import {
  getDestinationBySlug,
  getExperiencesByDestination,
  destinationTips,
  destinationDriveTimes,
} from "@/lib/data";
import { ExperienceCard } from "@/components/site/experience-card";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import {
  ScrollParallaxFrame,
  ScrollStaggerGrid,
} from "@/components/site/scroll-choreography";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const destinations = await db.destination.findMany({ select: { slug: true } });
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const d = await getDestinationBySlug(slug);
  if (!d) return { title: "Destination not found" };
  const tagline = `${d.name}, Namibia: ${d.tagline}. `;
  const room = Math.max(0, 152 - tagline.length);
  const intro = room > 12 ? d.intro.slice(0, room).replace(/\s+\S*$/, "") : "";
  const description = intro ? `${tagline}${intro}…` : tagline.trim();
  return {
    title: `${d.name}, Namibia`,
    description,
    alternates: { canonical: `/destinations/${slug}` },
    openGraph: { images: [{ url: d.heroImage }] },
  };
}

export default async function DestinationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();

  const [experiences, siblings] = await Promise.all([
    getExperiencesByDestination(slug),
    db.destination.findMany({
      where: { slug: { not: slug } },
      select: { slug: true, name: true },
      take: 6,
    }),
  ]);
  const tips = destinationTips(destination);
  const drives = destinationDriveTimes(destination);

  return (
    <>
      {/* Hero */}
      <section className="relative bg-ink text-paper overflow-hidden">
        <ScrollParallaxFrame className="absolute inset-0" distance={10}>
          <div className="relative h-full w-full">
            <Image
              src={destination.heroImage}
              alt={`${destination.name}, ${destination.region}, Namibia.`}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </ScrollParallaxFrame>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/30 to-ink/80" />
        <div className="relative z-10 mx-auto max-w-[1360px] px-5 lg:px-10 pt-24 pb-16 sm:pt-32 lg:pt-36 lg:pb-20">
          <h1 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] text-paper">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-[50ch] text-body text-paper/85">
            {destination.region} · {destination.tagline}
          </p>
        </div>
      </section>

      <div className="bg-paper">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-14 lg:py-20">
          {/* Intro + facts */}
          <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div>
              <p className="text-body font-medium text-ink">
                {destination.intro}
              </p>
              <h2 className="font-display mt-12 border-t border-line pt-10 text-heading text-ink">
                Local tips
              </h2>
              <ul className="mt-5 space-y-4">
                {tips.map((tip, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-body text-ink-700"
                  >
                    <Footprints
                      className="mt-1 h-4 w-4 shrink-0 text-terracotta-700"
                      aria-hidden="true"
                    />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="space-y-5">
              <div className="rounded-2xl border border-line bg-surface p-6">
                <h2 className="flex items-center gap-2.5 text-body font-semibold text-ink">
                  <Sun
                    className="h-4 w-4 text-terracotta-700"
                    aria-hidden="true"
                  />
                  Best season
                </h2>
                <p className="mt-2 text-meta text-ink-700">
                  {destination.bestSeason}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-sheet p-6">
                <h2 className="flex items-center gap-2.5 text-body font-semibold text-ink">
                  <CarFront
                    className="h-4 w-4 text-terracotta-700"
                    aria-hidden="true"
                  />
                  Getting there
                </h2>
                <p className="mt-2 text-meta text-ink-700">
                  {destination.howToGetThere}
                </p>
                <dl className="mt-4 space-y-2 border-t border-line pt-4">
                  {drives.map((d) => (
                    <div
                      key={d.from}
                      className="flex justify-between gap-4 text-meta"
                    >
                      <dt className="text-ink-700">{d.from}</dt>
                      <dd className="tabular font-medium text-ink">
                        {d.time}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex items-start gap-2 text-meta text-ink-500">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  {destination.nearestTown}
                </p>
              </div>
              <div className="rounded-2xl border border-line bg-sheet p-6">
                <h2 className="text-body font-semibold text-ink">
                  Have a question?
                </h2>
                <p className="mt-2 text-meta text-ink-700">
                  Ask about guides, seasons, or the drive; we answer on
                  WhatsApp.
                </p>
                <div className="mt-4">
                  <WhatsAppButton
                    message={`Hi Guidr, I'm planning a trip to ${destination.name}. Can you help?`}
                    className="w-full"
                  />
                </div>
              </div>
            </aside>
          </div>

          {/* Experiences */}
          <section
            aria-labelledby="d-experiences"
            className="mt-20 border-t border-line pt-14"
          >
            <h2
              id="d-experiences"
              className="font-display text-heading text-ink"
            >
              Guided experiences in {destination.name}
            </h2>
            {experiences.length > 0 ? (
              <ScrollStaggerGrid className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {experiences.map((exp, i) => (
                  <ExperienceCard
                    key={exp.id}
                    experience={exp}
                    priority={i < 3}
                  />
                ))}
              </ScrollStaggerGrid>
            ) : (
              <div className="mt-6 rounded-2xl border border-line bg-surface px-6 py-12 text-center">
                <p className="text-body font-semibold text-ink">
                  No listings here yet.
                </p>
                <p className="mx-auto mt-2 max-w-md text-body text-ink-700">
                  We are onboarding operators in {destination.name} now. Ask on
                  WhatsApp and we will tell you what is coming.
                </p>
                <div className="mt-6 flex justify-center">
                  <WhatsAppButton
                    message={`Hi Guidr, what tours are coming to ${destination.name}?`}
                  />
                </div>
              </div>
            )}
          </section>

          {/* Nearby */}
          <section
            aria-labelledby="nearby"
            className="mt-16 border-t border-line pt-12"
          >
            <h2 id="nearby" className="font-display text-heading text-ink">
              Nearby destinations
            </h2>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {siblings.map((s) => (
                <Link
                  key={s.slug}
                  href={`/destinations/${s.slug}`}
                  className="btn btn-outline btn-md !font-medium"
                >
                  {s.name}
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
