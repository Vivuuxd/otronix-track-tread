import { describe, expect, it } from "vitest";

import { catalog, categories, filterCatalog, productBySlug, relatedProducts } from "@/data/catalog";
import { PRODUCT_INTERESTS } from "@/lib/quote.schema";

describe("product catalogue", () => {
  it("gives every product a unique page address, a real category and a photo", () => {
    expect(new Set(catalog.map((product) => product.slug)).size).toBe(catalog.length);
    for (const product of catalog) {
      expect(categories.some((category) => category.id === product.categoryId)).toBe(true);
      expect(product.images.length).toBeGreaterThan(0);
      expect(PRODUCT_INTERESTS).toContain(product.name);
    }
  });

  it("filters by category, application and search text", () => {
    const pavers = filterCatalog({ category: "paver-track-pads" });
    expect(pavers.map((product) => product.slug)).toEqual([
      "rubber-paver-track-pad",
      "pu-paver-track-pad",
      "pu-four-hole-paver-track-pad",
    ]);
    expect(filterCatalog({ application: "crushers" }).map((product) => product.slug)).toEqual([
      "crusher-mount",
      "cylindrical-crusher-mount",
      "sandwich-mount",
    ]);
    // A machine model from the catalogue's fitment table finds its pad.
    expect(filterCatalog({ q: "zaxis 470" }).map((product) => product.slug)).toEqual([
      "clip-on-excavator-track-pad",
    ]);
    expect(filterCatalog({ q: "no such part" })).toEqual([]);
  });

  it("sorts by name when asked", () => {
    const names = filterCatalog({ sort: "name-asc" }).map((product) => product.name);
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("suggests related products from the same family first and never the product itself", () => {
    const product = productBySlug("clip-on-excavator-track-pad");
    if (!product) throw new Error("missing product");
    const related = relatedProducts(product);
    expect(related).toHaveLength(3);
    expect(related[0]?.slug).toBe("bolt-on-excavator-track-pad");
    expect(related.some((item) => item.slug === product.slug)).toBe(false);
  });
});
