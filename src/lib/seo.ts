export const SITE_URL = "https://otronix-track-tread.lovable.app";

export const SITE_TITLE = "Otronix | Engineered Rubber Solutions for Demanding Industries";

export const SITE_DESCRIPTION =
  "Otronix International LLC supplies rubber track pads, anti-vibration mounts and rubber-to-metal bonded parts for construction equipment and heavy machinery. Manufactured by Movil Rubtech India LLP.";

/** Title, description and Open Graph tags; pass the page path to add og:url. */
export function pageMeta(title: string, description: string, path?: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    ...(path ? [{ property: "og:url", content: `${SITE_URL}${path}` }] : []),
    { name: "twitter:card", content: "summary_large_image" },
  ];
}

/** Canonical link for a leaf route. Never use it in the root route. */
export function canonical(path: string) {
  return [{ rel: "canonical", href: `${SITE_URL}${path}` }];
}
