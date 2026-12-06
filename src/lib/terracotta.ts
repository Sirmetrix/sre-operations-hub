import image0 from "@/assets/jali-zebra.asset.json";
import image1 from "@/assets/jali-swastik.asset.json";
import image2 from "@/assets/jali-four-petal.asset.json";
import image3 from "@/assets/jali-amber.asset.json";
import image4 from "@/assets/jali-opel.asset.json";
import image5 from "@/assets/jali-slice.asset.json";
import image6 from "@/assets/jali-topaz.asset.json";
import image7 from "@/assets/jali-cube.asset.json";
import image8 from "@/assets/jali-white-petal.asset.json";
import image9 from "@/assets/jali-white-amber.asset.json";
import image10 from "@/assets/jali-leaf.asset.json";
import image11 from "@/assets/jali-w.asset.json";
import image12 from "@/assets/jali-circle.asset.json";
import image13 from "@/assets/jali-pearl.asset.json";
import image14 from "@/assets/jali-lotus.asset.json";
import image15 from "@/assets/jali-square.asset.json";
import image16 from "@/assets/jali-diamond.asset.json";
import image17 from "@/assets/jali-zebra-2.asset.json";
import image18 from "@/assets/jali-camp.asset.json";
export type Series = "Terracotta" | "White";

export interface JaliDesign {
  slug: string;
  name: string;
  series: Series;
  /** AI-generated illustrative design interpretation, not verified stock photography. */
  images: { src: string; alt: string }[];
}

/** Existing design names, with user-authorized illustrative imagery. */
const NAMES = [
  "Zebra", "Swastik", "Four Petal", "Amber", "Opel", "Slice", "Topaz", "Cube", "White Petal",
  "White Amber", "Leaf", "W", "Circle", "Pearl", "Lotus", "Square", "Diamond", "Zebra 2", "Camp",
] as const;

const slugify = (n: string) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const DESIGN_IMAGES = [image0.url, image1.url, image2.url, image3.url, image4.url, image5.url, image6.url, image7.url, image8.url, image9.url, image10.url, image11.url, image12.url, image13.url, image14.url, image15.url, image16.url, image17.url, image18.url];

export const JALI_DESIGNS: JaliDesign[] = NAMES.map((name, index) => ({
  slug: slugify(name),
  name,
  series: name.startsWith("White") ? "White" : "Terracotta",
  images: [{ src: DESIGN_IMAGES[index] ?? image0.url, alt: `${name} jali — AI-generated illustrative design` }],
}));

export const JALI_APPLICATIONS = [
  "Balcony screens",
  "Exterior elevations",
  "Interior partitions",
  "Boundary walls",
  "Decorative facades",
  "Ventilation screens",
];

export function getDesign(slug: string) {
  return JALI_DESIGNS.find((d) => d.slug === slug);
}
