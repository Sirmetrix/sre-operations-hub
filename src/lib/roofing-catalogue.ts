const image0 = { url: "/images/products/roofing-tiles/double-bamboo-catalogue.jpg" };
const image1 = { url: "/images/products/roofing-tiles/rajwadi-bamboo-catalogue.jpg" };
const image2 = { url: "/images/products/roofing-tiles/rope-bamboo-catalogue.jpg" };
const image3 = { url: "/images/products/roofing-tiles/silver-bamboo-catalogue.jpg" };
const image4 = { url: "/images/products/roofing-tiles/mine-white-house-catalogue.jpg" };
const image5 = { url: "/images/products/roofing-tiles/m-channel-catalogue.jpg" };
const image6 = { url: "/images/products/roofing-tiles/round-channel-catalogue.jpg" };
const image7 = { url: "/images/products/roofing-tiles/rajwadi-channel-8x4-catalogue.jpg" };
const image8 = { url: "/images/products/roofing-tiles/plain-bricks-catalogue.jpg" };
const image9 = { url: "/images/products/roofing-tiles/grove-bricks-catalogue.jpg" };
const image10 = { url: "/images/products/roofing-tiles/ridge-catalogue.jpg" };
const image11 = { url: "/images/products/roofing-tiles/medium-taylor-catalogue.jpg" };
const image12 = { url: "/images/products/roofing-tiles/mini-taylor-catalogue.jpg" };
const image13 = { url: "/images/products/roofing-tiles/roofing-tiles-8x5-catalogue.jpg" };
const image14 = { url: "/images/products/roofing-tiles/rajwadi-channel-8x5-catalogue.jpg" };
const image15 = { url: "/images/products/roofing-tiles/royal-channel-catalogue.jpg" };
const image16 = { url: "/images/products/roofing-tiles/triple-rajwadi-channel-catalogue.jpg" };
const image17 = { url: "/images/products/roofing-tiles/triple-m-channel-catalogue.jpg" };
const image18 = { url: "/images/products/roofing-tiles/triple-royale-channel-catalogue.jpg" };
const image19 = { url: "/images/products/roofing-tiles/big-white-house-catalogue.jpg" };
const image20 = { url: "/images/products/roofing-tiles/roofing-tiles-15x9-catalogue.jpg" };
const image21 = { url: "/images/products/roofing-tiles/roofing-ridge-catalogue.jpg" };
const image22 = { url: "/images/products/roofing-tiles/plain-flooring-tiles-catalogue.jpg" };
const image23 = { url: "/images/products/roofing-tiles/four-bamboo-catalogue.jpg" };
const image24 = { url: "/images/products/roofing-tiles/four-rajwadi-catalogue.jpg" };
const image25 = { url: "/images/products/roofing-tiles/paras-flower-catalogue.jpg" };
const image26 = { url: "/images/products/roofing-tiles/pencil-flower-catalogue.jpg" };
const image27 = { url: "/images/products/roofing-tiles/plain-flower-catalogue.jpg" };

/** Literal specifications transcribed from all six supplied PDF pages. */
export const ROOFING_CATALOGUE = [
  { slug: "double-bamboo", name: "Double Bamboo", size: "9 x 3 inches", weight: "400 g", piecesPer100SqFt: 535, sourcePage: 1, image: image0.url },
  { slug: "rajwadi-bamboo", name: "Rajwadi Bamboo", size: "9 x 3 inches", weight: "400 g", piecesPer100SqFt: 540, sourcePage: 1, image: image1.url },
  { slug: "rope-bamboo", name: "Rope Bamboo", size: "9 x 3 inches", weight: "400 g", piecesPer100SqFt: 540, sourcePage: 1, image: image2.url },
  { slug: "silver-bamboo", name: "Silver Bamboo", size: "8 x 4 inches", weight: "450 g", piecesPer100SqFt: 450, sourcePage: 1, image: image3.url },
  { slug: "mine-white-house", name: "Mine White House", size: "8 x 4 inches", weight: "400 g", piecesPer100SqFt: 450, sourcePage: 1, image: image4.url },
  { slug: "m-channel", name: "M Channel", size: "8 x 4 inches", weight: "450 g", piecesPer100SqFt: 450, sourcePage: 1, image: image5.url },
  { slug: "round-channel", name: "Round Channel", size: "8 x 4 inches", weight: "400 g", piecesPer100SqFt: 450, sourcePage: 2, image: image6.url },
  { slug: "rajwadi-channel-8x4", name: "Rajwadi Channel (8 x 4)", size: "8 x 4 inches", weight: "450 g", piecesPer100SqFt: 450, sourcePage: 2, image: image7.url },
  { slug: "plain-bricks", name: "Plain Bricks (Tikhi Dhar Patti)", size: "9 x 3 inches", weight: "400 g", piecesPer100SqFt: 540, sourcePage: 2, image: image8.url },
  { slug: "grove-bricks", name: "Grove Bricks (Midhi Dhar Patti)", size: "9 x 3 inches", weight: "400 g", piecesPer100SqFt: 540, sourcePage: 2, image: image9.url },
  { slug: "ridge", name: "Ridge", size: "8 x 4 inches", weight: "500 g", piecesPer100SqFt: 175, sourcePage: 3, image: image10.url },
  { slug: "medium-taylor", name: "Medium Taylor", size: "9 x 7 inches", weight: "800 g", piecesPer100SqFt: 300, sourcePage: 3, image: image11.url },
  { slug: "mini-taylor", name: "Mini Taylor", size: "7 x 5 inches", weight: "400 g", piecesPer100SqFt: 625, sourcePage: 3, image: image12.url },
  { slug: "roofing-tiles-8x5", name: "Roofing Tiles (8 x 5)", size: "8 x 5 inches", weight: "500 g", piecesPer100SqFt: 500, sourcePage: 3, image: image13.url },
  { slug: "rajwadi-channel-8x5", name: "Rajwadi Channel (8 x 5)", size: "8 x 5 inches", weight: "550 g", piecesPer100SqFt: 360, sourcePage: 3, image: image14.url },
  { slug: "royal-channel", name: "Royal Channel", size: "8 x 5 inches", weight: "550 g", piecesPer100SqFt: 360, sourcePage: 3, image: image15.url },
  { slug: "triple-rajwadi-channel", name: "Triple Rajwadi Channel", size: "8 x 5.5 inches", weight: "550 g", piecesPer100SqFt: 360, sourcePage: 4, image: image16.url },
  { slug: "triple-m-channel", name: "Triple M Channel", size: "8 x 5 inches", weight: "550 g", piecesPer100SqFt: 360, sourcePage: 4, image: image17.url },
  { slug: "triple-royale-channel", name: "Triple Royale Channel", size: "8 x 5 inches", weight: "650 g", piecesPer100SqFt: 360, sourcePage: 4, image: image18.url },
  { slug: "big-white-house", name: "Big White House W/O Plate", size: "7 x 6 inches", weight: "600 g", piecesPer100SqFt: 320, sourcePage: 4, image: image19.url },
  { slug: "roofing-tiles-15x9", name: "Roofing Tiles (15 x 9)", size: "15 x 9 inches", weight: "2.000 kg", piecesPer100SqFt: 145, sourcePage: 5, image: image20.url },
  { slug: "roofing-ridge", name: "Roofing Ridge", size: "15 x 9 inches", weight: "2.500 kg", piecesPer100SqFt: 100, sourcePage: 5, image: image21.url },
  { slug: "plain-flooring-tiles", name: "Plain Flooring Tiles", size: "8 x 8 inches", weight: "1 kg", piecesPer100SqFt: 225, sourcePage: 5, image: image22.url },
  { slug: "four-bamboo", name: "Four Bamboo", size: "9 x 6 inches", weight: "800 g", piecesPer100SqFt: 265, sourcePage: 6, image: image23.url },
  { slug: "four-rajwadi", name: "Four Rajwadi", size: "9 x 6 inches", weight: "800 g", piecesPer100SqFt: 280, sourcePage: 6, image: image24.url },
  { slug: "paras-flower", name: "Paras Flower", size: "7 x 7 inches", weight: "400 g", piecesPer100SqFt: 600, sourcePage: 6, image: image25.url },
  { slug: "pencil-flower", name: "Pencil Flower", size: "7 x 7 inches", weight: "400 g", piecesPer100SqFt: 600, sourcePage: 6, image: image26.url },
  { slug: "plain-flower", name: "Plain Flower", size: "7 x 7 inches", weight: "400 g", piecesPer100SqFt: 600, sourcePage: 6, image: image27.url }
] as const;
