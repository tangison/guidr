import Link from "next/link";
import { AlertTriangle } from "lucide-react";

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <div className="bg-paper">
      <div className="mx-auto max-w-[720px] px-5 lg:px-8 py-14 lg:py-24">
        <nav aria-label="Legal" className="text-meta text-ink-500">
          <Link href="/" className="hover:text-ink underline-offset-2 hover:underline">
            Home
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span className="text-ink">Legal</span>
        </nav>
        <h1 className="font-display mt-5 text-[clamp(2.2rem,4vw,3.25rem)] leading-[1.08] text-ink">
          {title}
        </h1>
        <p className="mt-2 text-meta text-ink-500">
          Last updated: {updated}
        </p>

        <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
          <p className="flex items-start gap-3 text-meta text-ink-700">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-700" aria-hidden="true" />
            Written for launch, not lawyer-proofed yet. Have an adviser
            familiar with Namibian law read these documents before you
            take card payments through the site.
          </p>
        </div>

        <div className="mt-12 space-y-10">
          {sections.map((s) => (
            <section key={s.heading} className="border-t border-line pt-8 first:border-t-0 first:pt-0">
              <h2 className="text-body font-semibold text-ink">{s.heading}</h2>
              <div className="mt-3 space-y-4">
                {s.body.map((p, i) => (
                  <p key={i} className="text-body text-ink-700">
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-16 border-t border-line pt-6 text-meta text-ink-500">
          Questions about this document? Email{" "}
          <a href="mailto:legal@getguidr.com" className="text-ink underline underline-offset-4 hover:text-terracotta-700">
            legal@getguidr.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
