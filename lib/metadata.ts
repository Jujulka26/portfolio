import type { Metadata } from "next";
import { siteUrl } from "./site";

const picture = { url: `${siteUrl}/opengraph-image.jpg`, width: 1200, height: 630 };

/** Title, description and address of one page, also for link previews. */
export const pageMetadata = (title: string, description: string, path: string): Metadata => ({
  title,
  description,
  alternates: { canonical: `${siteUrl}${path}` },
  openGraph: { type: "website", url: `${siteUrl}${path}`, title, description, images: [picture] },
});
