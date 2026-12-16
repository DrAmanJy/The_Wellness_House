import type { CollectionSlug, DepartmentSlug } from "./products";

export interface CollectionMeta {
  slug: CollectionSlug;
  department: DepartmentSlug;
  title: string;
  serifItalicHighlight: string;
  leadDescription: string;
  keyHighlights: [string, string, string];
  usageNote: string;
}

export const COLLECTIONS_DATA: CollectionMeta[] = [
  {
    slug: "gummies",
    department: "daily-wellness",
    title: "Daily Vitamin & Vitality",
    serifItalicHighlight: "Gummies",
    leadDescription:
      "Plant-based fruit pectin gummies crafted without animal gelatin or synthetic dyes—delivering targeted vitamins, carotenoids, and Himalayan adaptogens in flavours families enjoy taking every day.",
    keyHighlights: [
      "100% vegetarian citrus fruit pectin base—no gelatin",
      "Real fruit and botanical extracts with sensible daily dosages",
      "Batch lab-tested for potency, purity, and clean labeling",
    ],
    usageNote:
      "Chew thoroughly after breakfast or lunch for optimal absorption of fat-soluble vitamins.",
  },
  {
    slug: "protein-powders",
    department: "daily-wellness",
    title: "Family & Maternal",
    serifItalicHighlight: "Protein Powders",
    leadDescription:
      "Clean, easy-to-digest protein blends fortified with bioavailable calcium, iron, and algal DHA—thoughtfully balanced for growing children as well as expecting and nursing mothers.",
    keyHighlights: [
      "Zero refined white sugar or artificial thickeners",
      "Fortified with bone, cognitive, and maternal micronutrients",
      "Mixes smoothly into warm or cold milk in seconds",
    ],
    usageNote:
      "Stir into 200ml warm or cold milk once daily; keep the canister tightly sealed in a cool, dry pantry.",
  },
  {
    slug: "liver-recovery",
    department: "daily-wellness",
    title: "Liver & Targeted",
    serifItalicHighlight: "Recovery Tablets",
    leadDescription:
      "Unflavored, film-coated botanical and amino-acid tablets formulated with standardized milk thistle, kutki, DHM, and NAC to support hepatic enzyme balance and clear mornings.",
    keyHighlights: [
      "Unflavored, easy-to-swallow film-coated tablets",
      "Standardized 80% silymarin extract, DHM, and NAC",
      "Supports natural Phase I & II liver detoxification pathways",
    ],
    usageNote:
      "Take with a full glass of lukewarm water after meals or before sleep as indicated on each pack.",
  },
  {
    slug: "acidity-gut",
    department: "medicines",
    title: "Acidity, Reflux &",
    serifItalicHighlight: "Gut Relief",
    leadDescription:
      "Sustained-release proton-pump inhibitor and prokinetic formulations dispensed strictly against a valid doctor's prescription for hyperacidity, GERD, bloating, and upper-GI motility.",
    keyHighlights: [
      "Dual-action enteric-coated & sustained-release capsules",
      "Verified by a licensed pharmacist prior to dispatch",
      "Moisture-protected sealed pharmacy blister strips",
    ],
    usageNote:
      "Swallow capsules whole 30–45 minutes before breakfast, or strictly as prescribed by your physician.",
  },
  {
    slug: "antibiotics",
    department: "medicines",
    title: "Prescription",
    serifItalicHighlight: "Antibiotics",
    leadDescription:
      "Targeted cephalosporin, penicillin-clavulanate, and macrolide antibiotic therapies dispensed solely against a registered medical practitioner's prescription for bacterial infections.",
    keyHighlights: [
      "Dispensed strictly after valid Rx pharmacist verification",
      "WHO-GMP manufactured with full batch & expiry traceability",
      "Sealed tamper-evident blister packs for safe home delivery",
    ],
    usageNote:
      "Always complete the full prescribed course even if symptoms improve early. Inform your pharmacist of any drug allergies.",
  },
  {
    slug: "pain-swelling",
    department: "medicines",
    title: "Pain, Joint &",
    serifItalicHighlight: "Swelling Care",
    leadDescription:
      "Clinical analgesic and anti-inflammatory formulations prescribed to manage musculoskeletal pain, joint stiffness, and post-injury tissue swelling under medical supervision.",
    keyHighlights: [
      "Combined analgesic and enzymatic anti-inflammatory action",
      "Pharmacist-reviewed against your doctor's prescription",
      "Shipped in sealed, moisture-resistant blister strips",
    ],
    usageNote:
      "Take after food with a full glass of water, strictly following the frequency directed by your physician.",
  },
];

export function getCollectionBySlug(
  slug: string,
): CollectionMeta | undefined {
  return COLLECTIONS_DATA.find((c) => c.slug === slug);
}
