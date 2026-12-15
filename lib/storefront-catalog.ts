import { getRitualPrice } from "./pricing";
import type { RitualFormulation } from "./types";

export type StorefrontSection = "wellness" | "rx";

export type WellnessCategory = "Gummies" | "Protein" | "Recovery";
export type RxCategory = "Acidity & Gut" | "Antibiotics" | "Pain & Swelling";
export type ProductCategory = WellnessCategory | RxCategory;

export type HealthNeedKey = "kids" | "women" | "men" | "eye" | "liver" | "rx";

export interface HealthNeedFilter {
  key: HealthNeedKey;
  label: string;
  shortDescription: string;
  sectionHint: StorefrontSection;
}

export const HEALTH_NEED_FILTERS: HealthNeedFilter[] = [
  {
    key: "kids",
    label: "Kids' Growth & Immunity",
    shortDescription: "Gummies & daily protein for growing kids",
    sectionHint: "wellness",
  },
  {
    key: "women",
    label: "Women & Moms' Care",
    shortDescription: "Daily multivitamins & postnatal DHA",
    sectionHint: "wellness",
  },
  {
    key: "men",
    label: "Men's Energy & Stamina",
    shortDescription: "Vitality, focus & daily stamina",
    sectionHint: "wellness",
  },
  {
    key: "eye",
    label: "Eye & Screen Care",
    shortDescription: "Blue-light & daily vision protection",
    sectionHint: "wellness",
  },
  {
    key: "liver",
    label: "Liver & Hangover Recovery",
    shortDescription: "Daily liver cleanse & morning recovery",
    sectionHint: "wellness",
  },
  {
    key: "rx",
    label: "Prescription Medicines",
    shortDescription: "Pharmacist-verified Rx pharmacy care",
    sectionHint: "rx",
  },
];

export interface StorefrontProduct {
  id: string;
  slug: string;
  title: string;
  section: StorefrontSection;
  category: ProductCategory;
  /** Flavour is ONLY set for items 1-7 (Gummies & Protein Powders). Never set for tablets/medicines. */
  flavour?: string;
  /** Format is set for items 8-15 (Unflavored Tablets, SR Capsules, Tablets). */
  format?: string;
  /** 1-line plain-English benefit shown directly under the title */
  benefit: string;
  healthNeeds: HealthNeedKey[];
  price: number;
  mrpPrice?: number;
  isBestseller?: boolean;
  packSize: string;
  imageUrl?: string;
  galleryImages?: string[];
  activeIngredients: string;
  fullBenefitBreakdown: string[];
  dosageGuide: string;
  storageInstructions: string;
  precautions: string;
  rxRequired: boolean;
}

export const STOREFRONT_PRODUCTS: StorefrontProduct[] = [
  // ═══════════════════════════════════════════════════════════
  // SECTION A: DAILY WELLNESS & NUTRITION (Items 1-9)
  // ═══════════════════════════════════════════════════════════
  {
    id: "prod-01",
    slug: "kids-multivitamin-gummies",
    title: "Kids Multivitamin Gummies",
    section: "wellness",
    category: "Gummies",
    flavour: "Strawberry Flavour",
    benefit: "Daily immunity and healthy growth support for kids.",
    healthNeeds: ["kids"],
    price: getRitualPrice("kids-multivitamin-gummies"),
    mrpPrice: 899,
    isBestseller: true,
    packSize: "30 Pectin Gummies",
    imageUrl: "/images/products/kids-multivitamin-gummies/front.webp",
    galleryImages: [
      "/images/products/kids-multivitamin-gummies/front.webp",
      "/images/products/kids-multivitamin-gummies/jars.webp",
    ],
    activeIngredients: "Vitamins A, C, D3 (400 IU), E, B-Complex & Zinc",
    fullBenefitBreakdown: [
      "Supports everyday immune defense during school and seasonal changes.",
      "Promotes healthy bone mineralization and calcium absorption with Vitamin D3.",
      "Bridges common micronutrient gaps in picky eaters with a plant-pectin chew.",
    ],
    dosageGuide:
      "Chew 1 gummy daily after breakfast. Suitable for children 4 years and above under adult supervision.",
    storageInstructions:
      "Store in a cool, dry place below 25°C away from direct sunlight. Keep the child-safe cap tightly closed.",
    precautions:
      "Do not exceed the recommended daily serving. Keep out of reach of unsupervised toddlers.",
    rxRequired: false,
  },
  {
    id: "prod-02",
    slug: "woman-multivitamin-gummies",
    title: "Women's Multivitamin Gummies",
    section: "wellness",
    category: "Gummies",
    flavour: "Orange Flavour",
    benefit: "Daily energy, skin, hair, and bone support for women.",
    healthNeeds: ["women"],
    price: getRitualPrice("woman-multivitamin-gummies"),
    mrpPrice: 949,
    packSize: "30 Pectin Gummies",
    imageUrl: "/images/products/woman-multivitamin-gummies/front.webp",
    galleryImages: [
      "/images/products/woman-multivitamin-gummies/front.webp",
      "/images/products/woman-multivitamin-gummies/jars.webp",
    ],
    activeIngredients:
      "Biotin, Folate, Vitamin D3, Iron Cofactors, Vitamin C & E",
    fullBenefitBreakdown: [
      "Supports steady cellular energy metabolism and helps reduce everyday fatigue.",
      "Nourishes hair strength, nail resilience, and skin radiance with Biotin and Vitamin C.",
      "Helps maintain bone density and hormonal micronutrient balance.",
    ],
    dosageGuide:
      "Chew 1 gummy daily after a morning meal with a glass of water.",
    storageInstructions:
      "Store in a cool, dry place below 25°C. Avoid exposure to moisture or direct heat.",
    precautions:
      "Consult your healthcare provider if pregnant, nursing, or taking prescription medication.",
    rxRequired: false,
  },
  {
    id: "prod-03",
    slug: "man-multivitamin-gummies",
    title: "Men's Multivitamin Gummies",
    section: "wellness",
    category: "Gummies",
    flavour: "Blueberry Flavour",
    benefit: "Daily stamina, focus, and immune support for men.",
    healthNeeds: ["men"],
    price: getRitualPrice("man-multivitamin-gummies"),
    mrpPrice: 949,
    packSize: "30 Pectin Gummies",
    imageUrl: "/images/products/man-multivitamin-gummies/front.webp",
    galleryImages: [
      "/images/products/man-multivitamin-gummies/front.webp",
      "/images/products/man-multivitamin-gummies/jars.webp",
    ],
    activeIngredients: "B-Complex, Zinc, Selenium, Vitamin D3 & Lycopene",
    fullBenefitBreakdown: [
      "Supports daily physical stamina, muscle recovery, and steady workday focus.",
      "Reinforces immune resilience and antioxidant defense with Zinc and Selenium.",
      "Formulated without gelatin or artificial synthetic dyes.",
    ],
    dosageGuide: "Chew 1 gummy daily after breakfast or lunch.",
    storageInstructions:
      "Keep tightly sealed in a cool, dry cabinet below 25°C.",
    precautions: "For adult use. Do not exceed recommended daily intake.",
    rxRequired: false,
  },
  {
    id: "prod-04",
    slug: "shilajit-gummies",
    title: "Shilajit Gummies",
    section: "wellness",
    category: "Gummies",
    flavour: "Imli (Tamarind) Flavour",
    benefit: "Natural strength, vitality, and everyday stamina.",
    healthNeeds: ["men"],
    price: getRitualPrice("shilajit-gummies"),
    mrpPrice: 1099,
    isBestseller: true,
    packSize: "30 Pectin Gummies",
    imageUrl: "/images/products/shilajit-gummies/front.webp",
    galleryImages: [
      "/images/products/shilajit-gummies/front.webp",
      "/images/products/shilajit-gummies/jars.webp",
    ],
    activeIngredients:
      "Purified Himalayan Shilajit (Fulvic Acid > 50%), Ashwagandha & Gokshura",
    fullBenefitBreakdown: [
      "Enhances natural mitochondrial energy production and physical endurance.",
      "Supports stress resilience and post-workout recovery with adaptogenic botanicals.",
      "Convenient tangy Imli (Tamarind) gummy format with zero bitter resin aftertaste.",
    ],
    dosageGuide:
      "Chew 1 gummy daily after breakfast or 30 minutes before exercise.",
    storageInstructions:
      "Store in a cool, dry place below 25°C away from direct sunlight.",
    precautions:
      "Not recommended for children or pregnant/nursing women. Consult a doctor if you have elevated uric acid or gout.",
    rxRequired: false,
  },
  {
    id: "prod-05",
    slug: "eye-care-gummies",
    title: "Eye Care Gummies",
    section: "wellness",
    category: "Gummies",
    flavour: "Orange Flavour",
    benefit: "Digital screen strain and daily vision protection.",
    healthNeeds: ["eye", "kids", "women", "men"],
    price: getRitualPrice("eye-care-gummies"),
    mrpPrice: 899,
    packSize: "30 Pectin Gummies",
    imageUrl: "/images/products/eye-care-gummies/front.webp",
    galleryImages: [
      "/images/products/eye-care-gummies/front.webp",
      "/images/products/eye-care-gummies/jars.webp",
    ],
    activeIngredients:
      "Lutein (10mg), Zeaxanthin (2mg), Bilberry Extract & Vitamin A",
    fullBenefitBreakdown: [
      "Filters high-energy blue light from laptops, phones, and tablets.",
      "Helps ease digital eye fatigue, dryness, and late-evening screen glare.",
      "Supports long-term macular pigment density and crisp visual clarity.",
    ],
    dosageGuide:
      "Chew 1 gummy daily after a meal containing healthy fats for optimal carotenoid absorption.",
    storageInstructions:
      "Store in a cool, dry place away from direct light to preserve carotenoid potency.",
    precautions:
      "Do not exceed 1 gummy per day unless advised by an optometrist or physician.",
    rxRequired: false,
  },
  {
    id: "prod-06",
    slug: "kids-protein-powder",
    title: "Kids Protein Powder",
    section: "wellness",
    category: "Protein",
    flavour: "Chocolate Flavour",
    benefit: "Balanced protein and essential nutrients for growing kids.",
    healthNeeds: ["kids"],
    price: getRitualPrice("kids-protein-powder"),
    mrpPrice: 1499,
    packSize: "400g Canister",
    imageUrl: "/7.3.jpeg",
    galleryImages: ["/7.3.jpeg", "/7.1.jpeg", "/7.2.jpeg"],
    activeIngredients:
      "Clean Milk & Plant Protein Blend, Calcium, Iron, Vitamin D & B-Vitamins",
    fullBenefitBreakdown: [
      "Delivers clean, easy-to-digest protein to support healthy muscle and height growth.",
      "Enriched with bone-building Calcium, Vitamin D, and cognitive-supporting Iron.",
      "Rich natural chocolate taste with zero refined white sugar or artificial thickeners.",
    ],
    dosageGuide:
      "Mix 1 level scoop (20g) in 200ml warm or cold milk once daily, morning or after-school.",
    storageInstructions:
      "Keep the canister lid tightly sealed in a cool, dry pantry. Consume within 45 days of opening.",
    precautions:
      "Contains dairy protein. Check allergen label if your child has lactose or dairy sensitivity.",
    rxRequired: false,
  },
  {
    id: "prod-07",
    slug: "moms-dha-protein-powder",
    title: "Mom's DHA Protein Powder",
    section: "wellness",
    category: "Protein",
    flavour: "Vanilla Flavour",
    benefit: "Pregnancy and postnatal nutritional support enriched with DHA.",
    healthNeeds: ["women"],
    price: getRitualPrice("moms-dha-protein-powder"),
    mrpPrice: 1599,
    packSize: "400g Canister",
    imageUrl: "/8.3.jpeg",
    galleryImages: ["/8.3.jpeg", "/8.1.jpeg", "/8.2.jpeg"],
    activeIngredients:
      "Whey & Soy Isolate Protein, Algal DHA, Folic Acid, Iron & Calcium",
    fullBenefitBreakdown: [
      "Provides maternal protein and algal DHA to support fetal brain and eye development.",
      "Replenishes iron, folate, and calcium reserves during pregnancy and lactation.",
      "Gentle vanilla flavour formulated for easy digestion without heaviness.",
    ],
    dosageGuide:
      "Stir 2 level scoops (30g) into 200ml warm milk or water once daily, or as advised by your OB-GYN.",
    storageInstructions:
      "Store tightly closed in a cool, dry place away from moisture. Use within 4 weeks of opening.",
    precautions:
      "Formulated for expecting and nursing mothers. Share the nutrition panel with your obstetrician during routine visits.",
    rxRequired: false,
  },
  {
    id: "prod-08",
    slug: "liver-detox-tablet",
    title: "Liver Detox Tablets",
    section: "wellness",
    category: "Recovery",
    format: "Unflavored Tablets",
    benefit: "Daily liver cleanse and healthy digestion support.",
    healthNeeds: ["liver"],
    price: getRitualPrice("liver-detox-tablet"),
    mrpPrice: 799,
    packSize: "30 Tablets",
    imageUrl: "/images/products/liver-detox-tablet.jpg",
    galleryImages: ["/images/products/liver-detox-tablet.jpg"],
    activeIngredients:
      "Milk Thistle (80% Silymarin), Kutki, Bhumi Amla & Dandelion Root",
    fullBenefitBreakdown: [
      "Supports healthy liver enzyme levels and natural Phase I & II detoxification.",
      "Promotes smooth bile flow and comfortable post-meal fat digestion.",
      "Neutral, film-coated unflavored tablets—easy to swallow with water.",
    ],
    dosageGuide:
      "Take 1 tablet twice daily with lukewarm water, 15 minutes after lunch and dinner.",
    storageInstructions:
      "Store in a cool, dry place below 25°C. Keep bottle tightly capped.",
    precautions:
      "Consult a physician if you have chronic liver conditions, gallstones, or take regular prescription medications.",
    rxRequired: false,
  },
  {
    id: "prod-09",
    slug: "after-alcohol-tablet",
    title: "After-Alcohol Recovery Tablets",
    section: "wellness",
    category: "Recovery",
    format: "Unflavored Tablets",
    benefit: "Next-morning hydration, liver support, and recovery.",
    healthNeeds: ["liver"],
    price: getRitualPrice("after-alcohol-tablet"),
    mrpPrice: 749,
    packSize: "30 Tablets",
    imageUrl: "/images/products/after-alcohol-tablet.jpg",
    galleryImages: ["/images/products/after-alcohol-tablet.jpg"],
    activeIngredients:
      "Dihydromyricetin (DHM), N-Acetyl Cysteine (NAC), Milk Thistle & B-Vitamins",
    fullBenefitBreakdown: [
      "Supports rapid enzymatic breakdown of acetaldehyde to reduce next-morning sluggishness.",
      "Replenishes hepatic glutathione and essential B-vitamins depleted during social evenings.",
      "Compact, unflavored tablets designed for convenient travel and evening use.",
    ],
    dosageGuide:
      "Take 1–2 tablets with a full 300ml glass of water after social drinks or before sleep.",
    storageInstructions: "Store in a cool, dry place below 25°C.",
    precautions:
      "Does not prevent intoxication or make driving safe after alcohol. Always drink responsibly.",
    rxRequired: false,
  },

  // ═══════════════════════════════════════════════════════════
  // SECTION B: PRESCRIPTION MEDICINES (PHARMACY) (Items 10-15)
  // ═══════════════════════════════════════════════════════════
  {
    id: "prod-10",
    slug: "pantonex-dsr",
    title: "Pantonex DSR",
    section: "rx",
    category: "Acidity & Gut",
    format: "SR Capsules",
    benefit: "Acidity, heartburn & acid reflux relief",
    healthNeeds: ["rx"],
    price: getRitualPrice("pantonex-dsr"),
    packSize: "Strip of 10 SR Capsules",
    imageUrl: "/2.2.jpeg",
    galleryImages: ["/2.2.jpeg", "/2.1.jpeg", "/2.3.jpeg"],
    activeIngredients: "Pantoprazole Sodium 40mg (EC) + Domperidone 30mg (SR)",
    fullBenefitBreakdown: [
      "Reduces excess stomach acid production at the proton-pump level for lasting heartburn relief.",
      "Sustained-release Domperidone improves upper-GI motility to prevent acid regurgitation and bloating.",
    ],
    dosageGuide:
      "Swallow 1 capsule whole with water 30–45 minutes before breakfast, or exactly as prescribed by your physician.",
    storageInstructions:
      "Store below 25°C in a dry place, protected from light and moisture.",
    precautions:
      "Rx Only. Do not crush or chew the sustained-release capsule. Inform your doctor of any cardiac or renal history.",
    rxRequired: true,
  },
  {
    id: "prod-11",
    slug: "rabnex-dsr",
    title: "Rabnex DSR",
    section: "rx",
    category: "Acidity & Gut",
    format: "SR Capsules",
    benefit: "Acid reflux, gas & indigestion relief",
    healthNeeds: ["rx"],
    price: getRitualPrice("rabnex-dsr"),
    packSize: "Strip of 10 SR Capsules",
    imageUrl: "/3.1.jpeg",
    galleryImages: ["/3.1.jpeg", "/3.2.jpeg", "/3.3.jpeg"],
    activeIngredients: "Rabeprazole Sodium 20mg (EC) + Domperidone 30mg (SR)",
    fullBenefitBreakdown: [
      "Fast-acting acid suppression for GERD, sour eructation, and epigastric discomfort.",
      "Helps relieve trapped gas, nausea, and post-meal heaviness.",
      "Verified by our licensed pharmacy team before dispatch.",
    ],
    dosageGuide:
      "Take 1 capsule once daily on an empty stomach before breakfast, or as directed by your doctor.",
    storageInstructions:
      "Keep in the original blister strip below 25°C away from humidity.",
    precautions:
      "Rx Only. Not recommended during pregnancy or breastfeeding unless specifically prescribed.",
    rxRequired: true,
  },
  {
    id: "prod-12",
    slug: "cifnex-200mg",
    title: "Cifnex 200mg",
    section: "rx",
    category: "Antibiotics",
    format: "Tablets",
    benefit: "Prescription antibiotic for bacterial infections.",
    healthNeeds: ["rx"],
    price: getRitualPrice("cifnex-200mg"),
    packSize: "Strip of 10 Tablets",
    imageUrl: "/4.1.jpeg",
    galleryImages: ["/4.1.jpeg", "/4.2.jpeg"],
    activeIngredients: "Cefixime 200mg IP",
    fullBenefitBreakdown: [
      "Third-generation cephalosporin antibiotic prescribed for urinary, respiratory, and ENT bacterial infections.",
      "Effective only against bacterial infections—not for viral colds or flu.",
      "Requires a valid, dated prescription from a registered medical practitioner.",
    ],
    dosageGuide:
      "Take strictly as prescribed by your doctor (typically every 12 or 24 hours). Complete the full prescribed course.",
    storageInstructions:
      "Store below 25°C in a cool, dry place out of reach of children.",
    precautions:
      "Rx Only. Inform your pharmacist of any penicillin or cephalosporin allergy before ordering.",
    rxRequired: true,
  },
  {
    id: "prod-13",
    slug: "nexclav-cv-625mg",
    title: "Nexclav CV 625mg",
    section: "rx",
    category: "Antibiotics",
    format: "Tablets",
    benefit: "Broad-spectrum antibiotic for infections",
    healthNeeds: ["rx"],
    price: getRitualPrice("nexclav-cv-625mg"),
    packSize: "Strip of 10 Tablets",
    imageUrl: "/5.1.jpeg",
    galleryImages: ["/5.1.jpeg", "/5.2.jpeg", "/5.3.jpeg"],
    activeIngredients: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    fullBenefitBreakdown: [
      "Broad-spectrum penicillin-class antibiotic paired with Clavulanic Acid to overcome bacterial resistance.",
      "Commonly prescribed for sinus, dental, skin, and lower respiratory bacterial infections.",
      "Pharmacist-verified against your uploaded prescription prior to dispatch.",
    ],
    dosageGuide:
      "Take at the start of a meal to minimize stomach upset, strictly following the dosage schedule on your prescription.",
    storageInstructions:
      "Store in a dry place below 25°C. Keep blister pack sealed until use.",
    precautions:
      "Rx Only. Do not take if you have a known allergy to penicillins or amoxicillin.",
    rxRequired: true,
  },
  {
    id: "prod-14",
    slug: "zithnex-500mg",
    title: "Zithnex 500mg",
    section: "rx",
    category: "Antibiotics",
    format: "Tablets",
    benefit: "Throat & respiratory infection antibiotic",
    healthNeeds: ["rx"],
    price: getRitualPrice("zithnex-500mg"),
    packSize: "Strip of 5 Tablets",
    imageUrl: "/6.1.jpeg",
    galleryImages: ["/6.1.jpeg", "/6.2.jpeg", "/6.3.jpeg"],
    activeIngredients: "Azithromycin 500mg IP",
    fullBenefitBreakdown: [
      "Macrolide antibiotic commonly prescribed for tonsillitis, pharyngitis, and bacterial chest infections.",
      "Convenient once-daily dosing as directed by your physician.",
      "Dispensed only after licensed pharmacist verification of your Rx.",
    ],
    dosageGuide:
      "Take 1 tablet once daily at the same time each day, with or without food, for the exact duration prescribed.",
    storageInstructions:
      "Store at room temperature below 30°C away from moisture.",
    precautions:
      "Rx Only. Complete the full course even if symptoms improve early. Consult your doctor if you take antacids or blood thinners.",
    rxRequired: true,
  },
  {
    id: "prod-15",
    slug: "acenex-sp",
    title: "Acenex SP",
    section: "rx",
    category: "Pain & Swelling",
    format: "Tablets",
    benefit: "Joint pain, body ache & swelling relief",
    healthNeeds: ["rx"],
    price: getRitualPrice("acenex-sp"),
    packSize: "Strip of 10 Tablets",
    imageUrl: "/1.jpeg",
    galleryImages: ["/1.jpeg", "/1.1.jpeg", "/1.2.jpeg"],
    activeIngredients:
      "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    fullBenefitBreakdown: [
      "Triple-action analgesic and anti-inflammatory formulation for musculoskeletal pain and post-injury swelling.",
      "Serratiopeptidase helps break down inflammatory proteins to speed tissue comfort.",
      "Requires a valid doctor's prescription for dispensing.",
    ],
    dosageGuide:
      "Take after food with a full glass of water, strictly at the frequency prescribed by your doctor.",
    storageInstructions:
      "Store in a cool, dry place below 25°C protected from light.",
    precautions:
      "Rx Only. Avoid taking with other paracetamol-containing medicines or alcohol. Use with caution if you have gastric ulcers or kidney conditions.",
    rxRequired: true,
  },
];

/**
 * Converts a StorefrontProduct into a RitualFormulation-compatible object
 * so existing StoreProvider / CartDrawer / Checkout flows work seamlessly.
 */
export function toRitualFormulation(p: StorefrontProduct): RitualFormulation {
  return {
    id: p.id,
    slug: p.slug,
    title: p.title,
    subtitle: p.benefit,
    category: p.section === "rx" ? "metabolic-balance" : "evening-restoration",
    categoryLabel: p.category,
    circadianTime: p.section === "rx" ? "As Prescribed" : "Daily Routine",

    imageUrl: p.imageUrl,
    sensoryProfile: {
      aroma: p.flavour || "Neutral",
      texture: p.format || "Chewable / Powder",
      finish: p.packSize,
    },
    duration: p.packSize,
    overview: p.benefit,
    theScience: p.activeIngredients,
    keyPillars: p.fullBenefitBreakdown,
    components: [
      {
        title: p.title,
        format: p.packSize,
        dailyTiming: p.dosageGuide,
        purpose: p.benefit,
      },
    ],
    botanicalActives: [
      {
        name: p.activeIngredients,
        scientificName: p.category,
        sourceRegion: "GMP-Certified Facility",
        activeCompound: p.format || p.flavour || p.packSize,
        therapeuticFunction: p.benefit,
      },
    ],
    stepByStepProtocol: [
      {
        step: 1,
        title: "Dosage & Usage",
        timing: p.packSize,
        instruction: p.dosageGuide,
      },
      {
        step: 2,
        title: "Storage",
        timing: "After Opening",
        instruction: p.storageInstructions,
      },
    ],
    lifestyleSynergies: [p.storageInstructions],
    precautions: [p.precautions],
    artVariant: p.category === "Gummies" ? "gummies" : "daily_supplement",
  };
}

export function getStorefrontProductBySlug(
  slug: string,
): StorefrontProduct | undefined {
  return STOREFRONT_PRODUCTS.find((p) => p.slug === slug);
}
