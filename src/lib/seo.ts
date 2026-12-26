export const SITE_TITLE = "Otronix | Rubber Track Pads & Anti-Vibration Solutions";

export const SITE_DESCRIPTION =
  "Otronix supplies rubber track pads and anti-vibration products for heavy machinery to US customers. Manufactured by Movil Rubtech India LLP.";

export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
