const { Cup } = require("../models");

const cupdata = [
  {
    name: "Brown pumpkin",
    type: "tumbler",
    size: 16,
    price: 24.95,
    filename: "Brown-Pumpkin-Tumbler.jpg",
    launch: 3,
  },
  {
    name: "Green drip",
    type: "cold cup",
    size: 24,
    price: 29.95,
    filename: "Green-Drip-Cold-Cup.jpg",
    launch: 3,
  },
  {
    name: "Green pumpkin",
    type: "tumbler",
    size: 12,
    price: 22.95,
    filename: "Green-Pumpkin-Tumbler.jpg",
    launch: 3,
  },
  {
    name: "Multi color",
    type: "cold cup",
    size: 24,
    price: 27.95,
    filename: 'Multi-Cold-Cup.jpg',
    launch: 3
  },
  {
    name: "Multi color drip",
    type: "cold cup",
    size: 16,
    price: 24.95,
    filename: 'Multi-Drip-Cold-Cup.jpg',
    launch: 3
  },
  {
    name: "Pink pumpkin mug",
    type: "mug",
    size: 12,
    price: 19.95,
    filename: 'Pink-Pumpkin-Mug.jpg',
    launch: 3
  },
  {
    name: "Pumpkin fog",
    type: "cold cup",
    size: 24,
    price: 29.95,
    filename: 'Pumpkin-Fog-Cold-Cup.jpg',
    launch: 3
  },
  {
    name: "Skull mug",
    type: "mug",
    size: 14,
    price: 26.95,
    filename: 'Skull-Mug.jpg',
    launch: 3
  },
  {
    name: "Yiqiao Wang Cold Cup",
    type: "cold cup",
    size: 24,
    price: 32.95,
    filename: 'Yiqiao-Wang-cold-cup.jpg',
    launch: 1
  },
  {
    name: "Yiqiao Wang mug",
    type: "mug",
    size: 12,
    price: 18.95,
    filename: 'Yiqiao-Wang-mug.jpg',
    launch: 1
  },
  {
    name: "Yiqiao Wang tumbler",
    type: "tumbler",
    size: 16,
    price: 28.95,
    filename: 'Yiqiao-Wang-tumbler.jpg',
    launch: 1
  },
  {
    name: "Floral leaves",
    type: "cold cup",
    size: 24,
    price: 29.95,
    filename: 'Floral-Leaves-Cold-Cup.jpg',
    launch: 1
  },
  {
    name: "Gradient Sunset",
    type: "cold cup",
    size: 24,
    price: 27.95,
    filename: 'Gradient-Sunset-Cold-Cup.jpg',
    launch: 1
  },
  {
    name: "Immersive florals",
    type: "cold cup",
    size: 24,
    price: 31.95,
    filename: 'Immersive-Florals-Cold-Cup.jpg',
    launch: 1
  },
  {
    name: "Iridescent Magenta Bling",
    type: "cold cup",
    size: 24,
    price: 34.95,
    filename: 'Iridescent-Magenta-Bling-Cold-Cup.jpg',
    launch: 1
  },
  {
    name: "Teal Splash Bling",
    type: "cold cup",
    size: 24,
    price: 39.95,
    filename: 'Teal-Splash-Bling-Cold-Cup-and-Keychain.jpg',
    launch: 1
  },
  {
    name: "Tri-Colored Fluorescent Yellow",
    type: "cold cup",
    size: 24,
    price: 29.95,
    filename: 'Tri-Colored-Fluorescent-Yellow-and-Tangerine-Cold-Cups.jpg',
    launch: 1
  },
  {
    name: "Tri-Colored Fluorescent Tangerine",
    type: "cold cup",
    size: 24,
    price: 29.95,
    filename: 'Tri-Colored-Fluorescent-Tangerine-Cold-Cup.jpg',
    launch: 1
  },
  {
    name: "Back to School",
    type: "cold cup",
    size: 24,
    price: 26.95,
    filename: 'Back-to-School-Cold-Cup.jpg',
    launch: 2
  },
  {
    name: "Cobalt Grid",
    type: "cold cup",
    size: 24,
    price: 28.95,
    filename: 'Cobalt-Grid-Cold-Cup.jpg',
    launch: 2
  },
  {
    name: "Fluorescent Rainbow",
    type: "cold cup",
    size: 24,
    price: 27.95,
    filename: 'Fluorescent-Rainbow-Cold-Cup.jpg',
    launch: 2
  },
  {
    name: "Fuchsia Glow Water Bottle",
    type: "water bottle",
    size: 24,
    price: 24.95,
    filename: 'Fuchsia-Glow-Water-Bottle.jpg',
    launch: 2
  },
  {
    name: "Iridescent Print",
    type: "cold cup",
    size: 24,
    price: 28.95,
    filename: 'Iridescent-Print-Cold-Cup.jpg',
    launch: 2
  },
  {
    name: "Lime Kaleidoscope",
    type: "cold cup",
    size: 24,
    price: 26.95,
    filename: 'Lime-Kaleidoscope-Cold-Cup.jpg',
    launch: 2
  },
  {
    name: "Teal Stainless Steel",
    type: "tumbler",
    size: 16,
    price: 32.95,
    filename: 'Teal-Stainless-Steel-Tumbler.jpg',
    launch: 2,
  },
];

const seedCups = () => Cup.bulkCreate(cupdata);

module.exports = seedCups;