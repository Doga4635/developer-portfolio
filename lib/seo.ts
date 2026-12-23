import type { Metadata } from "next";

export const siteName = "Doğa Ünal | Software Developer";

function getProductionOrigin(): URL | null {
  const value = process.env.SITE_URL;
  if (process.env.VERCEL_ENV !== "production" || !value) return null;

  // Accept a bare HTTPS domain only. Do not derive URLs from deployment hosts.
  if (!/^https:\/\/[a-z0-9.-]+(?::443)?\/?$/i.test(value)) return null;
  if (!URL.canParse(value)) return null;
  const url = new URL(value);

  const labels = url.hostname.split(".");
  const validLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
  if (
    url.hostname.length > 253 ||
    labels.length < 2 ||
    !labels.every((label) => validLabel.test(label)) ||
    /\.(?:\d+|localhost|local|invalid|test|example|internal)$/.test(url.hostname)
  ) {
    return null;
  }

  return url;
}

export const productionOrigin = getProductionOrigin();
export const shouldIndex = productionOrigin !== null;

export function pageMetadata(
  path: "/" | `/projects/${string}`,
  title: string,
  description: string,
): Metadata {
  const url = productionOrigin ? new URL(path, productionOrigin) : undefined;
  return {
    title,
    description,
    alternates: url ? { canonical: url } : undefined,
    openGraph: {
      title,
      description,
      siteName,
      type: "website",
      url,
    },
  };
}
