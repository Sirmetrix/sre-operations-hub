/**
 * Paver / cladding catalogue update ported from ch7nces/sre-operations-hub
 * (commits 22c9745 and 17fdee3, "Website me paver/cladding update kiya").
 *
 * That repo uploaded the new catalogue photographs as Lovable
 * `.asset.json` references (16 pavers, 7 cladding bricks and a terracotta
 * jali cover). The image bytes are not in git, but Madhav published that
 * Lovable project at https://sre-operations-compass.lovable.app, and every
 * asset URL resolves there publicly (verified 200 + image content type for
 * all 24 on 22 Dec 2026), so the public site serves the REAL new
 * photographs from that published host. Exact copies were also downloaded
 * to public/images/catalog/ in the local merged repo (see `localImage`);
 * they could not be pushed through the GitHub connector, whose file tools
 * accept UTF-8 text only, so switching `image` to `localImage` is a
 * one-line change per entry once the binaries are committed directly.
 *
 * These designs REPLACE the old Paver Blocks / Cladding Bricks designs on
 * the public site (see mapSiteProducts in src/lib/site-data.tsx, which
 * overrides the database rows for these two families, and PDF_CATALOGUE,
 * which filters the old entries out). The terracotta family cover is
 * likewise code-owned in familyCover (src/lib/product-families.ts) and now
 * uses the real new cover photograph. Sizes were not supplied in the new
 * repo, so none are invented here.
 */
export interface CatalogUpdateItem {
  slug: string;
  name: string;
  nameHi: string;
  category: "Paver Blocks" | "Cladding Bricks";
  /** Ported Lovable asset reference file, relative to src/assets/catalog/. */
  assetFile: string;
  /** Lovable asset path from the ported .asset.json. */
  assetUrl: string;
  /** Real new photograph, served from the published Lovable project. */
  image: string;
  /** Same photograph downloaded into this repo (not yet pushed to GitHub). */
  localImage: string;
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
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/2943b5d0-9e80-4ce3-a5cc-5cda9601c565/paver-01.jpg",
    localImage: "/images/catalog/pavers/paver-01.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-b",
    name: "Paver Block — New Catalogue Design B",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन B",
    category: "Paver Blocks",
    assetFile: "pavers/paver-02.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/4c6b1e27-7d2e-4260-afdd-312b1591b1ee/paver-02.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/4c6b1e27-7d2e-4260-afdd-312b1591b1ee/paver-02.jpg",
    localImage: "/images/catalog/pavers/paver-02.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-c",
    name: "Paver Block — New Catalogue Design C",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन C",
    category: "Paver Blocks",
    assetFile: "pavers/paver-03.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/14a01245-01b1-4635-82f8-2434b2b1b860/paver-03.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/14a01245-01b1-4635-82f8-2434b2b1b860/paver-03.jpg",
    localImage: "/images/catalog/pavers/paver-03.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-d",
    name: "Paver Block — New Catalogue Design D",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन D",
    category: "Paver Blocks",
    assetFile: "pavers/paver-04.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/1722ea6e-c05a-48b9-aff7-5f97dc8de635/paver-04.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/1722ea6e-c05a-48b9-aff7-5f97dc8de635/paver-04.jpg",
    localImage: "/images/catalog/pavers/paver-04.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-e",
    name: "Paver Block — New Catalogue Design E",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन E",
    category: "Paver Blocks",
    assetFile: "pavers/paver-05.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/8f4a9949-1f11-474f-bf93-459f8943b00f/paver-05.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/8f4a9949-1f11-474f-bf93-459f8943b00f/paver-05.jpg",
    localImage: "/images/catalog/pavers/paver-05.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-f",
    name: "Paver Block — New Catalogue Design F",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन F",
    category: "Paver Blocks",
    assetFile: "pavers/paver-06.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/15fcda62-53c3-491c-ac2d-9a55e0a5548d/paver-06.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/15fcda62-53c3-491c-ac2d-9a55e0a5548d/paver-06.jpg",
    localImage: "/images/catalog/pavers/paver-06.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-g",
    name: "Paver Block — New Catalogue Design G",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन G",
    category: "Paver Blocks",
    assetFile: "pavers/paver-07.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/10fc3850-1855-4a04-9338-06697bfeb20e/paver-07.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/10fc3850-1855-4a04-9338-06697bfeb20e/paver-07.jpg",
    localImage: "/images/catalog/pavers/paver-07.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-h",
    name: "Paver Block — New Catalogue Design H",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन H",
    category: "Paver Blocks",
    assetFile: "pavers/paver-08.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/4d08f7f4-fb0e-4d47-8569-5fbc1e8d6641/paver-08.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/4d08f7f4-fb0e-4d47-8569-5fbc1e8d6641/paver-08.jpg",
    localImage: "/images/catalog/pavers/paver-08.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-i",
    name: "Paver Block — New Catalogue Design I",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन I",
    category: "Paver Blocks",
    assetFile: "pavers/paver-09.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e78d244c-17b5-4ab0-99bf-5adf4591233e/paver-09.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/e78d244c-17b5-4ab0-99bf-5adf4591233e/paver-09.jpg",
    localImage: "/images/catalog/pavers/paver-09.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-j",
    name: "Paver Block — New Catalogue Design J",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन J",
    category: "Paver Blocks",
    assetFile: "pavers/paver-10.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/3dbac47e-9e21-40a1-8aef-b3f652b99ae3/paver-10.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/3dbac47e-9e21-40a1-8aef-b3f652b99ae3/paver-10.jpg",
    localImage: "/images/catalog/pavers/paver-10.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-k",
    name: "Paver Block — New Catalogue Design K",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन K",
    category: "Paver Blocks",
    assetFile: "pavers/paver-11.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/af10382b-f5cf-4692-b17a-84457525e860/paver-11.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/af10382b-f5cf-4692-b17a-84457525e860/paver-11.jpg",
    localImage: "/images/catalog/pavers/paver-11.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-l",
    name: "Paver Block — New Catalogue Design L",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन L",
    category: "Paver Blocks",
    assetFile: "pavers/paver-12.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/bf34258b-1b09-405a-bbd3-21a91d5485a8/paver-12.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/bf34258b-1b09-405a-bbd3-21a91d5485a8/paver-12.jpg",
    localImage: "/images/catalog/pavers/paver-12.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-m",
    name: "Paver Block — New Catalogue Design M",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन M",
    category: "Paver Blocks",
    assetFile: "pavers/paver-13.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/237fb6b4-8db7-4c95-bdab-9ad2d924a55e/paver-13.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/237fb6b4-8db7-4c95-bdab-9ad2d924a55e/paver-13.jpg",
    localImage: "/images/catalog/pavers/paver-13.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-n",
    name: "Paver Block — New Catalogue Design N",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन N",
    category: "Paver Blocks",
    assetFile: "pavers/paver-14.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/270feb0f-bb0e-4984-8f66-efc3c3083920/paver-14.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/270feb0f-bb0e-4984-8f66-efc3c3083920/paver-14.jpg",
    localImage: "/images/catalog/pavers/paver-14.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-o",
    name: "Paver Block — New Catalogue Design O",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन O",
    category: "Paver Blocks",
    assetFile: "pavers/paver-15.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/e037a2ca-91ea-41a5-88b9-bc007870222d/paver-15.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/e037a2ca-91ea-41a5-88b9-bc007870222d/paver-15.jpg",
    localImage: "/images/catalog/pavers/paver-15.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
  },
  {
    slug: "paver-catalogue-design-p",
    name: "Paver Block — New Catalogue Design P",
    nameHi: "पेवर ब्लॉक — नया कैटलॉग डिज़ाइन P",
    category: "Paver Blocks",
    assetFile: "pavers/paver-16.jpg.asset.json",
    assetUrl: "/__l5e/assets-v1/ad8605d0-dcc4-475a-9cf4-dcc55e9d52db/paver-16.jpg",
    image: "https://sre-operations-compass.lovable.app/__l5e/assets-v1/ad8605d0-dcc4-475a-9cf4-dcc55e9d52db/paver-16.jpg",
    localImage: "/images/catalog/pavers/paver-16.jpg",
    description: "New catalogue paver design for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    descriptionHi: "बाहरी पेविंग और लैंडस्केप कार्य के लिए नया कैटलॉग पेवर डिज़ाइन। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।",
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

export const CATALOG_UPDATE_ITEMS: CatalogUpdateItem[] = [
  ...PAVER_CATALOG_UPDATE,
  ...CLADDING_CATALOG_UPDATE,
];
