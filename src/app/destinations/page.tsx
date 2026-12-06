import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sun, CarFront, MapPin } from "lucide-react";
import {
  ScrollParallaxFrame,
  ScrollSplitBand,
} from "@/components/site/scroll-choreography";
import { getAllDestinations } from "@/lib/data";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Destinations",
  description:
    "Where Guidr operates: Swakopmund, Walvis Bay, Sossusvlei, Etosha, Damaraland, Fish River Canyon and Spitzkoppe: seasons, drive times and local tips.",
};

export default async function DestinationsPage() {
  const destinations = await getAllDestinations();

  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10 py-14 lg:py-20">
        <header className="grid gap-6 border-b border-line pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] leading-[1.04] text-ink">
              Namibia, destination by destination
            </h1>
          </div>
          <p className="max-w-[46ch] text-body text-ink-700 lg:ml-auto lg:text-right">
            We launch at the coast in Swakopmund and Walvis Bay, and expand
            inland. Every destination guide includes seasons, drive times, and
            local tips.
          </p>
        </header>

        <div className="mt-14 space-y-16">
          {destinations.map((d, i) => (
            <article
              key={d.slug}
              className="border-b border-line pb-14 last:border-b-0 last:pb-0"
            >
              <ScrollSplitBand
                className={`grid gap-8 lg:gap-16 lg:items-center ${
                  i % 2 === 1
                    ? "lg:grid-cols-[1fr_1.1fr]"
                    : "lg:grid-cols-[1.1fr_1fr]"
                }`}
              >
                <Link
                  href={`/destinations/${d.slug}`}
                  className={`group relative block aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <ScrollParallaxFrame className="h-full w-full" distance={8}>
                    <div className="relative h-full w-full">
                      <Image
                        src={d.heroImage}
                        alt={`${d.name}, ${d.region}, Namibia.`}
                        fill
                        priority={i === 0}
                        sizes="(max-width: 1024px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </ScrollParallaxFrame>
                </Link>
                <div className={i % 2 === 1 ? "lg:order-1" : ""}>
                <h2 className="font-display text-heading text-ink">
                  <Link
                    href={`/destinations/${d.slug}`}
                    className="underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
                  >
                    {d.name}
                  </Link>
                </h2>
                <p className="mt-1.5 text-meta font-medium text-terracotta-700">
                  {d.region}
                  {d.featured ? " · Launch region" : ""}
                </p>
                <p className="mt-2 text-body font-medium text-ink-500">{d.tagline}</p>
                <p className="mt-3 max-w-[60ch] text-body text-ink-700 line-clamp-4">
                  {d.intro}
                </p>
                <dl className="mt-6 grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Sun
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-700"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-meta text-ink-500">
                        Best season
                      </dt>
                      <dd className="mt-0.5 text-meta font-medium text-ink">
                        {d.bestSeason}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CarFront
                      className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-700"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-meta text-ink-500">
                        Nearest town
                      </dt>
                      <dd className="mt-0.5 text-meta font-medium text-ink">
                        {d.nearestTown}
                      </dd>
                    </div>
                  </div>
                </dl>
                <Link
                  href={`/destinations/${d.slug}`}
                  className="btn btn-outline btn-md mt-7"
                >
                  Explore {d.name}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              </ScrollSplitBand>
            </article>
          ))}
        </div>

        <div className="mt-20 rounded-2xl bg-ink p-8 text-paper sm:p-12">
          <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-center">
            <MapPin
              className="hidden h-9 w-9 text-orange lg:block"
              aria-hidden="true"
            />
            <div>
              <h2 className="font-display text-heading text-paper">
                Somewhere we do not cover yet?
              </h2>
              <p className="mt-2 max-w-[60ch] text-body text-paper/80">
                We expand as operators join. If you guide trips anywhere in
                Namibia, or you are a traveller looking for somewhere in
                particular, tell us and we will prioritise it.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
