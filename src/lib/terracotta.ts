const image0 = { url: "/images/products/terracotta-jali/jali-zebra-illustrative.jpg" };
const image1 = { url: "/images/products/terracotta-jali/jali-swastik-illustrative.jpg" };
const image2 = { url: "/images/products/terracotta-jali/jali-four-petal-illustrative.jpg" };
const image3 = { url: "/images/products/terracotta-jali/jali-amber-illustrative.jpg" };
const image4 = { url: "/images/products/terracotta-jali/jali-opel-illustrative.jpg" };
const image5 = { url: "/images/products/terracotta-jali/jali-slice-illustrative.jpg" };
const image6 = { url: "/images/products/terracotta-jali/jali-topaz-illustrative.jpg" };
const image7 = { url: "/images/products/terracotta-jali/jali-cube-illustrative.jpg" };
const image8 = { url: "/images/products/terracotta-jali/jali-white-petal-illustrative.jpg" };
const image9 = { url: "/images/products/terracotta-jali/jali-white-amber-illustrative.jpg" };
const image10 = { url: "/images/products/terracotta-jali/jali-leaf-illustrative.jpg" };
const image11 = { url: "/images/products/terracotta-jali/jali-w-illustrative.jpg" };
const image12 = { url: "/images/products/terracotta-jali/jali-circle-illustrative.jpg" };
const image13 = { url: "/images/products/terracotta-jali/jali-pearl-illustrative.jpg" };
const image14 = { url: "/images/products/terracotta-jali/jali-lotus-illustrative.jpg" };
const image15 = { url: "/images/products/terracotta-jali/jali-square-illustrative.jpg" };
const image16 = { url: "/images/products/terracotta-jali/jali-diamond-illustrative.jpg" };
const image17 = { url: "/images/products/terracotta-jali/jali-zebra-2-illustrative.jpg" };
const image18 = { url: "/images/products/terracotta-jali/jali-camp-illustrative.jpg" };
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
