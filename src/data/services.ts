import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "svc-wood",
    name: "Wood Cutting & Engraving",
    description:
      "Precision cutting and detailed engraving on Baltic birch, MDF, hardwoods, and veneers. From intricate filigree to clean architectural cuts.",
    materialType: "wood",
    priceUnit: "per square inch",
    basePrice: 15,
    turnaroundDays: "3-5 business days",
    features: [
      "Baltic birch, MDF, cherry, walnut, maple",
      "Up to 1/4\" thickness cutting",
      "Photo-quality raster engraving",
      "Vector cutting with 0.1mm precision",
    ],
    placeholderGradient: "linear-gradient(135deg, #6B4226, #D4A574)",
  },
  {
    id: "svc-acrylic",
    name: "Acrylic Cutting",
    description:
      "Clean, flame-polished edges on clear, colored, frosted, and mirrored acrylic. Ideal for signage, displays, and decorative pieces.",
    materialType: "acrylic",
    priceUnit: "per square inch",
    basePrice: 20,
    turnaroundDays: "3-5 business days",
    features: [
      "Clear, colored, frosted, and mirrored options",
      "Up to 3/8\" thickness",
      "Flame-polished cut edges",
      "LED-compatible light guide cuts",
    ],
    placeholderGradient: "linear-gradient(135deg, #3D3D3D, #8A8A8A)",
  },
  {
    id: "svc-leather",
    name: "Leather Engraving",
    description:
      "Detailed engraving on vegetable-tanned and chrome-tanned leather. Perfect for patches, wallets, belts, and journal covers.",
    materialType: "leather",
    priceUnit: "per piece",
    basePrice: 800,
    turnaroundDays: "5-7 business days",
    features: [
      "Vegetable-tanned and chrome-tanned",
      "Custom logos, text, and artwork",
      "Batch orders for branded merchandise",
      "Cutting and engraving combined",
    ],
    placeholderGradient: "linear-gradient(135deg, #5C3D2E, #B87333)",
  },
  {
    id: "svc-paper",
    name: "Paper & Cardstock",
    description:
      "Delicate, intricate cuts on paper, cardstock, and chipboard. Ideal for wedding invitations, stencils, and architectural models.",
    materialType: "paper",
    priceUnit: "per sheet",
    basePrice: 500,
    turnaroundDays: "2-4 business days",
    features: [
      "Paper, cardstock, chipboard, corrugated",
      "Wedding invitation and stationery cutting",
      "Architectural model components",
      "Ultra-fine detail capability",
    ],
    placeholderGradient: "linear-gradient(135deg, #E8D5B7, #FAF3EB)",
  },
  {
    id: "svc-fabric",
    name: "Fabric Marking & Cutting",
    description:
      "Precision marking and cutting on natural and synthetic fabrics. Sealed edges on synthetics prevent fraying.",
    materialType: "fabric",
    priceUnit: "per piece",
    basePrice: null,
    turnaroundDays: "5-7 business days",
    features: [
      "Cotton, felt, polyester, nylon",
      "Sealed edges on synthetics",
      "Custom patches and appliques",
      "Batch production capability",
    ],
    placeholderGradient: "linear-gradient(135deg, #A0845C, #E8D5B7)",
  },
  {
    id: "svc-metal",
    name: "Metal Marking",
    description:
      "Permanent marking on anodized aluminum, coated metals, and stainless steel. For serial numbers, logos, and decorative etching.",
    materialType: "metal",
    priceUnit: "per piece",
    basePrice: null,
    turnaroundDays: "5-10 business days",
    features: [
      "Anodized aluminum and coated metals",
      "Stainless steel marking",
      "Serial numbers and barcodes",
      "Decorative etching and logos",
    ],
    placeholderGradient: "linear-gradient(135deg, #555555, #C4A265)",
  },
];
