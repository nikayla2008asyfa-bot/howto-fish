export type Tier = "trash" | "common" | "uncommon" | "rare" | "blessed";
export const TIERS: Tier[] = ["trash", "common", "uncommon", "rare", "blessed"];

/** Peluang dasar tiap tier. Dinormalkan ke tier yang boleh ditangkap pancingan. Ubah di sini kalau mau. */
export const TIER_META: Record<Tier, { label: string; color: string; weight: number }> = {
  trash: { label: "Trash", color: "#a3acb1", weight: 40 },
  common: { label: "Common", color: "#ffffff", weight: 30 },
  uncommon: { label: "Uncommon", color: "#5dffa0", weight: 18 },
  rare: { label: "Rare", color: "#5aa8ff", weight: 9 },
  blessed: { label: "Blessed", color: "#ffd54a", weight: 3 },
};

export interface Fish {
  id: string;
  name: string;
  tier: Tier;
  price: number;
  emoji: string;
  desc: string;
}

/** Gambar: taruh di public/fish/<id>.png (ganti file decoy dengan aslinya, nama sama). */
export const fishImage = (id: string) => `/fish/${id}.png`;

export const FISH: Fish[] = [
  { id: "sepatu", name: "Sepatu", tier: "trash", price: 2, emoji: "👟", desc: "Sepatu bekas yang sudah lama tenggelam." },
  { id: "ban", name: "Ban", tier: "trash", price: 2, emoji: "🛞", desc: "Ban bekas penuh lumpur." },
  { id: "kaos-kaki", name: "Kaos Kaki", tier: "trash", price: 2, emoji: "🧦", desc: "Kaos kaki basah. Pemiliknya entah di mana." },
  { id: "handuk", name: "Handuk", tier: "trash", price: 2, emoji: "🧻", desc: "Handuk yang malah makin basah." },
  { id: "kaleng-minuman", name: "Kaleng Minuman", tier: "trash", price: 2, emoji: "🥤", desc: "Kaleng minuman kosong." },
  { id: "kaleng", name: "Kaleng", tier: "trash", price: 2, emoji: "🥫", desc: "Kaleng biasa yang berkarat." },

  { id: "nila", name: "Nila", tier: "common", price: 3, emoji: "🐟", desc: "Ikan air tawar yang mudah ditemukan." },
  { id: "mujair", name: "Mujair", tier: "common", price: 3, emoji: "🐟", desc: "Saudara dekat nila, tahan banting." },
  { id: "lele", name: "Lele", tier: "common", price: 4, emoji: "🐟", desc: "Berkumis dan suka lumpur." },
  { id: "ikan-mas", name: "Ikan Mas", tier: "common", price: 4, emoji: "🐠", desc: "Ikan jinak berwarna keemasan." },
  { id: "wader", name: "Wader", tier: "common", price: 3, emoji: "🐟", desc: "Ikan kecil yang berenang bergerombol." },
  { id: "bawal", name: "Bawal", tier: "common", price: 5, emoji: "🐟", desc: "Ikan pipih yang lincah." },

  { id: "gurame", name: "Gurame", tier: "uncommon", price: 8, emoji: "🐟", desc: "Ikan besar yang tenang dan lezat." },
  { id: "patin", name: "Patin", tier: "uncommon", price: 6, emoji: "🐟", desc: "Ikan berdaging lembut dari sungai." },
  { id: "belut", name: "Belut", tier: "uncommon", price: 7, emoji: "🐍", desc: "Licin dan susah dipegang." },
  { id: "gabus", name: "Gabus", tier: "uncommon", price: 7, emoji: "🐟", desc: "Predator rawa yang galak." },
  { id: "baung", name: "Baung", tier: "uncommon", price: 9, emoji: "🐟", desc: "Lele sungai dengan sirip tajam." },
  { id: "belida", name: "Belida", tier: "uncommon", price: 10, emoji: "🐟", desc: "Ikan pipih perak yang cukup langka." },

  { id: "sidat", name: "Sidat", tier: "rare", price: 20, emoji: "🐍", desc: "Penjelajah antar sungai dan laut." },
  { id: "arwana", name: "Arwana", tier: "rare", price: 50, emoji: "🐉", desc: "Naga air dengan sisik berkilau." },
  { id: "hampala", name: "Hampala", tier: "rare", price: 28, emoji: "🐟", desc: "Pemburu cepat dengan bercak hitam." },
  { id: "ikan-mas-koi", name: "Ikan Mas Koi", tier: "rare", price: 35, emoji: "🎏", desc: "Ikan hias bercorak indah." },
  { id: "red-devil", name: "Red Devil", tier: "rare", price: 24, emoji: "😈", desc: "Ikan agresif berwarna merah menyala." },

  { id: "arapaima", name: "Arapaima", tier: "blessed", price: 80, emoji: "🐋", desc: "Raksasa air tawar dari Amazon." },
  { id: "red-tail-catfish", name: "Red Tail Catfish", tier: "blessed", price: 60, emoji: "🐠", desc: "Lele raksasa berekor merah." },
  { id: "lohan", name: "Lohan", tier: "blessed", price: 100, emoji: "👑", desc: "Ikan hias dengan benjolan keberuntungan." },
];

export const FISH_BY_ID: Record<string, Fish> = Object.fromEntries(FISH.map((f) => [f.id, f]));

export function rollFish(allowed: Tier[]): Fish {
  const total = allowed.reduce((s, t) => s + TIER_META[t].weight, 0);
  let r = Math.random() * total;
  let tier = allowed[allowed.length - 1];
  for (const t of allowed) {
    r -= TIER_META[t].weight;
    if (r < 0) {
      tier = t;
      break;
    }
  }
  const pool = FISH.filter((f) => f.tier === tier);
  return pool[Math.floor(Math.random() * pool.length)];
}
