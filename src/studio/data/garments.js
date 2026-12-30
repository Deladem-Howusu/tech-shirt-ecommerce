/**
 * Garment catalogue.
 *
 * Every view is a 1200 x 1400 image pair in /public/studio/<id>/:
 *   <view>.webp         neutral white garment (lighting + fabric only), transparent background
 *   <view>-normal.webp  R/G = surface direction (bends artwork), B = printable mask (cords, buttons)
 *
 * All coordinates below are in that 1200 x 1400 image space. "Left" and
 * "right" are always the wearer's left and right, as print shops use them.
 */
export const FRAME = { width: 1200, height: 1400 };

export const VIEWS = [
  { id: "front", label: "Front" },
  { id: "back", label: "Back" },
  { id: "left", label: "Left side" },
  { id: "right", label: "Right side" },
];

export const PLACEMENTS = [
  { id: "front", label: "Full front", view: "front" },
  { id: "center", label: "Center", view: "front" },
  { id: "leftChest", label: "Left chest", view: "front" },
  { id: "rightChest", label: "Right chest", view: "front" },
  { id: "back", label: "Back", view: "back" },
  { id: "leftSleeve", label: "Left sleeve", view: "left" },
  { id: "rightSleeve", label: "Right sleeve", view: "right" },
  { id: "leftSide", label: "Left side", view: "left" },
  { id: "rightSide", label: "Right side", view: "right" },
];

const spot = (x, y, width, height) => ({ x, y, width, height });

export const GARMENTS = [
  {
    id: "tee",
    name: "Classic T-shirt",
    blurb: "Regular fit, mid-weight cotton jersey",
    price: 29.99,
    cmPerPx: 0.094,
    spots: {
      front: spot(600, 680, 420, 620),
      center: spot(600, 540, 300, 300),
      leftChest: spot(735, 430, 130, 130),
      rightChest: spot(465, 430, 130, 130),
      back: spot(598, 620, 420, 640),
      leftSleeve: spot(640, 410, 130, 150),
      rightSleeve: spot(572, 420, 130, 150),
      leftSide: spot(615, 900, 260, 420),
      rightSide: spot(590, 900, 260, 420),
    },
  },
  {
    id: "oversized",
    name: "Oversized T-shirt",
    blurb: "Drop shoulder, long body, wide sleeves",
    price: 39.99,
    cmPerPx: 0.1,
    spots: {
      front: spot(600, 640, 440, 760),
      center: spot(600, 460, 310, 310),
      leftChest: spot(735, 350, 130, 130),
      rightChest: spot(465, 350, 130, 130),
      back: spot(605, 600, 440, 760),
      leftSleeve: spot(652, 370, 115, 160),
      rightSleeve: spot(540, 370, 115, 160),
      leftSide: spot(610, 940, 280, 460),
      rightSide: spot(595, 940, 280, 460),
    },
  },
  {
    id: "hoodie",
    name: "Pullover hoodie",
    blurb: "Brushed fleece with drawcord hood",
    price: 69.99,
    cmPerPx: 0.092,
    spots: {
      front: spot(595, 740, 420, 600),
      center: spot(595, 740, 290, 280),
      leftChest: spot(770, 480, 125, 125),
      rightChest: spot(420, 480, 125, 125),
      back: spot(605, 800, 440, 540),
      leftSleeve: spot(580, 640, 120, 380),
      rightSleeve: spot(622, 640, 120, 380),
      leftSide: spot(395, 800, 95, 420),
      rightSide: spot(808, 800, 95, 420),
    },
  },
  {
    id: "sweatshirt",
    name: "Crew sweatshirt",
    blurb: "Relaxed crew neck with ribbed cuffs",
    price: 59.99,
    cmPerPx: 0.096,
    spots: {
      front: spot(600, 700, 420, 580),
      center: spot(600, 590, 300, 300),
      leftChest: spot(745, 480, 125, 125),
      rightChest: spot(455, 480, 125, 125),
      back: spot(600, 640, 420, 640),
      leftSleeve: spot(592, 660, 125, 420),
      rightSleeve: spot(598, 660, 125, 420),
      leftSide: spot(765, 830, 115, 420),
      rightSide: spot(428, 830, 115, 420),
    },
  },
  {
    id: "polo",
    name: "Polo shirt",
    blurb: "Knitted collar and buttoned placket",
    price: 49.99,
    cmPerPx: 0.094,
    spots: {
      front: spot(600, 760, 420, 560),
      center: spot(600, 640, 290, 290),
      leftChest: spot(745, 460, 120, 120),
      rightChest: spot(455, 460, 120, 120),
      back: spot(600, 640, 420, 680),
      leftSleeve: spot(655, 420, 120, 150),
      rightSleeve: spot(552, 420, 120, 150),
      leftSide: spot(615, 940, 270, 440),
      rightSide: spot(585, 940, 270, 440),
    },
  },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const getGarment = (id) =>
  GARMENTS.find((garment) => garment.id === id) ?? GARMENTS[0];

export const getPlacement = (id) =>
  PLACEMENTS.find((placement) => placement.id === id);

export const defaultPlacementFor = (view) =>
  ({ front: "center", back: "back", left: "leftSleeve", right: "rightSleeve" })[
    view
  ];

export const garmentImages = (garmentId, view) => ({
  shade: `/studio/${garmentId}/${view}.webp`,
  normal: `/studio/${garmentId}/${view}-normal.webp`,
});

/** CC BY 4.0 requires credit wherever the mockups are used. */
export const GARMENT_CREDITS = [
  { garment: "Classic T-shirt", title: "Tshirt With Etecet", author: "am_render", url: "https://sketchfab.com/3d-models/tshirt-with-etecet-4b59720c67c74be7a95e59d9f52df88b" },
  { garment: "Oversized T-shirt", title: "T Shirt", author: "Garry Smiths", url: "https://sketchfab.com/3d-models/t-shirt-0c2da077451f46c789ebd023cebd6c4e" },
  { garment: "Pullover hoodie", title: "卫衣", author: "xjf369017718", url: "https://sketchfab.com/3d-models/329916fa3384423ebdd3a7cf9e2822d7" },
  { garment: "Crew sweatshirt", title: "SWEATSHIRT", author: "CONCEAL", url: "https://sketchfab.com/3d-models/sweatshirt-7c442e696c96455d848d964e79e29464" },
  { garment: "Polo shirt", title: "T-shirt Polo Lengan Pendek (Model 2)", author: "Ikal.Ichwan", url: "https://sketchfab.com/3d-models/t-shirt-polo-lengan-pendek-model-2-0ca5cefbaecd4ece83e8b2fe9d011225" },
];
