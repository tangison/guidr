import Link from "next/link";
import { Search } from "lucide-react";
import { FootprintTrail } from "@/components/site/logo";
import { WhatsAppButton } from "@/components/site/whatsapp-button";

export default function NotFound() {
  return (
    <div className="bg-paper">
      <div className="mx-auto flex max-w-[720px] flex-col items-center px-5 py-24 text-center lg:py-32">
        <FootprintTrail className="h-9" color="var(--orange)" />
        <h1 className="font-display mt-8 text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.08] text-ink">
          The trail ends here.
        </h1>
        <p className="mt-4 max-w-[46ch] text-body text-ink-700">
          This page does not exist, or it wandered off like everything else
          in the desert. Search below to get back on track.
        </p>
        <form
          action="/experiences"
          method="get"
          role="search"
          aria-label="Search experiences"
          className="mt-8 flex w-full max-w-md gap-2.5"
        >
          <label className="flex h-12 flex-1 items-center gap-2.5 rounded-xl border border-line bg-sheet px-4 focus-within:border-ink focus-within:ring-2 focus-within:ring-orange/25">
            <Search className="h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
            <span className="sr-only">Search experiences</span>
            <input
              type="search"
              name="q"
              placeholder="Search experiences…"
              className="w-full bg-transparent text-body text-ink placeholder:text-ink-500 focus:outline-none"
            />
          </label>
          <button type="submit" className="btn btn-primary btn-lg">
            <span className="btn-pip" aria-hidden="true" />
            Search
          </button>
        </form>
        <div className="mt-10 flex flex-wrap justify-center gap-5 text-meta">
          {[
            { href: "/destinations", label: "Destinations" },
            { href: "/experiences", label: "All experiences" },
            { href: "/planner", label: "Trip planner" },
            { href: "/how-it-works", label: "How it works" },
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
          <WhatsAppButton message="Hi Guidr, I'm looking for a page that seems to be missing." />
        </div>
      </div>
    </div>
  );
}
