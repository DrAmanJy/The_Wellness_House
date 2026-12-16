export type DepartmentSlug = "daily-wellness" | "medicines";

export type CollectionSlug =
  | "gummies"
  | "protein-powders"
  | "liver-recovery"
  | "acidity-gut"
  | "antibiotics"
  | "pain-swelling";

export type SpotlightTheme = "forest" | "terracotta" | "stone";

export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  department: DepartmentSlug;
  collectionSlug: CollectionSlug;
  subtitle: string;
  benefit: string;
  flavourOrFormat: string;
  packSize: string;
  saltComposition?: string;
  price: number;
  mrp?: number;
  rxRequired: boolean;
  image: string;
  hoverImage?: string;
  bannerImage?: string;
  spotlightTitle?: string;
  spotlightSubtitle?: string;
  spotlightTheme?: SpotlightTheme;
}

export type Product = CatalogProduct;

export const PRODUCTS_DATA: CatalogProduct[] = [
  // ── DAILY WELLNESS & NUTRITION ──────────────────────────────
  {
    id: "prod-01",
    slug: "kids-multivitamin-gummies",
    name: "Kids Multivitamin Gummies",
    department: "daily-wellness",
    collectionSlug: "gummies",
    subtitle: "Ages 4+ plant-pectin daily vitamin chew",
    benefit: "Daily immunity, bone strength, and active focus.",
    flavourOrFormat: "Strawberry Flavour",
    packSize: "30 Gummies",
    price: 699,
    mrp: 899,
    rxRequired: false,
    image: "/images/products/kids-multivitamin-gummies/front.webp",
    hoverImage: "/images/products/kids-multivitamin-gummies/jars.webp",
    bannerImage: "/images/banners/kids-gummies-spotlight.jpg",
    spotlightTitle: "Everyday Health Made Simple.",
    spotlightSubtitle:
      "Ten essential vitamins and minerals in a plant-based strawberry pectin chew.",
    spotlightTheme: "forest",
  },
  {
    id: "prod-02",
    slug: "woman-multivitamin-gummies",
    name: "Women's Multivitamin Gummies",
    department: "daily-wellness",
    collectionSlug: "gummies",
    subtitle: "Biotin, folate & daily micronutrient support",
    benefit: "Daily energy, skin, hair, and bone support.",
    flavourOrFormat: "Orange Flavour",
    packSize: "30 Gummies",
    price: 799,
    mrp: 949,
    rxRequired: false,
    image: "/images/products/woman-multivitamin-gummies/front.webp",
    hoverImage: "/images/products/woman-multivitamin-gummies/jars.webp",
  },
  {
    id: "prod-03",
    slug: "man-multivitamin-gummies",
    name: "Men's Multivitamin Gummies",
    department: "daily-wellness",
    collectionSlug: "gummies",
    subtitle: "Zinc, B-complex & lycopene daily support",
    benefit: "Everyday stamina, focus, and immune defense.",
    flavourOrFormat: "Blueberry Flavour",
    packSize: "30 Gummies",
    price: 799,
    mrp: 949,
    rxRequired: false,
    image: "/images/products/man-multivitamin-gummies/front.webp",
    hoverImage: "/images/products/man-multivitamin-gummies/jars.webp",
  },
  {
    id: "prod-04",
    slug: "shilajit-gummies",
    name: "Shilajit Gummies",
    department: "daily-wellness",
    collectionSlug: "gummies",
    subtitle: "Purified Himalayan shilajit & ashwagandha",
    benefit: "Pure Himalayan shilajit for natural strength and vitality.",
    flavourOrFormat: "Imli (Tamarind) Flavour",
    packSize: "30 Gummies",
    price: 899,
    mrp: 1099,
    rxRequired: false,
    image: "/images/products/shilajit-gummies/front.webp",
    hoverImage: "/images/products/shilajit-gummies/jars.webp",
    bannerImage: "/images/banners/shilajit-vitality-spotlight.jpg",
    spotlightTitle: "Pure Strength. Daily Stamina.",
    spotlightSubtitle:
      "Himalayan shilajit in an easy imli chew—zero bitter resin.",
    spotlightTheme: "terracotta",
  },
  {
    id: "prod-05",
    slug: "eye-care-gummies",
    name: "Eye Care Gummies",
    department: "daily-wellness",
    collectionSlug: "gummies",
    subtitle: "Lutein, zeaxanthin & bilberry blue-light shield",
    benefit: "Digital screen strain and daily vision protection.",
    flavourOrFormat: "Orange Flavour",
    packSize: "30 Gummies",
    price: 749,
    mrp: 899,
    rxRequired: false,
    image: "/images/products/eye-care-gummies/front.webp",
    hoverImage: "/images/products/eye-care-gummies/jars.webp",
  },
  {
    id: "prod-06",
    slug: "kids-protein-powder",
    name: "Kids Protein Powder",
    department: "daily-wellness",
    collectionSlug: "protein-powders",
    subtitle: "Balanced milk & plant protein with calcium",
    benefit: "Balanced protein and micronutrients for growing kids.",
    flavourOrFormat: "Chocolate Flavour",
    packSize: "400g Canister",
    price: 1199,
    mrp: 1499,
    rxRequired: false,
    image: "/7.3.jpeg",
    hoverImage: "/7.1.jpeg",
  },
  {
    id: "prod-07",
    slug: "moms-dha-protein-powder",
    name: "Mom's DHA Protein Powder",
    department: "daily-wellness",
    collectionSlug: "protein-powders",
    subtitle: "Maternal protein enriched with algal DHA & folate",
    benefit: "Prenatal and postnatal nutrition enriched with DHA.",
    flavourOrFormat: "Vanilla Flavour",
    packSize: "400g Canister",
    price: 1299,
    mrp: 1599,
    rxRequired: false,
    image: "/8.3.jpeg",
    hoverImage: "/8.1.jpeg",
    bannerImage: "/8.1.jpeg",
    spotlightTitle: "Maternal Nutrition, Enriched with DHA.",
    spotlightSubtitle:
      "Clean vanilla protein crafted for prenatal and postnatal strength.",
    spotlightTheme: "forest",
  },
  {
    id: "prod-08",
    slug: "liver-detox-tablet",
    name: "Liver Detox Tablets",
    department: "daily-wellness",
    collectionSlug: "liver-recovery",
    subtitle: "Standardized milk thistle (80% silymarin) & kutki",
    benefit: "Daily liver cleanse and digestive support.",
    flavourOrFormat: "Unflavored Tablets",
    packSize: "30 Tablets",
    price: 649,
    mrp: 799,
    rxRequired: false,
    image: "/images/products/liver-detox-tablet.jpg",
    bannerImage: "/images/products/liver-detox-tablet.jpg",
    spotlightTitle: "Daily Liver Cleanse & Digestion.",
    spotlightSubtitle:
      "Targeted herbal and antioxidant support for everyday metabolic balance.",
    spotlightTheme: "stone",
  },
  {
    id: "prod-09",
    slug: "after-alcohol-tablet",
    name: "After-Alcohol Recovery Tablets",
    department: "daily-wellness",
    collectionSlug: "liver-recovery",
    subtitle: "DHM, NAC & B-vitamins for next-day clarity",
    benefit: "Next-morning hydration and liver recovery support.",
    flavourOrFormat: "Unflavored Tablets",
    packSize: "30 Tablets",
    price: 599,
    mrp: 749,
    rxRequired: false,
    image: "/images/products/after-alcohol-tablet.jpg",
  },

  // ── PRESCRIPTION MEDICINES / PHARMACY ──────────────────────
  {
    id: "prod-10",
    slug: "pantonex-dsr",
    name: "Pantonex DSR",
    department: "medicines",
    collectionSlug: "acidity-gut",
    subtitle: "Dual-action acid suppression & motility capsule",
    benefit: "Effective relief from acidity, heartburn, and acid reflux.",
    flavourOrFormat: "SR Capsules",
    packSize: "Strip of 10",
    saltComposition: "Pantoprazole Sodium 40mg + Domperidone 30mg SR",
    price: 140,
    rxRequired: true,
    image: "/2.2.jpeg",
    hoverImage: "/2.1.jpeg",
  },
  {
    id: "prod-11",
    slug: "rabnex-dsr",
    name: "Rabnex DSR",
    department: "medicines",
    collectionSlug: "acidity-gut",
    subtitle: "Sustained-release gastro-protective capsule",
    benefit: "Relief from severe acid reflux, bloating, gas, and indigestion.",
    flavourOrFormat: "SR Capsules",
    packSize: "Strip of 10",
    saltComposition: "Rabeprazole Sodium 20mg + Domperidone 30mg SR",
    price: 150,
    rxRequired: true,
    image: "/3.1.jpeg",
    hoverImage: "/3.2.jpeg",
  },
  {
    id: "prod-12",
    slug: "cifnex-200mg",
    name: "Cifnex 200mg",
    department: "medicines",
    collectionSlug: "antibiotics",
    subtitle: "Third-generation cephalosporin antibiotic",
    benefit: "Prescription antibiotic for treating bacterial infections.",
    flavourOrFormat: "Tablets",
    packSize: "Strip of 10",
    saltComposition: "Cefixime 200mg IP",
    price: 180,
    rxRequired: true,
    image: "/4.1.jpeg",
    hoverImage: "/4.2.jpeg",
  },
  {
    id: "prod-13",
    slug: "nexclav-cv-625mg",
    name: "Nexclav CV 625mg",
    department: "medicines",
    collectionSlug: "antibiotics",
    subtitle: "Beta-lactamase-resistant broad-spectrum antibiotic",
    benefit: "Broad-spectrum prescription antibiotic for bacterial infections.",
    flavourOrFormat: "Tablets",
    packSize: "Strip of 10",
    saltComposition: "Amoxycillin 500mg + Clavulanic Acid 125mg",
    price: 220,
    rxRequired: true,
    image: "/5.1.jpeg",
    hoverImage: "/5.2.jpeg",
  },
  {
    id: "prod-14",
    slug: "zithnex-500mg",
    name: "Zithnex 500mg",
    department: "medicines",
    collectionSlug: "antibiotics",
    subtitle: "Once-daily macrolide respiratory antibiotic",
    benefit: "Targeted antibiotic for throat and respiratory infections.",
    flavourOrFormat: "Tablets",
    packSize: "Strip of 5",
    saltComposition: "Azithromycin 500mg IP",
    price: 190,
    rxRequired: true,
    image: "/6.1.jpeg",
    hoverImage: "/6.2.jpeg",
  },
  {
    id: "prod-15",
    slug: "acenex-sp",
    name: "Acenex SP",
    department: "medicines",
    collectionSlug: "pain-swelling",
    subtitle: "Triple-action analgesic & anti-inflammatory tablet",
    benefit: "Relief from joint pain, swelling, muscle ache, and inflammation.",
    flavourOrFormat: "Tablets",
    packSize: "Strip of 10",
    saltComposition: "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    price: 160,
    rxRequired: true,
    image: "/1.jpeg",
    hoverImage: "/1.1.jpeg",
  },
];
