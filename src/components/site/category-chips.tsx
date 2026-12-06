import Link from "next/link";
import { CATEGORY_LABELS } from "@/lib/format";

export function CategoryChips({
  active,
}: {
  active?: string;
}) {
  return (
    <div
      className="inline-flex flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1"
      role="list"
      aria-label="Experience categories"
    >
      {Object.entries(CATEGORY_LABELS).map(([slug, label]) => {
        const isActive = active === slug;
        return (
          <Link
            key={slug}
            role="listitem"
            href={`/experiences?category=${slug}`}
            aria-current={isActive ? "true" : undefined}
            className={`inline-flex h-9 items-center rounded-xl px-4 text-meta font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange ${
              isActive
                ? "bg-ink text-paper shadow-e1"
                : "text-ink-700 hover:text-ink"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}

export default CategoryChips;
