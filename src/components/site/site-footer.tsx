import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { GuidrLockup } from "@/components/site/logo";
import { WHATSAPP_NUMBER } from "@/lib/whatsapp";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "Explore",
    links: [
      { href: "/destinations", label: "Destinations" },
      { href: "/experiences", label: "Experiences" },
      { href: "/experiences?category=adventure", label: "Adventure" },
      { href: "/experiences?category=wildlife", label: "Wildlife" },
      { href: "/experiences?category=stargazing", label: "Stargazing" },
    ],
  },
  {
    title: "Platform",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/planner", label: "Trip planner" },
      { href: "/for-operators", label: "For operators" },
      { href: "/about", label: "About" },
      { href: "/brand", label: "Brand" },
    ],
  },
  {
    title: "Policies",
    links: [
      { href: "/terms", label: "Terms of use" },
      { href: "/privacy-policy", label: "Privacy policy" },
      { href: "/legal/cancellation", label: "Cancellation" },
      { href: "/legal/operator-agreement", label: "Operator agreement" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#08080A] text-[#F6F4EF] border-t border-white/10">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10 py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <GuidrLockup
              className="h-11 w-auto"
              color="#F6F4EF"
              accent="#FF661A"
            />
            <p className="mt-6 text-body text-[#F6F4EF]/75">
              Guided tours and expeditions across Namibia, run directly by local
              operators at published rates.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-5 text-meta font-medium">
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  "Hi Guidr, I have a question about a tour."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F6F4EF] hover:text-[#FF661A] transition-colors"
              >
                WhatsApp
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com/getguidr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F6F4EF]/75 hover:text-[#F6F4EF] transition-colors"
              >
                Instagram
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://facebook.com/getguidr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F6F4EF]/75 hover:text-[#F6F4EF] transition-colors"
              >
                Facebook
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="text-meta font-semibold text-[#F6F4EF]/55 mb-5">
                {col.title}
              </h3>
              <ul className="space-y-3.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-meta text-[#F6F4EF]/80 hover:text-[#F6F4EF] transition-colors underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-meta text-[#F6F4EF]/55">
            © {new Date().getFullYear()} Guidr, Swakopmund and Walvis Bay, Namibia.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="https://tangison.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-meta font-medium text-[#F6F4EF]/80 hover:text-[#FF661A] transition-colors underline-offset-4 hover:underline"
            >
              Back to tangison.com
              <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
            </a>
            <a
              href="https://tangison.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-meta text-[#F6F4EF]/55 hover:text-[#F6F4EF]/85 transition-colors"
            >
              Made by Tangison Studio
              <img
                src="/brand/tangison-light-64.png"
                alt="Tangison Studio"
                width={54}
                height={16}
                className="opacity-75"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
