import { describe, expect, it } from "vitest";
import { garmentById, garments } from "../src/data/garments";

describe("garment catalog", () => {
  it("keeps every one-of-one garment paired with product and fixture-result assets", () => {
    expect(garments).toHaveLength(3);
    for (const garment of garments) {
      expect(garment.productImage).toMatch(/^\/assets\/.+\.png$/);
      expect(garment.fixtureResult).toMatch(/^\/assets\/model-.+\.png$/);
      expect(garment.facts.chest).toMatch(/cm$/);
    }
  });

  it("resolves stable catalog IDs", () => {
    expect(garmentById("indigo").name).toBe("Indigo chore jacket");
    expect(garmentById("wool").price).toBe("€94");
  });
});
