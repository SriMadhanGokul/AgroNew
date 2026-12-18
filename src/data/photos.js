/**
 * Royalty-free Unsplash photos (Unsplash License: free to use, no attribution required).
 * Each slot has its own photo so no image repeats across the home page.
 * Photos are loaded from images.unsplash.com at the size requested by photo(id, width).
 */
const photo = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

/** Nine science domains, in order (domain index 0 to 8). */
export const DOMAIN_PHOTOS = [
  photo('1767601047601-beb016409dc0'), // Environment & Ecology: misty evergreen forest
  photo('1621460248083-6271cc4437a8'), // Agriculture & Farming: hands planting seedlings
  photo('1505253716362-afaea1d3d1af'), // Health & Nutrition: fresh salad bowl
  photo('1630623093145-f606591c2546'), // Traditional Medical Systems: ginger root
  photo('1760671068938-b627ad88b486'), // Water, Hydro & Earth: calm lake
  photo('1768467040818-3594e3f7ef4f'), // Vedic, Vastu & Space: starry sky
  photo('1708311000280-861d2c89305a'), // Sound, Light & Vibration: rainbow light
  photo('1764111585844-13de9f5831c9'), // Soul, Brain & Mind: yoga practice
  photo('1762923634107-52d04a74c0cf'), // Consciousness & Energy: red nebulae
];

/** Nine resource pillars, in order (pillar index 0 to 8). */
export const PILLAR_PHOTOS = [
  photo('1741027911956-db63415dcedf'), // Seeds & Soil: seedlings sprouting
  photo('1633786902074-19d9c2bf1212'), // Goshala & Dairy: dairy cow in shed
  photo('1694035449736-3183ec72c94e'), // Botanicals & Herbs: jars of herbs
  photo('1758573728869-d25eb4bafb67'), // Grains & Foods: golden wheat
  photo('1761971975724-31001b4de0bf'), // Wellness & Care: yoga studio
  photo('1527690499469-ef2eff9c6735'), // Eco & Vastu Build: green roof garden
  photo('1716712517550-94fd6af34957'), // Sound & Sensory: wave of light
  photo('1581091007718-0c50d599bfd0'), // Tools & Lab Kits: microscope and petri dish
  photo('1759317700289-2f4be8f9b1db'), // Archives & Network: row of old books
];

/** Ecosystem portals, keyed by portal name as it appears in the data. */
export const PORTAL_PHOTOS = {
  Arvimart: photo('1788710737703-48dee6844122'), // fresh vegetables on market stall
  Agrospacenaturehub: photo('1623136299195-570a06bdae6b'), // greenhouse of plants
  Vanamritha: photo('1486484290742-0ce4eb743a34'), // sunny balcony garden
};

/** Partner band background. */
export const PARTNER_BAND_PHOTO = photo('1788894801744-bfea3323f3e9', 1600);

/** The three 3R cards: research, resource, resell. */
export const THREE_R_PHOTOS = {
  research: photo('1707944746508-f2dd7b88ac1b'), // lab coat and microscope
  resource: photo('1471532027614-154d124ccf57'), // golden harvested field
  resell: photo('1765480953875-a7338f896e91'), // baskets of fresh produce
};

/** Ecosystem strip: one photo per tile, in display order. Index 0 is left empty until a lab photo is chosen. */
export const ECOSYSTEM_PHOTOS = [
  photo('1748281296151-b3209b37e1cb'), // 108 Life Sciences: scientist using a pipette
  photo('1528742909443-3158b0cddca7'), // 54 Resource Categories: pine seedlings
  photo('1458917524587-d3236cc8c2c8'), // 12 Business Wings: market produce
  photo('1508928807352-24a4adbb6795'), // Arvimart Marketplace: produce stand
  photo('1694886320877-b59284ac2b79'), // Arvi Heritage Tradition: cow on a street
  photo('1749907878337-980b67fb5ce5'), // Partner Network: chairs in a garden
  photo('1760671068657-87422a9b2cc5'), // Sustainable Impact: evergreen hillside
];
