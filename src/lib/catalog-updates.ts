/**
 * Paver Blocks are rebuilt from Madhav's Paver.pdf catalogue (16 pages,
 * one design per page, PaverTech by Atulya Concretes): real names
 * (Rock 10x5, Diamond Paver, ...), printed dimensions/coverage, colour
 * options and photographs cropped cleanly from the PDF (installation
 * close-up + single-tile shot, see src/lib/paver-images.ts). The old
 * placeholder "New Catalogue Design A-P" entries and their random
 * photographs are gone.
 *
 * Cladding Bricks + terracotta cover still come from the
 * ch7nces/sre-operations-hub update: photographs served from Madhav's
 * published Lovable project (https://sre-operations-compass.lovable.app,
 * verified 200 for all assets), with downloaded copies in
 * public/images/catalog/ (see `localImage`).
 *
 * These designs REPLACE the old Paver Blocks / Cladding Bricks designs
 * on the public site (see mapSiteProducts in src/lib/site-data.tsx and
 * PDF_CATALOGUE filtering). On a paver product page, `dimensions` are
 * the selectable size options and `colours` the selectable colour
 * options; both go into the WhatsApp enquiry.
 */
import { PAVER_IMAGES } from "./paver-images";
import { COVER_BLOCK_IMAGES } from "./cover-block-images";

export interface CatalogUpdateItem {
  slug: string;
  name: string;
  nameHi: string;
  category: "Paver Blocks" | "Cladding Bricks" | "Cover Blocks";
  /** Ported Lovable asset reference file, relative to src/assets/catalog/. */
  assetFile?: string;
  /** Lovable asset path from the ported .asset.json. */
  assetUrl?: string;
  /** Main photograph shown on cards and the product page. */
  image: string;
  /** Second photograph (single tile) for the product gallery, if any. */
  tileImage?: string;
  /** Same photograph as a file in this repo's public/ folder. */
  localImage: string;
  localTileImage?: string;
  /** Selectable dimension options printed in the catalogue. */
  dimensions?: string[];
  /** Selectable colour options printed in the catalogue. */
  colours?: string[];
  /** Selectable grade options (Cover Blocks Small/Medium/Heavy). */
  grades?: string[];
  /** Coverage printed in the catalogue, e.g. "2.85 pieces / sq ft". */
  coverage?: string;
  tagline?: string;
  description: string;
  descriptionHi: string;
}

export const PAVER_CATALOG_UPDATE: CatalogUpdateItem[] = [
  {
    slug: "rock-10x5",
    name: "Rock 10×5",
    nameHi: "रॉक 10×5",
    category: "Paver Blocks",
    image: PAVER_IMAGES["rock-10x5"].install,
    tileImage: PAVER_IMAGES["rock-10x5"].tile,
    localImage: "/images/catalog/pavers/rock-10x5.jpg",
    localTileImage: "/images/catalog/pavers/rock-10x5-tile.jpg",
    dimensions: ["10\" × 5\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Ideal for pathways, driveways, gardens, and residential or commercial areas.",
    description: "Rectangular natural rock-finish paver that can be used as a highlighter as well as a paver, and combined with other rock pavers.",
    descriptionHi: "आयताकार नेचुरल रॉक-फिनिश पेवर, जिसे हाइलाइटर और पेवर दोनों तरह इस्तेमाल कर सकते हैं और दूसरे रॉक पेवर के साथ मिला सकते हैं।",
  },
  {
    slug: "diamond-paver",
    name: "Diamond Paver",
    nameHi: "डायमंड पेवर",
    category: "Paver Blocks",
    image: PAVER_IMAGES["diamond-paver"].install,
    tileImage: PAVER_IMAGES["diamond-paver"].tile,
    localImage: "/images/catalog/pavers/diamond-paver.jpg",
    localTileImage: "/images/catalog/pavers/diamond-paver-tile.jpg",
    dimensions: ["2.85 pieces / sq ft"],
    colours: ["Black", "Grey", "Red", "Customised"],
    coverage: "2.85 pieces / sq ft",
    tagline: "Creates a unique and attractive look.",
    description: "Diamond-shaped versatile paver with a sand-stone finish. Multiple layouts and combinations are possible.",
    descriptionHi: "डायमंड आकार का पेवर, सैंड-स्टोन फिनिश के साथ। कई लेआउट और कॉम्बिनेशन संभव हैं।",
  },
  {
    slug: "parallux-stone",
    name: "Parallux Stone",
    nameHi: "पैरालक्स स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["parallux-stone"].install,
    tileImage: PAVER_IMAGES["parallux-stone"].tile,
    localImage: "/images/catalog/pavers/parallux-stone.jpg",
    localTileImage: "/images/catalog/pavers/parallux-stone-tile.jpg",
    dimensions: ["10\" × 10\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Practical and low-maintenance surface.",
    description: "Parallux paver creates parallel lines when laid in sequence, giving a luxurious look. A multi-texture paver that can be used with highlighters like Rock 10×10 and Pebble Stone.",
    descriptionHi: "पैरालक्स पेवर क्रम में लगाने पर पैरेलल लाइन बनाता है, जिससे लग्ज़री लुक आता है। मल्टी-टेक्सचर पेवर, रॉक 10×10 और पेबल स्टोन जैसे हाइलाइटर के साथ इस्तेमाल हो सकता है।",
  },
  {
    slug: "squareout-stone",
    name: "Squareout Stone",
    nameHi: "स्क्वेयरआउट स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["squareout-stone"].install,
    tileImage: PAVER_IMAGES["squareout-stone"].tile,
    localImage: "/images/catalog/pavers/squareout-stone.jpg",
    localTileImage: "/images/catalog/pavers/squareout-stone-tile.jpg",
    dimensions: ["12\" × 12\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Creates a modern and elegant look.",
    description: "This paver makes multiple squares when laid in a proper sequence. A unique-looking multi-texture paver in 12×12 inch size.",
    descriptionHi: "सही क्रम में लगाने पर यह पेवर कई स्क्वेयर बनाता है। 12×12 इंच साइज़ का यूनिक मल्टी-टेक्सचर पेवर।",
  },
  {
    slug: "rock-10x15",
    name: "Rock 10×15",
    nameHi: "रॉक 10×15",
    category: "Paver Blocks",
    image: PAVER_IMAGES["rock-10x15"].install,
    tileImage: PAVER_IMAGES["rock-10x15"].tile,
    localImage: "/images/catalog/pavers/rock-10x15.jpg",
    localTileImage: "/images/catalog/pavers/rock-10x15-tile.jpg",
    dimensions: ["15\" × 10\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Built for long-lasting performance.",
    description: "Natural rock-finish paver with a single rock covering more than a sq ft of area. Versatile design that can be combined with other rock pavers to make elegant designs.",
    descriptionHi: "नेचुरल रॉक-फिनिश पेवर, एक रॉक एक वर्ग फुट से ज़्यादा एरिया कवर करता है। दूसरे रॉक पेवर के साथ मिलाकर एलिगेंट डिज़ाइन बन सकते हैं।",
  },
  {
    slug: "zigzag-stone",
    name: "Zigzag Stone",
    nameHi: "ज़िगज़ैग स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["zigzag-stone"].install,
    tileImage: PAVER_IMAGES["zigzag-stone"].tile,
    localImage: "/images/catalog/pavers/zigzag-stone.jpg",
    localTileImage: "/images/catalog/pavers/zigzag-stone-tile.jpg",
    dimensions: ["2.88 pieces / sq ft"],
    colours: ["Black", "Grey", "Red", "Customised"],
    coverage: "2.88 pieces / sq ft",
    tagline: "Provides excellent stability.",
    description: "Strong and stylish interlocking concrete paver for durable, attractive outdoor surfaces. Its zigzag pattern provides excellent stability with a modern, distinctive finish.",
    descriptionHi: "मज़बूत और स्टाइलिश इंटरलॉकिंग कंक्रीट पेवर। ज़िगज़ैग पैटर्न बेहतरीन स्थिरता और मॉडर्न फिनिश देता है।",
  },
  {
    slug: "cornish-paver",
    name: "Cornish Paver",
    nameHi: "कॉर्निश पेवर",
    category: "Paver Blocks",
    image: PAVER_IMAGES["cornish-paver"].install,
    tileImage: PAVER_IMAGES["cornish-paver"].tile,
    localImage: "/images/catalog/pavers/cornish-paver.jpg",
    localTileImage: "/images/catalog/pavers/cornish-paver-tile.jpg",
    dimensions: ["16\" × 16\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Creates a clean and modern look.",
    description: "Durable and stylish concrete paver for clean, attractive outdoor surfaces. Excellent strength and stability with a premium finish for pathways and open spaces.",
    descriptionHi: "टिकाऊ और स्टाइलिश कंक्रीट पेवर। पाथवे और खुले एरिया के लिए बेहतरीन मज़बूती, स्थिरता और प्रीमियम फिनिश।",
  },
  {
    slug: "rock-16x16",
    name: "Rock 16×16",
    nameHi: "रॉक 16×16",
    category: "Paver Blocks",
    image: PAVER_IMAGES["rock-16x16"].install,
    tileImage: PAVER_IMAGES["rock-16x16"].tile,
    localImage: "/images/catalog/pavers/rock-16x16.jpg",
    localTileImage: "/images/catalog/pavers/rock-16x16-tile.jpg",
    dimensions: ["16\" × 16\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "As big as premium.",
    description: "Biggest paver available in the market. Can be combined with different highlighters and other rock pavers; the natural rock finish and big size make premium layouts.",
    descriptionHi: "बाज़ार में उपलब्ध सबसे बड़ा पेवर। हाइलाइटर और दूसरे रॉक पेवर के साथ मिलाया जा सकता है; नेचुरल रॉक फिनिश और बड़ा साइज़ प्रीमियम लेआउट बनाता है।",
  },
  {
    slug: "grass-paver",
    name: "Grass Paver",
    nameHi: "ग्रास पेवर",
    category: "Paver Blocks",
    image: PAVER_IMAGES["grass-paver"].install,
    tileImage: PAVER_IMAGES["grass-paver"].tile,
    localImage: "/images/catalog/pavers/grass-paver.jpg",
    localTileImage: "/images/catalog/pavers/grass-paver-tile.jpg",
    dimensions: ["16\" × 16\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Allows natural grass growth.",
    description: "Durable, eco-friendly concrete paver that creates a strong surface while allowing natural grass to grow through the openings. Combines stability, greenery and effective drainage.",
    descriptionHi: "टिकाऊ, पर्यावरण-अनुकूल कंक्रीट पेवर जो मज़बूत सतह के साथ खाली जगह से प्राकृतिक घास उगने देता है। स्थिरता, हरियाली और अच्छा ड्रेनेज।",
  },
  {
    slug: "rock-12x18",
    name: "Rock 12×18",
    nameHi: "रॉक 12×18",
    category: "Paver Blocks",
    image: PAVER_IMAGES["rock-12x18"].install,
    tileImage: PAVER_IMAGES["rock-12x18"].tile,
    localImage: "/images/catalog/pavers/rock-12x18.jpg",
    localTileImage: "/images/catalog/pavers/rock-12x18-tile.jpg",
    dimensions: ["18\" × 12\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Big size paver, also can be used with grass.",
    description: "Large-size paver with a natural rock finish. Looks elegant and premium with natural or artificial grass or pebbles, and can be combined with other pavers for multiple layouts.",
    descriptionHi: "बड़े साइज़ का पेवर, नेचुरल रॉक फिनिश के साथ। प्राकृतिक या आर्टिफिशियल घास या पेबल के साथ एलिगेंट और प्रीमियम लगता है।",
  },
  {
    slug: "s-paver-stone",
    name: "S-Paver Stone",
    nameHi: "एस-पेवर स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["s-paver-stone"].install,
    tileImage: PAVER_IMAGES["s-paver-stone"].tile,
    localImage: "/images/catalog/pavers/s-paver-stone.jpg",
    localTileImage: "/images/catalog/pavers/s-paver-stone-tile.jpg",
    dimensions: ["16\" × 16\""],
    colours: ["Black", "Grey", "Customised"],
    coverage: "2 pieces / sq ft",
    tagline: "Creates a unique and attractive pattern.",
    description: "Big 16 by 16 inch paver with a spider-web-like structure and unique surface finish, for distinctive layouts.",
    descriptionHi: "16×16 इंच का बड़ा पेवर, स्पाइडर-वेब जैसी संरचना और यूनिक सतह फिनिश के साथ।",
  },
  {
    slug: "rock-10x10",
    name: "Rock 10×10",
    nameHi: "रॉक 10×10",
    category: "Paver Blocks",
    image: PAVER_IMAGES["rock-10x10"].install,
    tileImage: PAVER_IMAGES["rock-10x10"].tile,
    localImage: "/images/catalog/pavers/rock-10x10.jpg",
    localTileImage: "/images/catalog/pavers/rock-10x10-tile.jpg",
    dimensions: ["10\" × 10\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "As big as premium.",
    description: "Natural rock-finish paver. Can be combined with different sizes of rock pavers; multiple layouts are possible.",
    descriptionHi: "नेचुरल रॉक-फिनिश पेवर। रॉक पेवर के अलग-अलग साइज़ के साथ मिलाया जा सकता है; कई लेआउट संभव हैं।",
  },
  {
    slug: "flex-stone",
    name: "Flex Stone",
    nameHi: "फ्लेक्स स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["flex-stone"].install,
    tileImage: PAVER_IMAGES["flex-stone"].tile,
    localImage: "/images/catalog/pavers/flex-stone.jpg",
    localTileImage: "/images/catalog/pavers/flex-stone-tile.jpg",
    dimensions: ["5\" × 4\"", "5\" × 6\"", "5\" × 8\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Ideal for pathways, driveways & outdoor spaces.",
    description: "A combination of 3 different pavers (5×4, 5×6 and 5×8 inch) resembling real stones with a built-in gap, creating timeless European-style layouts. A budget-friendly alternative to cobblestones.",
    descriptionHi: "3 अलग-अलग पेवर (5×4, 5×6 और 5×8 इंच) का कॉम्बिनेशन, असली पत्थर जैसा लुक और बिल्ट-इन गैप के साथ यूरोपियन-स्टाइल लेआउट बनाता है। कोबलस्टोन का बजट-फ्रेंडली विकल्प।",
  },
  {
    slug: "arrow-paver",
    name: "Arrow Paver",
    nameHi: "एरो पेवर",
    category: "Paver Blocks",
    image: PAVER_IMAGES["arrow-paver"].install,
    tileImage: PAVER_IMAGES["arrow-paver"].tile,
    localImage: "/images/catalog/pavers/arrow-paver.jpg",
    localTileImage: "/images/catalog/pavers/arrow-paver-tile.jpg",
    dimensions: ["3.6 pieces / sq ft"],
    colours: ["Black", "Grey", "Yellow", "Customised"],
    coverage: "3.6 pieces / sq ft",
    tagline: "Built for long-lasting performance.",
    description: "Arrow-shaped versatile design that can be used with diamond-shape pavers for a unique layout, and can also be used to give directions.",
    descriptionHi: "तीर के आकार का डिज़ाइन, डायमंड-शेप पेवर के साथ यूनिक लेआउट के लिए, दिशा दिखाने के लिए भी इस्तेमाल हो सकता है।",
  },
  {
    slug: "pebble-stone",
    name: "Pebble Stone",
    nameHi: "पेबल स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["pebble-stone"].install,
    tileImage: PAVER_IMAGES["pebble-stone"].tile,
    localImage: "/images/catalog/pavers/pebble-stone.jpg",
    localTileImage: "/images/catalog/pavers/pebble-stone-tile.jpg",
    dimensions: ["8\" × 4\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Paver used for acupressure pathway.",
    description: "Unique embossed stone appearance. Used for acupressure pathways and as a highlighter combined with other pavers.",
    descriptionHi: "यूनिक एम्बॉस्ड पत्थर जैसा लुक। एक्यूप्रेशर पाथवे और दूसरे पेवर के साथ हाइलाइटर के रूप में इस्तेमाल होता है।",
  },
  {
    slug: "kerb-stone",
    name: "Kerb Stone",
    nameHi: "कर्ब स्टोन",
    category: "Paver Blocks",
    image: PAVER_IMAGES["kerb-stone"].install,
    tileImage: PAVER_IMAGES["kerb-stone"].tile,
    localImage: "/images/catalog/pavers/kerb-stone.jpg",
    localTileImage: "/images/catalog/pavers/kerb-stone-tile.jpg",
    dimensions: ["12\" × 12\""],
    colours: ["Black", "Grey", "Customised"],
    tagline: "Built for long-lasting performance.",
    description: "Big-size kerb stone for commercial use and heavy-duty works.",
    descriptionHi: "कमर्शियल उपयोग और हैवी-ड्यूटी कामों के लिए बड़े साइज़ का कर्ब स्टोन।",
  },
];

export const CLADDING_CATALOG_UPDATE: CatalogUpdateItem[] = [
  {
    slug: "cladding-brick-cladding",
    name: "Classic Cladding Brick",
    nameHi: "क्लासिक क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/cladding-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/14a1ee9e-0445-420d-b507-99b311a0b33d/cladding-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/14a1ee9e-0445-420d-b507-99b311a0b33d/cladding-brick.jpg",
    localImage: "/images/catalog/bricks/cladding-brick.jpg",
    description: "Classic Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "क्लासिक क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "dotted-brick-cladding",
    name: "Dotted Cladding Brick",
    nameHi: "डॉटेड क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/dotted-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/d9fcbc53-afbe-4049-bdeb-45d495985382/dotted-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/d9fcbc53-afbe-4049-bdeb-45d495985382/dotted-brick.jpg",
    localImage: "/images/catalog/bricks/dotted-brick.jpg",
    description: "Dotted Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "डॉटेड क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "earthtone-brick-cladding",
    name: "Earthtone Cladding Brick",
    nameHi: "अर्थटोन क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/earthtone-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/ab6b6f51-bf4b-4a81-b835-8aefdea838b8/earthtone-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/ab6b6f51-bf4b-4a81-b835-8aefdea838b8/earthtone-brick.jpg",
    localImage: "/images/catalog/bricks/earthtone-brick.jpg",
    description: "Earthtone Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "अर्थटोन क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "edge-brick-cladding",
    name: "Edge Cladding Brick",
    nameHi: "एज क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/edge-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e41ca9d3-1d59-416f-a5ff-65def58d62d4/edge-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/e41ca9d3-1d59-416f-a5ff-65def58d62d4/edge-brick.jpg",
    localImage: "/images/catalog/bricks/edge-brick.jpg",
    description: "Edge Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "एज क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "heritage-brick-cladding",
    name: "Heritage Cladding Brick",
    nameHi: "हेरिटेज क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/heritage-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/028090c1-0e95-414d-8845-234a1dc7a3cc/heritage-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/028090c1-0e95-414d-8845-234a1dc7a3cc/heritage-brick.jpg",
    localImage: "/images/catalog/bricks/heritage-brick.jpg",
    description: "Heritage Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "हेरिटेज क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "stonerot-brick-cladding",
    name: "Stonerot Cladding Brick",
    nameHi: "स्टोनरॉट क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/stonerot-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/54241986-0787-498a-bd84-ba6d49ab2884/stonerot-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/54241986-0787-498a-bd84-ba6d49ab2884/stonerot-brick.jpg",
    localImage: "/images/catalog/bricks/stonerot-brick.jpg",
    description: "Stonerot Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "स्टोनरॉट क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "wooden-brick-cladding",
    name: "Wooden Cladding Brick",
    nameHi: "वुडन क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/wooden-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/55825d8e-4389-4d83-96cb-ace341b9126c/wooden-brick.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/55825d8e-4389-4d83-96cb-ace341b9126c/wooden-brick.jpg",
    localImage: "/images/catalog/bricks/wooden-brick.jpg",
    description: "Wooden Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "वुडन क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
];

/** Real new terracotta jali cover, served from the published Lovable project. */
export const TERRACOTTA_JALI_COVER_UPDATE = {
  assetFile: "terracotta-jali-cover.png.asset.json",
  assetUrl: "/__l5e/assets-v1/0373effe-af86-4971-8416-383b27cbb06f/terracotta-jali-cover.png",
  image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/0373effe-af86-4971-8416-383b27cbb06f/terracotta-jali-cover.png",
  localImage: "/images/catalog/terracotta-jali-cover.png",
} as const;

/**
 * Cover Blocks rebuilt from Madhav's WhatsApp screenshots (22 Dec 2026):
 * real names and size options exactly as shared — Footing Block
 * (50/75/100 mm), Round Cover Block (25/50/75/100 mm), 20/25 mm Cover
 * Block (Small/Medium/Heavy grades) and 4 in 1 Block (20/25/40/50 mm).
 * Photographs cropped from those screenshots, WhatsApp UI removed
 * (see src/lib/cover-block-images.ts). Existing slugs are kept where
 * the mapping is clear; the old generic "cover-blocks" slug redirects
 * to the 4 in 1 Block (see LEGACY_SLUGS in src/lib/products.ts).
 */
export const COVER_BLOCK_CATALOG_UPDATE: CatalogUpdateItem[] = [
  {
    slug: "footing-blocks",
    name: "Footing Block",
    nameHi: "फुटिंग ब्लॉक",
    category: "Cover Blocks",
    image: COVER_BLOCK_IMAGES["footing-block"],
    localImage: "/images/catalog/cover-blocks/footing-block.jpg",
    dimensions: ["50 mm", "75 mm", "100 mm"],
    tagline: "Concrete cover block for footing reinforcement.",
    description: "Footing cover block that holds reinforcement at the required cover in footing and foundation work. Available in 50 mm, 75 mm and 100 mm. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "फुटिंग कवर ब्लॉक, फुटिंग और फाउंडेशन कार्य में सरिया को आवश्यक कवर पर रखता है। 50 mm, 75 mm और 100 mm में उपलब्ध। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "round-cover-blocks",
    name: "Round Cover Block",
    nameHi: "राउंड कवर ब्लॉक",
    category: "Cover Blocks",
    image: COVER_BLOCK_IMAGES["round-cover-block"],
    localImage: "/images/catalog/cover-blocks/round-cover-block.jpg",
    dimensions: ["25 mm", "50 mm", "75 mm", "100 mm"],
    tagline: "Round concrete cover block for reinforcement cover.",
    description: "Round cover block for maintaining concrete cover to reinforcement. Available in 25 mm, 50 mm, 75 mm and 100 mm. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "राउंड कवर ब्लॉक, सरिया के लिए कंक्रीट कवर बनाए रखने के लिए। 25 mm, 50 mm, 75 mm और 100 mm में उपलब्ध। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "cover-block-grades",
    name: "20/25 mm Cover Block",
    nameHi: "20/25 mm कवर ब्लॉक",
    category: "Cover Blocks",
    image: COVER_BLOCK_IMAGES["cover-block-20-25"],
    localImage: "/images/catalog/cover-blocks/cover-block-20-25.jpg",
    dimensions: ["20 mm", "25 mm"],
    grades: ["Small", "Medium", "Heavy"],
    tagline: "20/25 mm cover block in Small, Medium and Heavy grades.",
    description: "Grooved 20/25 mm cover block for reinforcement cover, available in Small, Medium and Heavy grades. Choose size and grade, then ask on WhatsApp for availability and the latest price.",
    descriptionHi: "खांचे वाला 20/25 mm कवर ब्लॉक, Small, Medium और Heavy ग्रेड में उपलब्ध। साइज़ और ग्रेड चुनकर उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "4-in-1-block",
    name: "4 in 1 Block",
    nameHi: "4 इन 1 ब्लॉक",
    category: "Cover Blocks",
    image: COVER_BLOCK_IMAGES["4-in-1-block"],
    localImage: "/images/catalog/cover-blocks/4-in-1-block.jpg",
    dimensions: ["20 mm", "25 mm", "40 mm", "50 mm"],
    tagline: "One block, four cover sizes — 20, 25, 40 and 50 mm.",
    description: "4 in 1 cover block giving four cover sizes in a single block: 20 mm, 25 mm, 40 mm and 50 mm. Ask on WhatsApp for availability and the latest price.",
    descriptionHi: "4 इन 1 कवर ब्लॉक — एक ही ब्लॉक में चार कवर साइज़: 20 mm, 25 mm, 40 mm और 50 mm। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
];

export const CATALOG_UPDATE_ITEMS: CatalogUpdateItem[] = [
  ...PAVER_CATALOG_UPDATE,
  ...CLADDING_CATALOG_UPDATE,
  ...COVER_BLOCK_CATALOG_UPDATE,
];
