import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { formatFromPrice, formatDuration } from "@/lib/format";
import type { ExperienceWithRelations } from "@/lib/data";

export function ExperienceCard({
  experience,
  priority = false,
  feature = false,
}: {
  experience: ExperienceWithRelations;
  priority?: boolean;
  feature?: boolean;
}) {
  const perGroup = experience.priceModel === "per_group";
  return (
    <Link
      href={`/experiences/${experience.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-sheet transition-[border-color,box-shadow] duration-200 ease-out hover:border-line-strong hover:shadow-e2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
    >
      <div
        className={`relative overflow-hidden bg-surface ${
          feature ? "min-h-[280px] flex-1" : "aspect-[4/3]"
        }`}
      >
        <Image
          src={experience.heroImage}
          alt={experience.summary}
          fill
          priority={priority}
          sizes={
            feature
              ? "(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 66vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-col justify-between p-6">
        <div>
          <div className="flex flex-wrap items-center gap-1.5 text-meta font-medium text-ink-500 tabular">
            <span className="text-terracotta-700">{experience.destination.name}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDuration(experience.durationMinutes)}</span>
            <span aria-hidden="true">·</span>
            <span>Max {experience.groupMax}</span>
            {experience.isDemo && (
              <>
                <span aria-hidden="true">·</span>
                <span>Demo</span>
              </>
            )}
          </div>

          <h3 className="font-display mt-2 line-clamp-2 text-body font-semibold text-ink">
            {experience.title}
          </h3>

          {feature && (
            <p className="mt-2 line-clamp-2 text-body text-ink-700">
              {experience.summary}
            </p>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
          <div className="flex items-center gap-3">
            <span className="text-meta font-semibold text-ink tabular">
              {formatFromPrice(experience.priceMinor, experience.currency, perGroup)}
            </span>
            {experience.reviewCount > 0 && (
              <span className="inline-flex items-center gap-1 text-meta text-ink-500 tabular">
                <Star className="h-3.5 w-3.5 fill-orange text-orange" aria-hidden="true" />
                {experience.rating.toFixed(1)}
              </span>
            )}
          </div>
          <span className="inline-flex items-center gap-1 text-meta font-semibold text-ink-700 transition-colors group-hover:text-ink">
            Details
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}
