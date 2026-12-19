import { footer, site, socialLinks } from "@/data/site";
import { about } from "@/data/home";

/**
 * Vercel sets these during the build. Only the production deployment gets a public address;
 * preview deployments stay out of search engines.
 */
const vercelUrl =
  process.env.VERCEL_ENV === "production" && process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : undefined;

/** Public origin, e.g. https://example.com. Canonical URLs are only emitted when it is known. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") || vercelUrl;
export const baseUrl = siteUrl ?? "http://localhost:3000";

/** The original page title, unchanged. */
export const pageTitle = "CODE ASIA - Index";

/** The original description was empty; this is the first sentence of the About section. */
export const pageDescription = about.paragraphs[0].split(". ")[0] + ".";

export function structuredData() {
  const orgId = `${baseUrl}/#organization`;
  const siteId = `${baseUrl}/#website`;
  const address = {
    "@type": "PostalAddress",
    streetAddress: footer.address[0],
    addressLocality: "Kurunegala",
    addressCountry: "LK",
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Opening hours are left out: the site states two different sets.
        "@type": ["Organization", "LocalBusiness"],
        "@id": orgId,
        name: site.name,
        url: `${baseUrl}/`,
        logo: `${baseUrl}${site.logo}`,
        image: `${baseUrl}${site.logo}`,
        description: pageDescription,
        email: site.email,
        telephone: site.phones,
        address,
        sameAs: [...new Set(socialLinks.map((link) => link.href))],
      },
      { "@type": "WebSite", "@id": siteId, url: `${baseUrl}/`, name: site.name, inLanguage: "en", publisher: { "@id": orgId } },
      {
        "@type": "WebPage",
        "@id": `${baseUrl}/#webpage`,
        url: `${baseUrl}/`,
        name: pageTitle,
        description: pageDescription,
        isPartOf: { "@id": siteId },
        about: { "@id": orgId },
        inLanguage: "en",
      },
      ...footer.services.items.map(({ label }) => ({
        "@type": "Service",
        name: label,
        provider: { "@id": orgId },
      })),
    ],
  };
}
