import type { Metadata } from "next";
import { Archivo, Figtree, JetBrains_Mono } from "next/font/google";
import { Contact } from "@/components/Contact";
import { Nav } from "@/components/Nav";
import { keepColorMode } from "@/lib/color-mode";
import { profile } from "@/lib/content";
import { siteOrigin, siteUrl } from "@/lib/site";
import { keepTextSize } from "@/lib/text-size";
import "./styles/base.css";
import "./styles/demos.css";
import "./styles/home.css";
import "./styles/motion.css";
import "./styles/sections.css";
import "@/themes/neo-swiss.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--figtree" });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--archivo" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });

const title = `${profile.name} · ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: title, template: `%s · ${profile.name}` },
  description: profile.intro,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: { type: "website", url: `${siteUrl}/`, siteName: profile.name, title, description: profile.intro },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="neo-swiss" data-scroll-behavior="smooth" className={`${figtree.variable} ${archivo.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: keepTextSize + ";" + keepColorMode }} />
        <a className="btn skip" href="#main">Skip to content</a>
        <Nav name={profile.name} />
        <main id="main">{children}</main>
        <Contact profile={profile} />
      </body>
    </html>
  );
}
