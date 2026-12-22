/**
 * Paver / cladding catalogue update ported from ch7nces/sre-operations-hub
 * (commits 22c9745 and 17fdee3, "Website me paver/cladding update kiya").
 *
 * That repo only uploaded the new catalogue photographs as Lovable
 * `.asset.json` references (16 pavers, 7 cladding bricks and a terracotta
 * jali cover) plus a roadmap TODO; it never wired them into any page, and
 * the image bytes are not in git. The asset references belong to that
 * Lovable project, so they do not resolve on this site's Netlify hosting.
 *
 * These designs REPLACE the old Paver Blocks / Cladding Bricks designs on
 * the public site (see mapSiteProducts in src/lib/site-data.tsx, which
 * overrides the database rows for these two families, and PDF_CATALOGUE,
 * which filters the old entries out). The terracotta family cover is
 * likewise code-owned in ProductFamilyCards until the real new cover
 * photograph is uploaded.
 *
 * To keep every reference working here, each entry keeps the ported
 * `assetFile`/`assetUrl` for when the photographs are uploaded to this
 * project (Lovable editor or Admin > Product Studio), and uses an existing
 * local photograph as `fallbackImage` until then. Sizes were not supplied
 * in the new repo, so none are invented here.
 */
export interface CatalogUpdateItem {
  slug: string;
  name: string;
  nameHi: string;
  category: "Paver Blocks" | "Cladding Bricks";
  /** Ported Lovable asset reference file, relative to src/assets/catalog/. */
  assetFile: string;
  /** Lovable asset URL from the ported .asset.json (other project). */
  assetUrl: string;
  /** Existing local photograph shown until the new photo is uploaded here. */
  fallbackImage: string;
  description: string;
  descriptionHi: string;
}

export const PAVER_CATALOG_UPDATE: CatalogUpdateItem[] = [
  {
    slug: "paver-catalogue-design-a",
    name: "Paver Block — New Catalogue Design A",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन A",
    category: "Paver Blocks",
    assetFile: "pavers/paver-01.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/2943b5d0-9e80-4ce3-a5cc-5cda9601c565/paver-01.jpg",
    fallbackImage: "/images/products/paver-installations/stone-finish-paver-pathway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-b",
    name: "Paver Block — New Catalogue Design B",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन B",
    category: "Paver Blocks",
    assetFile: "pavers/paver-02.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/4c6b1e27-7d2e-4260-afdd-312b1591b1ee/paver-02.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-cobble-pathway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-c",
    name: "Paver Block — New Catalogue Design C",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन C",
    category: "Paver Blocks",
    assetFile: "pavers/paver-03.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/14a01245-01b1-4635-82f8-2434b2b1b860/paver-03.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-cobble-site-laying.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-d",
    name: "Paver Block — New Catalogue Design D",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन D",
    category: "Paver Blocks",
    assetFile: "pavers/paver-04.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/1722ea6e-c05a-48b9-aff7-5f97dc8de635/paver-04.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-dark-parking-area.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-e",
    name: "Paver Block — New Catalogue Design E",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन E",
    category: "Paver Blocks",
    assetFile: "pavers/paver-05.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/8f4a9949-1f11-474f-bf93-459f8943b00f/paver-05.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-hexagon-footpath.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-f",
    name: "Paver Block — New Catalogue Design F",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन F",
    category: "Paver Blocks",
    assetFile: "pavers/paver-06.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/15fcda62-53c3-491c-ac2d-9a55e0a5548d/paver-06.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-stone-finish-courtyard.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-g",
    name: "Paver Block — New Catalogue Design G",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन G",
    category: "Paver Blocks",
    assetFile: "pavers/paver-07.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/10fc3850-1855-4a04-9338-06697bfeb20e/paver-07.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-textured-driveway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-h",
    name: "Paver Block — New Catalogue Design H",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन H",
    category: "Paver Blocks",
    assetFile: "pavers/paver-08.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/4d08f7f4-fb0e-4d47-8569-5fbc1e8d6641/paver-08.jpg",
    fallbackImage: "/images/products/paver-installations/cobble-stone-driveway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-i",
    name: "Paver Block — New Catalogue Design I",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन I",
    category: "Paver Blocks",
    assetFile: "pavers/paver-09.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e78d244c-17b5-4ab0-99bf-5adf4591233e/paver-09.jpg",
    fallbackImage: "/images/products/paver-installations/hexagonal-paver-walkway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-j",
    name: "Paver Block — New Catalogue Design J",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन J",
    category: "Paver Blocks",
    assetFile: "pavers/paver-10.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/3dbac47e-9e21-40a1-8aef-b3f652b99ae3/paver-10.jpg",
    fallbackImage: "/images/products/paver-installations/linear-rectangular-pavers.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-k",
    name: "Paver Block — New Catalogue Design K",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन K",
    category: "Paver Blocks",
    assetFile: "pavers/paver-11.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/af10382b-f5cf-4692-b17a-84457525e860/paver-11.jpg",
    fallbackImage: "/images/products/paver-installations/mixed-size-cobble-pavers.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-l",
    name: "Paver Block — New Catalogue Design L",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन L",
    category: "Paver Blocks",
    assetFile: "pavers/paver-12.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/bf34258b-1b09-405a-bbd3-21a91d5485a8/paver-12.jpg",
    fallbackImage: "/images/products/paver-installations/rectangular-paver-courtyard.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-m",
    name: "Paver Block — New Catalogue Design M",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन M",
    category: "Paver Blocks",
    assetFile: "pavers/paver-13.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/237fb6b4-8db7-4c95-bdab-9ad2d924a55e/paver-13.jpg",
    fallbackImage: "/images/products/paver-installations/square-paver-walkway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-n",
    name: "Paver Block — New Catalogue Design N",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन N",
    category: "Paver Blocks",
    assetFile: "pavers/paver-14.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/270feb0f-bb0e-4984-8f66-efc3c3083920/paver-14.jpg",
    fallbackImage: "/images/products/paver-installations/stone-finish-paver-pathway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-o",
    name: "Paver Block — New Catalogue Design O",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन O",
    category: "Paver Blocks",
    assetFile: "pavers/paver-15.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e037a2ca-91ea-41a5-88b9-bc007870222d/paver-15.jpg",
    fallbackImage: "/images/products/paver-installations/stone-texture-cobble-pavers.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-p",
    name: "Paver Block — New Catalogue Design P",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन P",
    category: "Paver Blocks",
    assetFile: "pavers/paver-16.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/ad8605d0-dcc4-475a-9cf4-dcc55e9d52db/paver-16.jpg",
    fallbackImage: "/images/products/paver-blocks/paver-blocks-cobble-pathway.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for the design photograph, available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। डिज़ाइन की फोटो, उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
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
    fallbackImage: "/images/applications/hero-facade.jpg",
    description: "Classic Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "क्लासिक क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "dotted-brick-cladding",
    name: "Dotted Cladding Brick",
    nameHi: "डॉटेड क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/dotted-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/d9fcbc53-afbe-4049-bdeb-45d495985382/dotted-brick.jpg",
    fallbackImage: "/images/applications/hero-facade.jpg",
    description: "Dotted Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "डॉटेड क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "earthtone-brick-cladding",
    name: "Earthtone Cladding Brick",
    nameHi: "अर्थटोन क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/earthtone-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/ab6b6f51-bf4b-4a81-b835-8aefdea838b8/earthtone-brick.jpg",
    fallbackImage: "/images/applications/commercial-jali-facade.jpg",
    description: "Earthtone Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "अर्थटोन क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "edge-brick-cladding",
    name: "Edge Cladding Brick",
    nameHi: "एज क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/edge-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e41ca9d3-1d59-416f-a5ff-65def58d62d4/edge-brick.jpg",
    fallbackImage: "/images/applications/boundary-wall-landscape.jpg",
    description: "Edge Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "एज क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "heritage-brick-cladding",
    name: "Heritage Cladding Brick",
    nameHi: "हेरिटेज क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/heritage-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/028090c1-0e95-414d-8845-234a1dc7a3cc/heritage-brick.jpg",
    fallbackImage: "/images/applications/hero-facade.jpg",
    description: "Heritage Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "हेरिटेज क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "stonerot-brick-cladding",
    name: "Stonerot Cladding Brick",
    nameHi: "स्टोनरॉट क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/stonerot-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/54241986-0787-498a-bd84-ba6d49ab2884/stonerot-brick.jpg",
    fallbackImage: "/images/uploads/2fe15088-7b25-4c4f-9a56-8e7a56a87804-Stacked_Terracotta_Bricks.jpg",
    description: "Stonerot Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "स्टोनरॉट क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "wooden-brick-cladding",
    name: "Wooden Cladding Brick",
    nameHi: "वुडन क्लैडिंग ब्रिक",
    category: "Cladding Bricks",
    assetFile: "bricks/wooden-brick.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/55825d8e-4389-4d83-96cb-ace341b9126c/wooden-brick.jpg",
    fallbackImage: "/images/products/red-bricks/red-bricks.jpg",
    description: "Wooden Cladding Brick for elevation and feature-wall work. Ask on WhatsApp for the design photograph, availability and the latest price.",
    descriptionHi: "वुडन क्लैडिंग ब्रिक एलिवेशन और फीचर-वॉल कार्य के लिए। डिज़ाइन की फोटो, उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
];

/** Generated terracotta jali cover from the new repo; local cover stays live until the image is uploaded to this project. */
export const TERRACOTTA_JALI_COVER_UPDATE = {
  assetFile: "terracotta-jali-cover.png.asset.json",
  assetUrl: "/__l5e/assets-v1/0373effe-af86-4971-8416-383b27cbb06f/terracotta-jali-cover.png",
  fallbackImage: "/images/products/terracotta-jali/terracotta-jali-stock.jpg",
} as const;

export const CATALOG_UPDATE_ITEMS: CatalogUpdateItem[] = [
  ...PAVER_CATALOG_UPDATE,
  ...CLADDING_CATALOG_UPDATE,
];
