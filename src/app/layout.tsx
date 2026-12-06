import type { Metadata, Viewport } from "next";
import { Outfit, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://guidr.tangison.com"),
  title: {
    default: "Guidr: Guided tours and activities in Namibia",
    template: "%s · Guidr",
  },
  description:
    "Guided Namibia tours from local operators. Honest prices, WhatsApp-first booking. Launching at the coast: Swakopmund and Walvis Bay.",
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Namibia tours",
    "Swakopmund activities",
    "Walvis Bay tours",
    "Sossusvlei",
    "guided tours",
    "Etosha safari",
    "Namibia travel",
  ],
  authors: [{ name: "Guidr" }],
  openGraph: {
    title: "Guidr: Guided tours and activities in Namibia",
    description:
      "Guided Namibia tours from local operators. Honest prices, WhatsApp-first booking. Launching at the coast: Swakopmund and Walvis Bay.",
    url: "https://guidr.tangison.com",
    siteName: "Guidr",
    type: "website",
    locale: "en_NA",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Guidr: Namibia, guided without the middleman.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guidr: Guided tours and activities in Namibia",
    description:
      "Curated local operators, honest prices, WhatsApp-first booking.",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#08080A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} ${jakarta.variable} font-sans antialiased bg-paper text-ink min-h-screen flex flex-col overflow-x-hidden`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:top-3 focus:left-3 focus:bg-ink focus:text-paper focus:px-4 focus:py-2 focus:rounded-lg"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1 overflow-x-hidden w-full max-w-full">
          {children}
        </main>
        <SiteFooter />
        <Toaster />
      </body>
    </html>
  );
}
