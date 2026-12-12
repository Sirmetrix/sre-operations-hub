/** Original product photos and specifications transcribed from IMG_1441.pdf. */
export const PDF_CATEGORIES = [{"name": "AAC Blocks", "cover": "/images/products/aac-blocks/aac-blocks.jpg", "nameHi": "एएसी ब्लॉक्स", "slug": "aac-blocks", "image": "/images/products/pdf-catalogue/page-09.jpg"}, {"name": "Cover Blocks", "cover": "/images/products/cover-blocks/cover-blocks.jpg", "nameHi": "कवर ब्लॉक्स", "slug": "cover-blocks", "image": "/images/products/pdf-catalogue/page-16.jpg"}, {"name": "Paver Blocks", "cover": "/images/products/paver-blocks/paver-blocks-laid.jpg", "nameHi": "पेवर ब्लॉक्स", "slug": "paver-blocks", "image": "/images/products/pdf-catalogue/page-17.jpg"}, {"name": "Cladding Bricks", "cover": "/images/products/cladding-bricks/cladding-bricks.jpg", "nameHi": "क्लैडिंग ब्रिक्स", "slug": "cladding-bricks", "image": "/images/products/pdf-catalogue/page-24.jpg"}, {"name": "Terracotta Products", "cover": "/images/products/terracotta-jali/terracotta-jali-stock.jpg", "nameHi": "टेराकोटा उत्पाद", "slug": "terracotta-products", "image": "/images/products/pdf-catalogue/page-29.jpg"}, {"name": "Roofing Tiles", "cover": "/images/products/roofing-tiles/roofing-tiles-kavelu.jpg", "nameHi": "छत की टाइलें", "slug": "roofing-tiles", "image": "/images/products/pdf-catalogue/page-01.jpg"}, {"name": "Fly Ash Bricks", "cover": "/images/products/fly-ash-bricks/fly-ash-bricks.jpg", "nameHi": "फ्लाई ऐश ब्रिक्स", "slug": "fly-ash-bricks", "image": "/images/products/pdf-catalogue/page-14.jpg"}] as const;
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
    "name": "Zigzag Unipaver Block",
    "nameHi": "ज़िगज़ैग यूनिपेवर ब्लॉक",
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
    "description": "Zigzag Unipaver Block for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "ज़िगज़ैग यूनिपेवर ब्लॉक बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-02",
    "name": "Hexagon Paver Block",
    "nameHi": "हेक्सागन पेवर ब्लॉक",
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
    "description": "Hexagon Paver Block for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "हेक्सागन पेवर ब्लॉक बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-03",
    "name": "Stone-Texture Rectangular Paver",
    "nameHi": "स्टोन टेक्स्चर रेक्टेंग्युलर पेवर",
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
    "description": "Stone-Texture Rectangular Paver for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "स्टोन टेक्स्चर रेक्टेंग्युलर पेवर बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-04",
    "name": "Designer Paver Sample Collection",
    "nameHi": "डिज़ाइनर पेवर सैंपल संग्रह",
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
    "description": "Designer Paver Sample Collection for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "डिज़ाइनर पेवर सैंपल संग्रह बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-05",
    "name": "Interlocking Paver Design Collection",
    "nameHi": "इंटरलॉकिंग पेवर डिज़ाइन संग्रह",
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
    "description": "Interlocking Paver Design Collection for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "इंटरलॉकिंग पेवर डिज़ाइन संग्रह बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-06",
    "name": "Square & Rectangular Paver Blocks",
    "nameHi": "स्क्वायर व रेक्टेंग्युलर पेवर ब्लॉक्स",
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
    "description": "Square & Rectangular Paver Blocks for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "स्क्वायर व रेक्टेंग्युलर पेवर ब्लॉक्स बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "paver-design-07",
    "name": "Cosmic Paver Block",
    "nameHi": "कॉस्मिक पेवर ब्लॉक",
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
    "description": "Cosmic Paver Block for outdoor paving and landscape work. Ask on WhatsApp for available colours, sizes and the latest price.",
    "descriptionHi": "कॉस्मिक पेवर ब्लॉक बाहरी पेविंग और लैंडस्केप कार्य के लिए। उपलब्ध रंगों, साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "cladding-bricks",
    "name": "Wirecut Clay Cladding Brick",
    "nameHi": "वायरकट क्ले क्लैडिंग ब्रिक",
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
    "description": "Wirecut Clay Cladding Brick with the surface texture shown in the product photograph. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली सतह वाली वायरकट क्ले क्लैडिंग ब्रिक। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "cladding-design-02",
    "name": "Rockface Clay Cladding Brick",
    "nameHi": "रॉकफेस क्ले क्लैडिंग ब्रिक",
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
    "description": "Rockface Clay Cladding Brick with the surface texture shown in the product photograph. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली सतह वाली रॉकफेस क्ले क्लैडिंग ब्रिक। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "cladding-design-03",
    "name": "Rustic Textured Clay Cladding Brick",
    "nameHi": "रस्टिक टेक्स्चर्ड क्ले क्लैडिंग ब्रिक",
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
    "description": "Rustic Textured Clay Cladding Brick with the surface texture shown in the product photograph. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली सतह वाली रस्टिक टेक्स्चर्ड क्ले क्लैडिंग ब्रिक। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "cladding-design-04",
    "name": "Wood-Texture Clay Cladding Brick",
    "nameHi": "वुड टेक्स्चर क्ले क्लैडिंग ब्रिक",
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
    "description": "Wood-Texture Clay Cladding Brick with the surface texture shown in the product photograph. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली सतह वाली वुड टेक्स्चर क्ले क्लैडिंग ब्रिक। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "cladding-design-05",
    "name": "Plain Clay Cladding Tile",
    "nameHi": "प्लेन क्ले क्लैडिंग टाइल",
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
    "description": "Plain Clay Cladding Tile with the surface texture shown in the product photograph. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली सतह वाली प्लेन क्ले क्लैडिंग टाइल। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-camp",
    "name": "Triangle Terracotta Jali",
    "nameHi": "त्रिकोणीय टेराकोटा जाली",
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
    "description": "Triangle Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए त्रिकोणीय टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-four-petal",
    "name": "Sunflower Terracotta Jali",
    "nameHi": "सूरजमुखी टेराकोटा जाली",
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
    "description": "Sunflower Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए सूरजमुखी टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-amber",
    "name": "Starflower Terracotta Jali",
    "nameHi": "स्टारफ्लावर टेराकोटा जाली",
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
    "description": "Starflower Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए स्टारफ्लावर टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-opel",
    "name": "Circle Petal Terracotta Jali",
    "nameHi": "सर्कल पेटल टेराकोटा जाली",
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
    "description": "Circle Petal Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए सर्कल पेटल टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-zebra",
    "name": "Diagonal Stripe Terracotta Jali",
    "nameHi": "तिरछी पट्टी टेराकोटा जाली",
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
    "description": "Diagonal Stripe Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए तिरछी पट्टी टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-square",
    "name": "Square Grid Terracotta Jali",
    "nameHi": "स्क्वायर ग्रिड टेराकोटा जाली",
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
    "description": "Square Grid Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए स्क्वायर ग्रिड टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-pearl",
    "name": "Geometric Maze Terracotta Jali",
    "nameHi": "ज्यामितीय भूलभुलैया टेराकोटा जाली",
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
    "description": "Geometric Maze Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए ज्यामितीय भूलभुलैया टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-lotus",
    "name": "Crescent Arch Terracotta Jali",
    "nameHi": "क्रिसेंट आर्च टेराकोटा जाली",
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
    "description": "Crescent Arch Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए क्रिसेंट आर्च टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "jali-w",
    "name": "Vertical Triangle Terracotta Jali",
    "nameHi": "वर्टिकल ट्रायंगल टेराकोटा जाली",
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
    "description": "Vertical Triangle Terracotta Jali for decorative facades, partitions and ventilation screens. Ask on WhatsApp for availability and the latest price.",
    "descriptionHi": "सजावटी फसाड, पार्टीशन और वेंटिलेशन स्क्रीन के लिए वर्टिकल ट्रायंगल टेराकोटा जाली। उपलब्धता और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "roofing-tiles",
    "name": "Double-Groove Mangalore Tile",
    "nameHi": "डबल-ग्रूव मंगलोर टाइल",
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
    "description": "Double-Groove Mangalore Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली डबल-ग्रूव मंगलोर टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-02",
    "name": "Double-Channel Kavelu Tile",
    "nameHi": "डबल-चैनल कवेलू टाइल",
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
    "description": "Double-Channel Kavelu Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली डबल-चैनल कवेलू टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-03",
    "name": "Six-Bamboo Clay Roofing Tile",
    "nameHi": "सिक्स-बैम्बू क्ले रूफिंग टाइल",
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
    "description": "Six-Bamboo Clay Roofing Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली सिक्स-बैम्बू क्ले रूफिंग टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-04",
    "name": "Round Ridge Clay Tile",
    "nameHi": "राउंड रिज क्ले टाइल",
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
    "description": "Round Ridge Clay Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली राउंड रिज क्ले टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-05",
    "name": "Mission Barrel Clay Roofing Tile",
    "nameHi": "मिशन बैरल क्ले रूफिंग टाइल",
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
    "description": "Mission Barrel Clay Roofing Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली मिशन बैरल क्ले रूफिंग टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-06",
    "name": "Double-Bamboo Clay Roofing Tile",
    "nameHi": "डबल-बैम्बू क्ले रूफिंग टाइल",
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
    "description": "Double-Bamboo Clay Roofing Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली डबल-बैम्बू क्ले रूफिंग टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-07",
    "name": "Four-Bamboo Clay Roofing Tile",
    "nameHi": "फोर-बैम्बू क्ले रूफिंग टाइल",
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
    "description": "Four-Bamboo Clay Roofing Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली फोर-बैम्बू क्ले रूफिंग टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
  },
  {
    "slug": "kavelu-design-08",
    "name": "M-Channel Clay Roofing Tile",
    "nameHi": "एम-चैनल क्ले रूफिंग टाइल",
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
    "description": "M-Channel Clay Roofing Tile with the profile shown in the product photograph. Ask on WhatsApp for available sizes and the latest price.",
    "descriptionHi": "उत्पाद की फोटो में दिखाई देने वाली प्रोफ़ाइल वाली एम-चैनल क्ले रूफिंग टाइल। उपलब्ध साइज़ और नवीनतम कीमत के लिए WhatsApp पर पूछें।"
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
