"use client";

import Link from "next/link";
import { FootprintTrail } from "@/components/site/logo";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="bg-paper">
      <div className="mx-auto flex max-w-[720px] flex-col items-center px-5 py-24 text-center lg:py-32">
        <FootprintTrail className="h-9" color="var(--line-strong)" />
        <h1 className="font-display mt-8 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] text-ink">
          Something broke on our side.
        </h1>
        <p className="mt-4 max-w-[46ch] text-body text-ink-700">
          The page hit an error we did not expect. Your booking requests and
          data are safe. Try again below, or reach us on WhatsApp and a human
          will sort it out.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={reset}
            className="btn btn-primary btn-lg"
          >
            Try again
          </button>
          <Link
            href="/"
            className="text-meta font-medium text-ink underline underline-offset-4 hover:text-terracotta-700"
          >
            Back to the home page
          </Link>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-5 text-meta">
          {[
            { href: "/destinations", label: "Destinations" },
            { href: "/experiences", label: "All experiences" },
            { href: "/planner", label: "Trip planner" },
          ].map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-medium text-ink-700 underline underline-offset-4 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </div>
        <div className="mt-8">
          <WhatsAppButton message="Hi Guidr, I hit an error on the site and need help." />
        </div>
        {error.digest && (
          <p className="mt-10 text-meta text-ink-500 tabular">
            Reference: {error.digest}
          </p>
        )}
      </div>
    </div>
  );
}
