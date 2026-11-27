import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Press_Start_2P, Space_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/components/providers/Providers";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { EggsHost } from "@/components/fun/EggsHost";
import { prefsBootScript } from "@/lib/boot-script";
import { profile } from "@/data/profile";
import { site } from "@/data/site";
import { SITE_URL } from "@/lib/utils";
import { validateContent } from "@/data/validate";
import "./globals.css";

// Fail the build early if any JSON content in src/content is invalid.
validateContent();

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Spec asks for Clash Display or Space Grotesk; Space Grotesk ships with Google Fonts.
const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-display-face", display: "swap", weight: ["500", "600", "700"] });
// Mono is only used for small labels, so it is not preloaded (keeps the first paint lean).
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap", weight: ["400", "500", "600"], preload: false });
// Only downloaded when Retro mode actually uses it.
const pixel = Press_Start_2P({ subsets: ["latin"], variable: "--font-press-start", weight: "400", preload: false, display: "swap" });

const title = `${profile.name} | ${profile.role}`;
const description = profile.shortBio;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description,
  applicationName: `${profile.name} Portfolio`,
  authors: [{ name: profile.name }],
  keywords: site.meta.keywords,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: profile.name,
    title,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAFAF7" },
    { media: "(prefers-color-scheme: dark)", color: "#0B0B12" },
  ],
};

export default function RootLayout({
  children,
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable} ${mono.variable} ${pixel.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: prefsBootScript }} />
      </head>
      <body>
        <Providers>
          <a
            href="#main"
            className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-full bg-primary px-4 py-2 font-semibold text-on-primary transition-transform focus:translate-y-0"
          >
            {site.nav.skipLink}
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer />
          {modal}
          <EggsHost />
        </Providers>
        {/* Vercel Analytics only exists on Vercel deployments; skip it elsewhere to avoid a 404. */}
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
