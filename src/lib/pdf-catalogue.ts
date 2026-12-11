/** Original product photos and specifications transcribed from IMG_1441.pdf. */
export const PDF_CATEGORIES = [{"name": "AAC Blocks", "nameHi": "एएसी ब्लॉक्स", "slug": "aac-blocks", "image": "/images/products/pdf-catalogue/page-09.jpg"}, {"name": "Cover Blocks", "nameHi": "कवर ब्लॉक्स", "slug": "cover-blocks", "image": "/images/products/pdf-catalogue/page-16.jpg"}, {"name": "Paver Blocks", "nameHi": "पेवर ब्लॉक्स", "slug": "paver-blocks", "image": "/images/products/pdf-catalogue/page-17.jpg"}, {"name": "Cladding Bricks", "nameHi": "क्लैडिंग ब्रिक्स", "slug": "cladding-bricks", "image": "/images/products/pdf-catalogue/page-24.jpg"}, {"name": "Terracotta Products", "nameHi": "टेराकोटा उत्पाद", "slug": "terracotta-products", "image": "/images/products/pdf-catalogue/page-29.jpg"}, {"name": "Roofing Tiles", "nameHi": "छत की टाइलें", "slug": "roofing-tiles", "image": "/images/products/pdf-catalogue/page-01.jpg"}, {"name": "Fly Ash Bricks", "nameHi": "फ्लाई ऐश ब्रिक्स", "slug": "fly-ash-bricks", "image": "/images/products/pdf-catalogue/page-14.jpg"}] as const;
export interface PdfCatalogueItem { slug: string; name: string; nameHi: string; category: string; sourcePages: number[]; images: string[]; sizes: string[]; variants: string[]; specifications: {label: string; value: string}[]; description: string; descriptionHi: string; }
export const PDF_CATALOGUE: PdfCatalogueItem[] = [
  {
    "slug": "aac-blocks",
    "name": "AAC Blocks",
    "nameHi": "एएसी ब्लॉक्स",
    "category": "AAC Blocks",
    "sourcePages": [
      9,
      10,
      11,
      12,
      13
    ],
    "images": [
      "/images/products/pdf-catalogue/page-09.jpg",
      "/images/products/pdf-catalogue/page-10.jpg",
      "/images/products/pdf-catalogue/page-11.jpg",
      "/images/products/pdf-catalogue/page-12.jpg",
      "/images/products/pdf-catalogue/page-13.jpg"
    ],
    "sizes": [
      "24 x 8 x 4 inches",
      "24 x 8 x 6 inches",
      "24 x 8 x 8 inches"
    ],
    "variants": [],
    "specifications": [],
    "description": "AAC Blocks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया एएसी ब्लॉक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cover-blocks",
    "name": "Cover Blocks",
    "nameHi": "कवर ब्लॉक्स",
    "category": "Cover Blocks",
    "sourcePages": [
      16
    ],
    "images": [
      "/images/products/pdf-catalogue/page-16.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cover Blocks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवर ब्लॉक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "round-cover-blocks",
    "name": "Round Cover Blocks",
    "nameHi": "गोल कवर ब्लॉक्स",
    "category": "Cover Blocks",
    "sourcePages": [
      16
    ],
    "images": [
      "/images/products/pdf-catalogue/cover-round.jpg"
    ],
    "sizes": [
      "25 mm",
      "50 mm",
      "75 mm",
      "100 mm"
    ],
    "variants": [],
    "specifications": [],
    "description": "Round Cover Blocks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया गोल कवर ब्लॉक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "footing-blocks",
    "name": "Tapered Cover Blocks",
    "nameHi": "टेपर्ड कवर ब्लॉक्स",
    "category": "Cover Blocks",
    "sourcePages": [
      16
    ],
    "images": [
      "/images/products/pdf-catalogue/cover-tapered.jpg"
    ],
    "sizes": [
      "50 mm",
      "75 mm",
      "100 mm"
    ],
    "variants": [],
    "specifications": [],
    "description": "Tapered Cover Blocks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया टेपर्ड कवर ब्लॉक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cover-block-grades",
    "name": "Grooved Cover Blocks",
    "nameHi": "खांचे वाले कवर ब्लॉक्स",
    "category": "Cover Blocks",
    "sourcePages": [
      16
    ],
    "images": [
      "/images/products/pdf-catalogue/cover-grooved.jpg"
    ],
    "sizes": [
      "20 mm",
      "25 mm"
    ],
    "variants": [
      "Small",
      "Medium",
      "Heavy"
    ],
    "specifications": [],
    "description": "Grooved Cover Blocks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया खांचे वाले कवर ब्लॉक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-blocks",
    "name": "Paver Blocks — 01",
    "nameHi": "पेवर ब्लॉक्स — 01",
    "category": "Paver Blocks",
    "sourcePages": [
      17
    ],
    "images": [
      "/images/products/pdf-catalogue/page-17.jpg"
    ],
    "sizes": [
      "9 x 3 inches"
    ],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 01 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 01। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-02",
    "name": "Paver Blocks — 02",
    "nameHi": "पेवर ब्लॉक्स — 02",
    "category": "Paver Blocks",
    "sourcePages": [
      18
    ],
    "images": [
      "/images/products/pdf-catalogue/page-18.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 02 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 02। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-03",
    "name": "Paver Blocks — 03",
    "nameHi": "पेवर ब्लॉक्स — 03",
    "category": "Paver Blocks",
    "sourcePages": [
      19
    ],
    "images": [
      "/images/products/pdf-catalogue/page-19.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 03 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 03। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-04",
    "name": "Paver Blocks — 04",
    "nameHi": "पेवर ब्लॉक्स — 04",
    "category": "Paver Blocks",
    "sourcePages": [
      20
    ],
    "images": [
      "/images/products/pdf-catalogue/page-20.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 04 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 04। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-05",
    "name": "Paver Blocks — 05",
    "nameHi": "पेवर ब्लॉक्स — 05",
    "category": "Paver Blocks",
    "sourcePages": [
      21
    ],
    "images": [
      "/images/products/pdf-catalogue/page-21.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 05 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 05। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-06",
    "name": "Paver Blocks — 06",
    "nameHi": "पेवर ब्लॉक्स — 06",
    "category": "Paver Blocks",
    "sourcePages": [
      22
    ],
    "images": [
      "/images/products/pdf-catalogue/page-22.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 06 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 06। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "paver-design-07",
    "name": "Paver Blocks — 07",
    "nameHi": "पेवर ब्लॉक्स — 07",
    "category": "Paver Blocks",
    "sourcePages": [
      23
    ],
    "images": [
      "/images/products/pdf-catalogue/page-23.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Paver Blocks — 07 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पेवर ब्लॉक्स — 07। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cladding-bricks",
    "name": "Cladding Bricks — 01",
    "nameHi": "क्लैडिंग ब्रिक्स — 01",
    "category": "Cladding Bricks",
    "sourcePages": [
      24
    ],
    "images": [
      "/images/products/pdf-catalogue/page-24.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cladding Bricks — 01 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया क्लैडिंग ब्रिक्स — 01। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cladding-design-02",
    "name": "Cladding Bricks — 02",
    "nameHi": "क्लैडिंग ब्रिक्स — 02",
    "category": "Cladding Bricks",
    "sourcePages": [
      25
    ],
    "images": [
      "/images/products/pdf-catalogue/page-25.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cladding Bricks — 02 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया क्लैडिंग ब्रिक्स — 02। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cladding-design-03",
    "name": "Cladding Bricks — 03",
    "nameHi": "क्लैडिंग ब्रिक्स — 03",
    "category": "Cladding Bricks",
    "sourcePages": [
      26
    ],
    "images": [
      "/images/products/pdf-catalogue/page-26.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cladding Bricks — 03 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया क्लैडिंग ब्रिक्स — 03। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cladding-design-04",
    "name": "Cladding Bricks — 04",
    "nameHi": "क्लैडिंग ब्रिक्स — 04",
    "category": "Cladding Bricks",
    "sourcePages": [
      27
    ],
    "images": [
      "/images/products/pdf-catalogue/page-27.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cladding Bricks — 04 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया क्लैडिंग ब्रिक्स — 04। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "cladding-design-05",
    "name": "Cladding Bricks — 05",
    "nameHi": "क्लैडिंग ब्रिक्स — 05",
    "category": "Cladding Bricks",
    "sourcePages": [
      28
    ],
    "images": [
      "/images/products/pdf-catalogue/page-28.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Cladding Bricks — 05 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया क्लैडिंग ब्रिक्स — 05। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-camp",
    "name": "Camp Terracotta Jali",
    "nameHi": "कैम्प टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      29
    ],
    "images": [
      "/images/products/pdf-catalogue/page-29.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Camp Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कैम्प टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-four-petal",
    "name": "Four Petal Terracotta Jali",
    "nameHi": "फोर पेटल टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      30
    ],
    "images": [
      "/images/products/pdf-catalogue/page-30.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Four Petal Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया फोर पेटल टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-amber",
    "name": "Amber Terracotta Jali",
    "nameHi": "एम्बर टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      31
    ],
    "images": [
      "/images/products/pdf-catalogue/page-31.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Amber Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया एम्बर टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-opel",
    "name": "Opel Terracotta Jali",
    "nameHi": "ओपेल टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      32
    ],
    "images": [
      "/images/products/pdf-catalogue/page-32.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Opel Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया ओपेल टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-zebra",
    "name": "Zibra Terracotta Jali",
    "nameHi": "ज़िब्रा टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      33
    ],
    "images": [
      "/images/products/pdf-catalogue/page-33.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Zibra Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया ज़िब्रा टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-square",
    "name": "Square Terracotta Jali",
    "nameHi": "स्क्वायर टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      34
    ],
    "images": [
      "/images/products/pdf-catalogue/page-34.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Square Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया स्क्वायर टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-pearl",
    "name": "Pearl Terracotta Jali",
    "nameHi": "पर्ल टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      35
    ],
    "images": [
      "/images/products/pdf-catalogue/page-35.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Pearl Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया पर्ल टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-lotus",
    "name": "Lotus Terracotta Jali",
    "nameHi": "लोटस टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      36
    ],
    "images": [
      "/images/products/pdf-catalogue/page-36.jpg"
    ],
    "sizes": [
      "8 x 8 x 2.5 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "8 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "2.5 inches"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Pieces per box",
        "value": "4"
      },
      {
        "label": "Pieces per sq ft",
        "value": "2.25"
      }
    ],
    "description": "Lotus Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया लोटस टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "jali-w",
    "name": "W Terracotta Jali",
    "nameHi": "डब्ल्यू टेराकोटा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      37
    ],
    "images": [
      "/images/products/pdf-catalogue/page-37.jpg"
    ],
    "sizes": [
      "12.5 x 8 x 3 inches"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "12.5 x 8 inches"
      },
      {
        "label": "Thickness",
        "value": "3 inches"
      },
      {
        "label": "Weight",
        "value": "4.2 kg"
      },
      {
        "label": "Pieces per box",
        "value": "3"
      },
      {
        "label": "Pieces per sq ft",
        "value": "1.5"
      }
    ],
    "description": "W Terracotta Jali shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया डब्ल्यू टेराकोटा जाली। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "roofing-tiles",
    "name": "Kavelu Roofing Tile — 01",
    "nameHi": "कवेलू रूफिंग टाइल — 01",
    "category": "Roofing Tiles",
    "sourcePages": [
      1
    ],
    "images": [
      "/images/products/pdf-catalogue/page-01.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 01 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 01। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-02",
    "name": "Kavelu Roofing Tile — 02",
    "nameHi": "कवेलू रूफिंग टाइल — 02",
    "category": "Roofing Tiles",
    "sourcePages": [
      2
    ],
    "images": [
      "/images/products/pdf-catalogue/page-02.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 02 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 02। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-03",
    "name": "Kavelu Roofing Tile — 03",
    "nameHi": "कवेलू रूफिंग टाइल — 03",
    "category": "Roofing Tiles",
    "sourcePages": [
      3
    ],
    "images": [
      "/images/products/pdf-catalogue/page-03.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 03 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 03। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-04",
    "name": "Kavelu Roofing Tile — 04",
    "nameHi": "कवेलू रूफिंग टाइल — 04",
    "category": "Roofing Tiles",
    "sourcePages": [
      4
    ],
    "images": [
      "/images/products/pdf-catalogue/page-04.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 04 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 04। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-05",
    "name": "Kavelu Roofing Tile — 05",
    "nameHi": "कवेलू रूफिंग टाइल — 05",
    "category": "Roofing Tiles",
    "sourcePages": [
      5
    ],
    "images": [
      "/images/products/pdf-catalogue/page-05.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 05 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 05। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-06",
    "name": "Kavelu Roofing Tile — 06",
    "nameHi": "कवेलू रूफिंग टाइल — 06",
    "category": "Roofing Tiles",
    "sourcePages": [
      6
    ],
    "images": [
      "/images/products/pdf-catalogue/page-06.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 06 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 06। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-07",
    "name": "Kavelu Roofing Tile — 07",
    "nameHi": "कवेलू रूफिंग टाइल — 07",
    "category": "Roofing Tiles",
    "sourcePages": [
      7
    ],
    "images": [
      "/images/products/pdf-catalogue/page-07.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 07 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 07। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "kavelu-design-08",
    "name": "Kavelu Roofing Tile — 08",
    "nameHi": "कवेलू रूफिंग टाइल — 08",
    "category": "Roofing Tiles",
    "sourcePages": [
      8
    ],
    "images": [
      "/images/products/pdf-catalogue/page-08.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Kavelu Roofing Tile — 08 shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया कवेलू रूफिंग टाइल — 08। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  },
  {
    "slug": "fly-ash-bricks",
    "name": "Fly Ash Bricks",
    "nameHi": "फ्लाई ऐश ब्रिक्स",
    "category": "Fly Ash Bricks",
    "sourcePages": [
      14,
      15
    ],
    "images": [
      "/images/products/pdf-catalogue/page-14.jpg",
      "/images/products/pdf-catalogue/page-15.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Fly Ash Bricks shown in the supplied catalogue. Enquire for current availability and further details.",
    "descriptionHi": "दिए गए कैटलॉग में दर्शाया गया फ्लाई ऐश ब्रिक्स। उपलब्धता और अन्य जानकारी के लिए संपर्क करें।"
  }
];
