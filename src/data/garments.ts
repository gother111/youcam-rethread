export type GarmentId = "indigo" | "wool" | "linen";

export interface Garment {
  id: GarmentId;
  name: string;
  price: string;
  productImage: string;
  fixtureResult: string;
  facts: {
    chest: string;
    length: string;
    condition: string;
    material: string;
    returns: string;
  };
}

export const garments: readonly Garment[] = [
  {
    id: "indigo",
    name: "Indigo chore jacket",
    price: "€68",
    productImage: "/assets/indigo-chore-jacket.png",
    fixtureResult: "/assets/model-virtual-try-on.png",
    facts: {
      chest: "112 cm",
      length: "72 cm",
      condition: "Very good",
      material: "Cotton twill",
      returns: "14 days",
    },
  },
  {
    id: "wool",
    name: "Wool field coat",
    price: "€94",
    productImage: "/assets/wool-field-coat.png",
    fixtureResult: "/assets/model-wool-field-coat.png",
    facts: {
      chest: "116 cm",
      length: "80 cm",
      condition: "Excellent",
      material: "Wool blend",
      returns: "14 days",
    },
  },
  {
    id: "linen",
    name: "Washed linen overshirt",
    price: "€52",
    productImage: "/assets/washed-linen-overshirt.png",
    fixtureResult: "/assets/model-washed-linen-overshirt.png",
    facts: {
      chest: "114 cm",
      length: "74 cm",
      condition: "Good",
      material: "European linen",
      returns: "7 days",
    },
  },
] as const;

export function garmentById(id: GarmentId): Garment {
  const garment = garments.find((item) => item.id === id);
  if (!garment) throw new Error(`Unknown garment: ${id}`);
  return garment;
}
