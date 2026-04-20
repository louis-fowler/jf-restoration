export type ItemDimension = {
  label: string;
  value: string;
};

export type Item = {
  id: string;
  slug: string;
  name: string;
  price: number | null;
  sold: boolean;
  description: string;
  dimensions: ItemDimension[];
  images: string[];
  category: string;
  tags: string[];
  dateAdded?: string; // ISO 8601, set on creation
};

const ITEMS: Item[] = [
  {
    id: "1",
    slug: "art-deco-rimu-bookcase",
    name: "Art Deco Rimu Bookcase",
    price: 343,
    sold: false,
    description:
      "French-inspired Art Deco Rimu free standing bookcase. Project built rimu with ribs and frame construction. Beautiful warm honey-toned rimu timber with classic Art Deco styling. Professionally restored with traditional shellac finish.",
    dimensions: [
      { label: "Height", value: "1570mm" },
      { label: "Width", value: "795mm" },
      { label: "Depth", value: "380mm" },
      { label: "Top shelf space", value: "270mm" },
      { label: "Top shelf width", value: "375mm" },
      { label: "Middle shelf depth", value: "370mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Art+Deco+Bookcase",
      "https://placehold.co/600x450/b8a88a/696444?text=Side+View",
      "https://placehold.co/600x450/d8c8aa/896664?text=Detail",
      "https://placehold.co/600x450/c0a880/796040?text=Close+Up",
    ],
    category: "Bookcases",
    tags: [],
  },
  {
    id: "2",
    slug: "small-art-deco-rimu-bookcase",
    name: "Small Art Deco Rimu Bookcase",
    price: 343,
    sold: true,
    description:
      "Compact Art Deco Rimu bookcase with beautiful timber grain. Ideal for a study or living area. Professionally restored to a high standard with shellac finish.",
    dimensions: [
      { label: "Height", value: "1200mm" },
      { label: "Width", value: "620mm" },
      { label: "Depth", value: "300mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Small+Bookcase",
      "https://placehold.co/600x450/b8a88a/696444?text=Side+View",
    ],
    category: "Bookcases",
    tags: [],
  },
  {
    id: "3",
    slug: "single-mahogany-bedside-cabinet",
    name: "Single Mahogany Bedside Cabinet",
    price: 185,
    sold: false,
    description:
      "Single door mahogany bedside cabinet in excellent restored condition. Rich dark timber with smooth shellac finish. A classic piece for any bedroom with a small drawer above and cupboard below.",
    dimensions: [
      { label: "Height", value: "620mm" },
      { label: "Width", value: "420mm" },
      { label: "Depth", value: "350mm" },
    ],
    images: [
      "https://placehold.co/600x450/8b5e3c/f5ece4?text=Mahogany+Cabinet",
      "https://placehold.co/600x450/7a4e2c/f5ece4?text=Cabinet+Open",
    ],
    category: "Cabinets",
    tags: [],
  },
  {
    id: "4",
    slug: "mid-century-glass-coffee-table",
    name: "Mid Century Glass Coffee Table",
    price: 180,
    sold: false,
    description:
      "Mid century modern coffee table with glass top and solid timber legs. Clean lines and functional design. Fully restored with a clear lacquer finish. Versatile piece that suits both modern and traditional interiors.",
    dimensions: [
      { label: "Height", value: "420mm" },
      { label: "Length", value: "1050mm" },
      { label: "Width", value: "550mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Glass+Coffee+Table",
      "https://placehold.co/600x450/b8a88a/696444?text=Table+Detail",
    ],
    category: "Tables",
    tags: [],
  },
  {
    id: "5",
    slug: "retro-ply-coffee-table",
    name: "Retro Ply Coffee Table",
    price: 138,
    sold: false,
    description:
      "Retro style ply coffee table with distinctive mid-century styling and tapered legs. Professionally restored with a durable lacquer finish. A great conversation piece for any lounge.",
    dimensions: [
      { label: "Height", value: "380mm" },
      { label: "Length", value: "900mm" },
      { label: "Width", value: "500mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Retro+Coffee+Table",
      "https://placehold.co/600x450/d0c09a/896654?text=Leg+Detail",
    ],
    category: "Tables",
    tags: [],
  },
  {
    id: "6",
    slug: "art-deco-rimu-lowboy",
    name: "Art Deco Rimu Lowboy",
    price: 486,
    sold: false,
    description:
      "Stunning Art Deco Rimu lowboy with four drawers and beautiful carved timber pulls. Beautiful timber grain with period-correct hardware. Fully restored to an excellent standard with a rich shellac finish.",
    dimensions: [
      { label: "Height", value: "850mm" },
      { label: "Width", value: "950mm" },
      { label: "Depth", value: "470mm" },
      { label: "Drawer depth", value: "340mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Art+Deco+Lowboy",
      "https://placehold.co/600x450/b8a88a/696444?text=Drawer+Detail",
      "https://placehold.co/600x450/d8c8aa/896664?text=Top+View",
    ],
    category: "Drawers & Cabinets",
    tags: [],
  },
  {
    id: "7",
    slug: "kauri-chest-of-drawers",
    name: "Kauri Chest of Drawers",
    price: 520,
    sold: false,
    description:
      "Beautiful New Zealand kauri chest of drawers with five graduated drawers. Stunning natural grain with warm honey tones. Expertly restored with traditional shellac finish. A rare find in this condition.",
    dimensions: [
      { label: "Height", value: "1100mm" },
      { label: "Width", value: "800mm" },
      { label: "Depth", value: "460mm" },
    ],
    images: [
      "https://placehold.co/600x450/d4b896/8b6644?text=Kauri+Chest",
      "https://placehold.co/600x450/c4a886/7b5634?text=Drawer+Front",
      "https://placehold.co/600x450/e4c8a6/9b7654?text=Grain+Detail",
    ],
    category: "Drawers & Cabinets",
    tags: [],
  },
  {
    id: "8",
    slug: "victorian-writing-desk",
    name: "Victorian Writing Desk",
    price: 650,
    sold: true,
    description:
      "Elegant Victorian writing desk with leather inlay top and carved timber detail. Dark stained timber in beautiful condition. A remarkable piece that has been carefully restored to its original glory.",
    dimensions: [
      { label: "Height", value: "760mm" },
      { label: "Width", value: "1200mm" },
      { label: "Depth", value: "650mm" },
    ],
    images: [
      "https://placehold.co/600x450/5c3d2e/f5ece4?text=Victorian+Desk",
      "https://placehold.co/600x450/4c2d1e/f5ece4?text=Leather+Inlay",
      "https://placehold.co/600x450/6c4d3e/f5ece4?text=Side+View",
    ],
    category: "Desks",
    tags: [],
  },
  {
    id: "9",
    slug: "rimu-hall-table",
    name: "Rimu Hall Table",
    price: 220,
    sold: false,
    description:
      "Elegant rimu hall table with a single drawer and lower shelf. Slender tapered legs and clean lines make this a versatile piece. Fully restored with shellac finish.",
    dimensions: [
      { label: "Height", value: "780mm" },
      { label: "Width", value: "900mm" },
      { label: "Depth", value: "320mm" },
    ],
    images: [
      "https://placehold.co/600x450/c8b89a/796554?text=Hall+Table",
      "https://placehold.co/600x450/b8a88a/696444?text=Drawer+Detail",
    ],
    category: "Tables",
    tags: [],
  },
];

/** Hardcoded fallback used when S3 is not configured (local dev). */
export function getItems(): Item[] {
  return ITEMS;
}

/**
 * Fetches items from S3 when S3_BUCKET_URL is set, otherwise falls back to
 * the hardcoded list. Use this in all server components.
 */
export async function fetchItems(): Promise<Item[]> {
  const bucketUrl = process.env.S3_BUCKET_URL;
  if (!bucketUrl) return getItems();

  try {
    const res = await fetch(`${bucketUrl}/items.json`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return getItems();
    return res.json();
  } catch {
    return getItems();
  }
}
