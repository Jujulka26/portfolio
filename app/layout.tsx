import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { profile } from "@/lib/content";
import { siteOrigin, siteUrl } from "@/lib/site";
import "./styles/base.css";
import "./styles/demos.css";
import "@/themes/premium.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--figtree" });

const title = `${profile.name} · ${profile.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title,
  description: profile.intro,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: { type: "website", url: `${siteUrl}/`, siteName: profile.name, title, description: profile.intro },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0d0e10", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="premium" data-scroll-behavior="smooth" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
