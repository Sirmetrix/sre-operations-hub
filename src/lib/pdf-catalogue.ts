/** Original product photos and specifications transcribed from IMG_1441.pdf. */
import { CATALOG_UPDATE_ITEMS } from "@/lib/catalog-updates";
export const PDF_CATEGORIES = [{"name": "AAC Blocks", "cover": "/images/products/aac-blocks/aac-blocks.jpg", "nameHi": "एएसी ब्लॉक्स", "slug": "aac-blocks", "image": "/images/products/pdf-catalogue/page-09.jpg"}, {"name": "Cover Blocks", "cover": "/images/products/cover-blocks/cover-blocks.jpg", "nameHi": "कवर ब्लॉक्स", "slug": "cover-blocks", "image": "/images/products/pdf-catalogue/page-16.jpg"}, {"name": "Paver Blocks", "cover": "/images/products/paver-blocks/paver-blocks-laid.jpg", "nameHi": "पेवर ब्लॉक्स", "slug": "paver-blocks", "image": "/images/products/pdf-catalogue/page-17.jpg"}, {"name": "Cladding Bricks", "cover": "/images/products/cladding-bricks/cladding-bricks.jpg", "nameHi": "क्लैडिंग ब्रिक्स", "slug": "cladding-bricks", "image": "/images/products/pdf-catalogue/page-24.jpg"}, {"name": "Terracotta Products", "cover": "/images/products/terracotta-jali/terracotta-jali-stock.jpg", "nameHi": "टेराकोटा उत्पाद", "slug": "terracotta-products", "image": "/images/products/pdf-catalogue/page-29.jpg"}, {"name": "Roofing Tiles", "cover": "/images/products/roofing-tiles/roofing-tiles-kavelu.jpg", "nameHi": "छत की टाइलें", "slug": "roofing-tiles", "image": "/images/products/pdf-catalogue/page-01.jpg"}, {"name": "Fly Ash Bricks", "cover": "/images/products/fly-ash-bricks/fly-ash-bricks.jpg", "nameHi": "फ्लाई ऐश ब्रिक्स", "slug": "fly-ash-bricks", "image": "/images/products/pdf-catalogue/page-14.jpg"}] as const;
export interface PdfCatalogueItem { slug: string; name: string; nameHi: string; category: string; sourcePages: number[]; images: string[]; sizes: string[]; variants: string[]; specifications: {label: string; value: string}[]; description: string; descriptionHi: string; }
const PDF_CATALOGUE_WITH_LEGACY: PdfCatalogueItem[] = [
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
  },
  {
    "slug": "catalogue-jali-opal",
    "name": "Opal Jali",
    "nameHi": "ओपल जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      2
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-opal.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Opal Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की ओपल जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-amber",
    "name": "Amber Jali",
    "nameHi": "एम्बर जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      3
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-amber.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Amber Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की एम्बर जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-arrow",
    "name": "Arrow Jali",
    "nameHi": "एरो जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      4
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-arrow.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Arrow Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की एरो जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-cubiq",
    "name": "Cubiq Jali",
    "nameHi": "क्यूबिक जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      5
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-cubiq.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Cubiq Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की क्यूबिक जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-diamond",
    "name": "Diamond Jali",
    "nameHi": "डायमंड जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      6
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-diamond.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Diamond Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की डायमंड जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-lily",
    "name": "Lily Jali",
    "nameHi": "लिली जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      7
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-lily.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Lily Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की लिली जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-slice",
    "name": "Slice Jali",
    "nameHi": "स्लाइस जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      8
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-slice.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Slice Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की स्लाइस जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-zibra-2",
    "name": "Zibra 2 Jali",
    "nameHi": "ज़िब्रा 2 जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      9
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-zibra-2.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Zibra 2 Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की ज़िब्रा 2 जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-pearl",
    "name": "Pearl Jali",
    "nameHi": "पर्ल जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      10
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-pearl.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Pearl Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की पर्ल जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-four-petal",
    "name": "Four Petal Jali",
    "nameHi": "फोर पेटल जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      11
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-four-petal.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Four Petal Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की फोर पेटल जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-square",
    "name": "Square Jali",
    "nameHi": "स्क्वायर जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      12
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-square.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Square Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की स्क्वायर जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-lotus",
    "name": "Lotus Jali",
    "nameHi": "लोटस जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      13
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-lotus.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Lotus Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की लोटस जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-camp",
    "name": "Camp Jali",
    "nameHi": "कैम्प जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      14
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-camp.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Camp Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की कैम्प जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-vastu-cube",
    "name": "Vastu Cube Jali",
    "nameHi": "वास्तु क्यूब जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      15
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-vastu-cube.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Vastu Cube Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की वास्तु क्यूब जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-swastic",
    "name": "Swastic Jali",
    "nameHi": "स्वास्तिक जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      16
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-swastic.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Swastic Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की स्वास्तिक जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-quadra",
    "name": "Quadra Jali",
    "nameHi": "क्वाड्रा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      17
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-quadra.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Quadra Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की क्वाड्रा जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-star",
    "name": "Star Jali",
    "nameHi": "स्टार जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      18
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-star.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Star Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की स्टार जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-kitkat",
    "name": "Kitkat Jali",
    "nameHi": "किटकैट जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      19
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-kitkat.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Kitkat Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की किटकैट जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-triangle",
    "name": "Triangle Jali",
    "nameHi": "ट्रायंगल जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      20
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-triangle.jpg"
    ],
    "sizes": [
      "200 x 200 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "200 x 200 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "1 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Triangle Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की ट्रायंगल जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-florenza",
    "name": "Florenza Jali",
    "nameHi": "फ्लोरेंज़ा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      21
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-florenza.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Florenza Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की फ्लोरेंज़ा जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-pluto",
    "name": "Pluto Jali",
    "nameHi": "प्लूटो जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      22
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-pluto.jpg"
    ],
    "sizes": [
      "200 x 200 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "200 x 200 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "1 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Pluto Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की प्लूटो जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-vista",
    "name": "Vista Jali",
    "nameHi": "विस्टा जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      23
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-vista.jpg"
    ],
    "sizes": [
      "300 x 100 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "300 x 100 mm"
      },
      {
        "label": "Thickness",
        "value": "60 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Vista Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की विस्टा जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-crystal",
    "name": "Crystal Jali",
    "nameHi": "क्रिस्टल जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      24
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-crystal.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Crystal Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की क्रिस्टल जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-matrix",
    "name": "Matrix Jali",
    "nameHi": "मैट्रिक्स जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      25
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-matrix.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Matrix Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की मैट्रिक्स जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-nexus",
    "name": "Nexus Jali",
    "nameHi": "नेक्सस जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      26
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-nexus.jpg"
    ],
    "sizes": [
      "205 x 205 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "205 x 205 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "2.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Nexus Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की नेक्सस जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-edan",
    "name": "Edan Jali",
    "nameHi": "ईडन जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      29
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-edan.jpg"
    ],
    "sizes": [
      "300 x 200 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "300 x 200 mm"
      },
      {
        "label": "Thickness",
        "value": "63 mm"
      },
      {
        "label": "Weight",
        "value": "4.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "Edan Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की ईडन जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "catalogue-jali-i",
    "name": "I Jali",
    "nameHi": "आई जाली",
    "category": "Terracotta Products",
    "sourcePages": [
      30
    ],
    "images": [
      "/images/products/terracotta-catalogue/catalogue-jali-i.jpg"
    ],
    "sizes": [
      "200 x 100 mm"
    ],
    "variants": [],
    "specifications": [
      {
        "label": "Dimensions",
        "value": "200 x 100 mm"
      },
      {
        "label": "Thickness",
        "value": "100 mm"
      },
      {
        "label": "Weight",
        "value": "1.5 kg"
      },
      {
        "label": "Colour",
        "value": "Natural Terracotta"
      }
    ],
    "description": "I Jali from the supplied Terracotta Collection catalogue. Confirm availability and dimensions before ordering.",
    "descriptionHi": "दिए गए टेराकोटा कलेक्शन कैटलॉग की आई जाली। ऑर्डर से पहले उपलब्धता और माप की पुष्टि करें।"
  },
  {
    "slug": "stone-finish-paver-pathway",
    "name": "Stone-Finish Paver Pathway",
    "nameHi": "स्टोन-फिनिश पेवर पाथवे",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/stone-finish-paver-pathway.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "mixed-size-cobble-pavers",
    "name": "Mixed-Size Cobble Pavers",
    "nameHi": "अलग आकार के कॉबल पेवर्स",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/mixed-size-cobble-pavers.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "stone-texture-cobble-pavers",
    "name": "Stone-Texture Cobble Pavers",
    "nameHi": "स्टोन-टेक्सचर कॉबल पेवर्स",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/stone-texture-cobble-pavers.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "square-paver-walkway",
    "name": "Square Paver Walkway",
    "nameHi": "स्क्वायर पेवर वॉकवे",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/square-paver-walkway.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "linear-rectangular-pavers",
    "name": "Linear Rectangular Pavers",
    "nameHi": "लाइनियर रेक्टैंगुलर पेवर्स",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/linear-rectangular-pavers.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "rectangular-paver-courtyard",
    "name": "Rectangular Paver Courtyard",
    "nameHi": "रेक्टैंगुलर पेवर आँगन",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/rectangular-paver-courtyard.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "cobble-stone-driveway",
    "name": "Cobble Stone Driveway",
    "nameHi": "कॉबल स्टोन ड्राइववे",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/cobble-stone-driveway.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  {
    "slug": "hexagonal-paver-walkway",
    "name": "Hexagonal Paver Walkway",
    "nameHi": "हेक्सागोनल पेवर वॉकवे",
    "category": "Paver Blocks",
    "sourcePages": [],
    "images": [
      "/images/products/paver-installations/hexagonal-paver-walkway.jpg"
    ],
    "sizes": [],
    "variants": [],
    "specifications": [],
    "description": "Installation reference from the supplied photograph. Shape-based name; material, dimensions and availability are subject to confirmation.",
    "descriptionHi": "आपकी दी गई फोटो का इंस्टॉलेशन उदाहरण। नाम आकार के अनुसार है; सामग्री, माप और उपलब्धता की पुष्टि करें।"
  },
  // Paver/cladding catalogue update ported from ch7nces/sre-operations-hub.
  // These REPLACE the old Paver Blocks / Cladding Bricks entries above
  // (filtered out below); see src/lib/catalog-updates.ts — images are the
  // paver names/dimensions/photos from Madhav's Paver.pdf (see
  // src/lib/catalog-updates.ts and src/lib/paver-images.ts); cladding
  // photographs are served from the published Lovable project.
  ...CATALOG_UPDATE_ITEMS.map(item => ({
    slug: item.slug,
    name: item.name,
    nameHi: item.nameHi,
    category: item.category,
    sourcePages: [],
    images: [item.image, ...(item.tileImage ? [item.tileImage] : [])],
    sizes: item.dimensions ?? [],
    variants: item.colours ?? item.grades ?? [],
    specifications: [
      ...(item.dimensions?.length ? [{ label: "Size", value: item.dimensions.join(", ") }] : []),
      ...(item.coverage ? [{ label: "Coverage", value: item.coverage }] : []),
      ...(item.colours?.length ? [{ label: "Colour options", value: item.colours.join(", ") }] : []),
      ...(item.grades?.length ? [{ label: "Grade options", value: item.grades.join(", ") }] : []),
    ],
    description: item.description,
    descriptionHi: item.descriptionHi,
  })),
];

/**
 * Public catalogue: the new paver/cladding/cover-block designs replace the old ones.
 * Legacy Paver Blocks / Cladding Bricks / Cover Blocks entries stay in the source array
 * above as the PDF transcription reference but are not published.
 */
export const PDF_CATALOGUE: PdfCatalogueItem[] = PDF_CATALOGUE_WITH_LEGACY.filter(
  item =>
    (item.category !== "Paver Blocks" && item.category !== "Cladding Bricks" && item.category !== "Cover Blocks") ||
    // Catalogue-update entries (appended above) have no PDF source page;
    // legacy entries reusing an updated slug must not duplicate them.
    (item.sourcePages.length === 0 &&
      CATALOG_UPDATE_ITEMS.some(update => update.slug === item.slug)),
);
