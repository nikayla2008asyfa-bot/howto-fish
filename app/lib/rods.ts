import type { Tier } from "./fish";

export interface Rod {
  id: string;
  name: string;
  price: number;
  icon: string;
  tiers: Tier[];
}

/** Gambar: public/rods/<id>.png */
export const rodImage = (id: string) => `/rods/${id}.png`;

export const RODS: Rod[] = [
  { id: "basic", name: "Basic", price: 10, icon: "🎣", tiers: ["trash", "common"] },
  { id: "bamboo", name: "Bamboo", price: 30, icon: "🎋", tiers: ["trash", "common", "uncommon"] },
  { id: "fiberglass", name: "Fiberglass", price: 90, icon: "🎣", tiers: ["trash", "common", "uncommon", "rare"] },
  { id: "carbon", name: "Carbon", price: 270, icon: "🪝", tiers: ["common", "uncommon", "rare"] },
  { id: "professional", name: "Professional", price: 950, icon: "🏆", tiers: ["uncommon", "rare", "blessed"] },
];

export const ROD_BY_ID: Record<string, Rod> = Object.fromEntries(RODS.map((r) => [r.id, r]));
