// Seed catalog. The admin "Add product" / "Edit product" forms push items
// into this same shape via ProductContext — nothing else needs to change.
//
// ADDING YOUR OWN IMAGES: set `image` to a data URL (what the admin's file
// upload produces) or any reachable https:// URL. Leave it null to show
// the "Add image" placeholder tile.
//
// `offer` is optional: { tag: "20% OFF", percent: 20 } shows a badge on the
// card and discounts the displayed price.

const PRODUCTS = [
  { id: "p1", name: "Velvet Matte Lipstick", brand: "Lumiere", category: "Makeup", price: 599, image: null,
    offer: { tag: "20% OFF", percent: 20 },
    description: "A weightless matte lipstick that lasts through meals and meetings without drying your lips out.",
    shades: [{ name: "Rosewood", hex: "#B5545F" }, { name: "Terracotta", hex: "#A65A45" }, { name: "Berry", hex: "#8C3B33" }, { name: "Bare Rose", hex: "#C2707E" }],
    reviews: [
      { id: 1, name: "Ananya Sharma", rating: 5, date: "2026-07-08", comment: "Absolutely loved the matte finish, lasted all day without drying my lips out." },
      { id: 2, name: "Priya Menon", rating: 4, date: "2026-06-20", comment: "Great pigment payoff. Wish there were a couple more shades in this line." },
    ] },
  { id: "p2", name: "Hair Repair Shampoo", brand: "Herbica", category: "Hair Care", price: 749, image: null,
    description: "A sulphate-free shampoo built around argan oil and hydrolysed keratin to rebuild damaged strands.",
    reviews: [{ id: 1, name: "Kavya Reddy", rating: 5, date: "2026-07-18", comment: "My hair fall reduced noticeably within two weeks of using this." }] },
  { id: "p3", name: "Dew Barrier Moisturizer", brand: "PureGlow", category: "Skincare", price: 1450, image: null,
    description: "A ceramide-rich moisturizer that locks in hydration and repairs your skin barrier.",
    reviews: [{ id: 1, name: "Ritika Nair", rating: 5, date: "2026-07-16", comment: "Finally a moisturizer that doesn't break me out." }] },
  { id: "p4", name: "Vitamin C Brightening Serum", brand: "PureGlow", category: "Skincare", price: 1199, image: null,
    offer: { tag: "Buy 1 Get 1", percent: 0 },
    description: "15% stabilized vitamin C with ferulic acid to fade dullness and even out tone over 4-6 weeks.", reviews: [] },
  { id: "p5", name: "Rose Quartz Facial Roller", brand: "Terra Skin", category: "Beauty Tools", price: 899, image: null,
    description: "A hand-cut rose quartz roller for lymphatic drainage and de-puffing.", reviews: [] },
  { id: "p6", name: "Amber Bloom Eau de Parfum", brand: "SilkRoute", category: "Fragrance", price: 3499, image: null,
    description: "Warm amber, cedar and a soft floral heart. 50ml, lasts 8+ hours on skin.",
    reviews: [{ id: 1, name: "Meera Iyer", rating: 4, date: "2026-05-30", comment: "Smells expensive. Projects well without being overpowering." }] },
  { id: "p7", name: "Silk Finish Foundation", brand: "Lumiere", category: "Makeup", price: 1299, image: null,
    description: "A buildable, serum-based foundation with a natural skin-like finish. Shade-matched across 28 tones.",
    shades: [{ name: "Linen", hex: "#F4DCC5" }, { name: "Wheat", hex: "#E3B48C" }, { name: "Amber", hex: "#B87F58" }, { name: "Umber", hex: "#7C4A2E" }], reviews: [] },
  { id: "p8", name: "Charcoal Detox Face Wash", brand: "Terra Skin", category: "Skincare", price: 499, image: null,
    description: "Activated charcoal and salicylic acid face wash for oily, congestion-prone skin.",
    reviews: [{ id: 1, name: "Sneha Rao", rating: 3, date: "2026-06-29", comment: "Good for oil control but a little drying if used twice a day." }] },
  { id: "p9", name: "Argan Gloss Hair Serum", brand: "Herbica", category: "Hair Care", price: 649, image: null,
    description: "A lightweight finishing serum that tames frizz and adds shine without weighing hair down.", reviews: [] },
  { id: "p10", name: "Precision Brush Set (5pc)", brand: "CityBloom", category: "Beauty Tools", price: 1099, image: null,
    description: "Five vegan-bristle brushes covering base, blush, contour, and blending.", reviews: [] },
  { id: "p11", name: "Coconut Milk Conditioner", brand: "Herbica", category: "Hair Care", price: 699, image: null,
    description: "A rinse-out conditioner that detangles and softens without silicone buildup.", reviews: [] },
  { id: "p12", name: "Matte Compact Powder", brand: "Lumiere", category: "Makeup", price: 799, image: null,
    offer: { tag: "15% OFF", percent: 15 },
    shades: [{ name: "Ivory", hex: "#F0DCC0" }, { name: "Beige", hex: "#DDB98C" }, { name: "Caramel", hex: "#B07D4F" }],
    description: "A featherweight, shine-controlling pressed powder for a soft-focus finish.", reviews: [] },
  { id: "p13", name: "Hyaluronic Acid Booster", brand: "PureGlow", category: "Skincare", price: 999, image: null,
    description: "Multi-weight hyaluronic acid for plumping and all-day hydration under makeup or alone.", reviews: [] },
  { id: "p14", name: "Citrus Grove Eau de Toilette", brand: "SilkRoute", category: "Fragrance", price: 2699, image: null,
    description: "Bright bergamot and grapefruit over a clean musk base. 100ml.", reviews: [] },
  { id: "p15", name: "Jade Gua Sha Tool", brand: "Terra Skin", category: "Beauty Tools", price: 649, image: null,
    description: "A hand-carved jade gua sha for facial massage and contouring routines.", reviews: [] },
  { id: "p16", name: "Everyday Kajal", brand: "Lumiere", category: "Makeup", price: 349, image: null,
    description: "A smudge-proof kohl kajal that glides on without tugging, 12-hour wear.", reviews: [] },
  { id: "p17", name: "Sea Salt Texturising Spray", brand: "Herbica", category: "Hair Care", price: 599, image: null,
    description: "A lightweight texturising spray for beachy waves without the crunch.", reviews: [] },
  { id: "p18", name: "Niacinamide 10% Serum", brand: "PureGlow", category: "Skincare", price: 899, image: null,
    offer: { tag: "10% OFF", percent: 10 },
    description: "Pore-refining, oil-balancing niacinamide serum for congestion-prone skin.", reviews: [] },
  { id: "p19", name: "Bloom Body Mist", brand: "SilkRoute", category: "Fragrance", price: 799, image: null,
    description: "A light, layerable body mist in a soft floral-musk scent.", reviews: [] },
  { id: "p20", name: "Silicone Blender Sponge Duo", brand: "CityBloom", category: "Beauty Tools", price: 449, image: null,
    description: "Two reusable silicone sponges for streak-free foundation and skincare application.", reviews: [] },
];

export default PRODUCTS;
