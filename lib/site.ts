/** The folder the site is served from, like "/portfolio". Empty when it has its own address. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? process.env.BASE_PATH ?? "";

/** The address without the folder. Next.js adds the folder to page and picture links by itself. */
export const siteOrigin = process.env.SITE_ORIGIN ?? "http://localhost:3000";

/** The public address, used for sharing previews and the sitemap. */
export const siteUrl = `${siteOrigin}${basePath}`;

/** The address of a file in /public. Full links stay as they are. */
export const publicFile = (path: string) => (path.startsWith("/") ? `${basePath}${path}` : path);
