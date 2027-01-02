// ==========================================
// ALUMINIUM PROFILE DATA
// ==========================================

// ---- Profile images ----
import profile15x120 from "../../assets/products/aluminium-profile/profile-15x120.png";
import profile20x20TSlot from "../../assets/products/aluminium-profile/profile-20x20-t-slot.png";
import profile20x20VSlot from "../../assets/products/aluminium-profile/profile-20x20-v-slot.png";
import profile20x20VSlotBlack from "../../assets/products/aluminium-profile/profile-20x20-v-slot-black.png";
import profile20x40TSlot from "../../assets/products/aluminium-profile/profile-20x40-t-slot.png";
import profile20x40VSlot from "../../assets/products/aluminium-profile/profile-20x40-v-slot.png";
import profile20x40VSlotBlack from "../../assets/products/aluminium-profile/profile-20x40-v-slot-black.png";
import profile20x60TSlot from "../../assets/products/aluminium-profile/profile-20x60-t-slot.png";
import profile20x80TSlot from "../../assets/products/aluminium-profile/profile-20x80-t-slot.png";
import profile30x30M from "../../assets/products/aluminium-profile/profile-30x30-m.png";
import profile30x30CR from "../../assets/products/aluminium-profile/profile-30x30-cr.png";
import profile30x30R from "../../assets/products/aluminium-profile/profile-30x30-r.png";
import profile30x302C from "../../assets/products/aluminium-profile/profile-30x30-2c.png";
import profile30x30Square from "../../assets/products/aluminium-profile/profile-30x30-square.png";
import profile40x40L from "../../assets/products/aluminium-profile/profile-40x40-l.png";
import profile40x40M from "../../assets/products/aluminium-profile/profile-40x40-m.png";
import profile40x40MSquare from "../../assets/products/aluminium-profile/profile-40x40-m-square.png";
import profile40x40R from "../../assets/products/aluminium-profile/profile-40x40-r.png";
import profile40x401Slot from "../../assets/products/aluminium-profile/profile-40x40-1-slot.png";
import profile40x402Slot from "../../assets/products/aluminium-profile/profile-40x40-2-slot.png";
import profile40x403Slot from "../../assets/products/aluminium-profile/profile-40x40-3-slot.png";
import profile40x40 from "../../assets/products/aluminium-profile/profile-40x40.png";
import profile40x40HSquare from "../../assets/products/aluminium-profile/profile-40x40-h-square.png";
import profile40x80M from "../../assets/products/aluminium-profile/profile-40x80-m.png";
import profile40x80HExtra from "../../assets/products/aluminium-profile/profile-40x80-h-extra.png";
import profile40x80MSquare from "../../assets/products/aluminium-profile/profile-40x80-m-square.png";
import profile40x120 from "../../assets/products/aluminium-profile/profile-40x120.png";
import profile40x160 from "../../assets/products/aluminium-profile/profile-40x160.png";
import profile45x45M from "../../assets/products/aluminium-profile/profile-45x45-m.png";
import profile45x90 from "../../assets/products/aluminium-profile/profile-45x90.png";
import profile45R from "../../assets/products/aluminium-profile/profile-45-r.png";
import profile50x50 from "../../assets/products/aluminium-profile/profile-50x50.png";
import profile60x604Slot from "../../assets/products/aluminium-profile/profile-60x60-4-slot.png";
import profile60x608Slot from "../../assets/products/aluminium-profile/profile-60x60-8-slot.png";
import profile80x80 from "../../assets/products/aluminium-profile/profile-80x80.png";
import profile80x120 from "../../assets/products/aluminium-profile/profile-80x120.png";
import profile80x160 from "../../assets/products/aluminium-profile/profile-80x160.png";
import profile90x90 from "../../assets/products/aluminium-profile/profile-90x90.png";

// ==========================================
// ALUMINIUM PROFILES
// ==========================================

export const aluminiumProfiles = [
  // ------------------------------------------
  // 15x120 — Catalogue Page 4
  // ------------------------------------------
  {
    name: "Profile 15x120",
    // slug: "profile-15x120",
    category: "Aluminium Profile",
    image: profile15x120,
    drawing: profile15x120,
    dimensions: {
      width: 120,
      height: 15,
      slotWidth: 8,
      wallThickness: 1.5,
      bore: "—",
      weightPerMeter: 2.11,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "30 mtr",
      weightPerMeter: "2.11 kg",
      weightPerBox: "65 kg",
      momentOfInertia: "(Iy) 2.2 cm⁴ (Ix) 110.4 cm⁴",
      profileSurface: "794 mm²",
      application: "Machinery, 3D Printers",
    },
    finish: "Mill Finish (Silver)",
    description:
      "Heavy-duty 15x120 aluminium extrusion with 8 mm slot and 1.5 mm wall thickness, designed for high-load machinery frames and 3D printer builds.",
    features: [
      "8 mm T-slot channel",
      "1.5 mm wall thickness",
      "High moment of inertia for structural rigidity",
      "Ideal for machinery and 3D printers",
    ],
  },

  // ------------------------------------------
  // 20x20 T-Slot — Catalogue Page 4
  // ------------------------------------------
  {
    name: "Profile 20x20 T-Slot",
    slug: "profile-20x20-t-slot",
    category: "Aluminium Profile",
    image: profile20x20TSlot,
    drawing: profile20x20TSlot,
    dimensions: {
      width: 20,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.5,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.5,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "90",
      weightPerMeter: "0.500 kgs",
      weightPerBox: "47 Kgs",
      momentOfInertia: "(Iy) 0.7 cm⁴ (Ix) 0.7 cm⁴",
      profileSurface: "146 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "Compact 20x20 T-slot profile with a 6 mm slot and centre bore Ø 4.5 (M6), suited for light-duty frames, workstations and automation parts.",
    features: [
      "6 mm T-slot channel",
      "Centre bore Ø 4.5 (M6)",
      "Lightweight — 0.500 kg/m",
      "Great for decorations & workstations",
    ],
  },

  // ------------------------------------------
  // 20x20 V-Slot — Catalogue Page 4
  // ------------------------------------------
  {
    name: "Profile 20x20 V-Slot",
    slug: "profile-20x20-v-slot",
    category: "Aluminium Profile",
    image: profile20x20VSlot,
    drawing: profile20x20VSlot,
    dimensions: {
      width: 20,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.8,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.5,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "90",
      weightPerMeter: "0.500 kgs",
      weightPerBox: "47 Kgs",
      momentOfInertia: "(Iy) 0.7 cm⁴ (Ix) 0.7 cm⁴",
      profileSurface: "146 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "20x20 V-slot profile with 6 mm slot and 1.8 mm wall thickness — V-groove geometry ideal for linear motion and automation builds.",
    features: [
      "V-slot 6 mm channel",
      "1.8 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
      "Suitable for linear motion & automation",
    ],
  },

  // ------------------------------------------
  // 20x20 V-Slot (Black) — Catalogue Page 5
  // ------------------------------------------
  {
    name: "Profile 20x20 V-Slot (Black)",
    slug: "profile-20x20-v-slot-black",
    category: "Aluminium Profile",
    image: profile20x20VSlotBlack,
    drawing: profile20x20VSlotBlack,
    dimensions: {
      width: 20,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.8,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.4,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "36",
      weightPerMeter: "0.40 kgs",
      weightPerBox: "88 Kgs", // ⚠️ verify with catalogue: 36 m × 0.4 kg = 14.4 kg
      momentOfInertia: "(Iy) 0.7 cm⁴ (Ix) 0.7 cm⁴",
      profileSurface: "146 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Black Anodized",
    description:
      "Black anodized 20x20 V-slot profile with 6 mm slot and 1.8 mm wall thickness for a clean, modern finish on workstations and automation frames.",
    features: [
      "Black anodized finish",
      "V-slot 6 mm channel",
      "1.8 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
    ],
  },

  // ------------------------------------------
  // 20x40 T-Slot — Catalogue Page 5
  // ------------------------------------------
  {
    name: "Profile 20x40 T-Slot",
    slug: "profile-20x40-t-slot",
    category: "Aluminium Profile",
    image: profile20x40TSlot,
    drawing: profile20x40TSlot,
    dimensions: {
      width: 40,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.5,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.91,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "60 mtr",
      weightPerMeter: "0.910 kgs",
      weightPerBox: "56 Kgs",
      momentOfInertia: "(Iy) 1.2 cm⁴ (Ix) 4.6 cm⁴",
      profileSurface: "279 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "20x40 T-slot rectangular profile with 6 mm slot and 1.5 mm wall thickness — a versatile choice for workstation frames and machinery.",
    features: [
      "6 mm T-slot channel",
      "1.5 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
      "Strong Ix moment of inertia (4.6 cm⁴)",
    ],
  },

  // ------------------------------------------
  // 20x40 V-Slot — Catalogue Page 5
  // ------------------------------------------
  {
    name: "Profile 20x40 V-Slot",
    slug: "profile-20x40-v-slot",
    category: "Aluminium Profile",
    image: profile20x40VSlot,
    drawing: profile20x40VSlot,
    dimensions: {
      width: 40,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.8,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.91,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "60 mtr",
      weightPerMeter: "0.910 kgs",
      weightPerBox: "56 Kgs",
      momentOfInertia: "(Iy) 1.2 cm⁴ (Ix) 4.6 cm⁴",
      profileSurface: "279 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "20x40 V-slot profile with 6 mm slot and 1.8 mm wall thickness — V-groove geometry for linear motion and automation applications.",
    features: [
      "V-slot 6 mm channel",
      "1.8 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
      "Strong Ix moment of inertia (4.6 cm⁴)",
    ],
  },

  // ------------------------------------------
  // 20x40 V-Slot (Black) — Catalogue Page 6
  // ------------------------------------------
  {
    name: "Profile 20x40 V-Slot (Black)",
    slug: "profile-20x40-v-slot-black",
    category: "Aluminium Profile",
    image: profile20x40VSlotBlack,
    drawing: profile20x40VSlotBlack,
    dimensions: {
      width: 40,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.8,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 0.91,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "60",
      weightPerMeter: "0.910 kgs",
      weightPerBox: "56 Kgs",
      momentOfInertia: "(Iy) 1.2 cm⁴ (Ix) 4.6 cm⁴",
      profileSurface: "279 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Black Anodized",
    description:
      "Black anodized 20x40 V-slot profile with 6 mm slot and 1.8 mm wall thickness for premium workstation and automation frames.",
    features: [
      "Black anodized finish",
      "V-slot 6 mm channel",
      "1.8 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
    ],
  },

  // ------------------------------------------
  // 20x60 T-Slot — Catalogue Page 6
  // ------------------------------------------
  {
    name: "Profile 20x60 T-Slot",
    slug: "profile-20x60-t-slot",
    category: "Aluminium Profile",
    image: profile20x60TSlot,
    drawing: profile20x60TSlot,
    dimensions: {
      width: 60,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.5,
      bore: "—",
      weightPerMeter: 1.168,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "24",
      weightPerMeter: "1.168 kgs",
      weightPerBox: "30 Kgs",
      momentOfInertia: "—",
      profileSurface: "—",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "20x60 T-slot profile with 6 mm slot and 1.5 mm wall thickness — a wide base extrusion for heavy workstation and machine frames.",
    features: [
      "6 mm T-slot channel",
      "1.5 mm wall thickness",
      "Wide 60 mm base for stability",
      "Ideal for workstations & machinery",
    ],
  },

  // ------------------------------------------
  // 20x80 T-Slot — Catalogue Page 6
  // ------------------------------------------
  {
    name: "Profile 20x80 T-Slot",
    slug: "profile-20x80-t-slot",
    category: "Aluminium Profile",
    image: profile20x80TSlot,
    drawing: profile20x80TSlot,
    dimensions: {
      width: 80,
      height: 20,
      slotWidth: 6,
      wallThickness: 1.5,
      bore: "Ø 4.5 (M6)",
      weightPerMeter: 1.784,
      unit: "mm",
    },
    specs: {
      quantityPerBox: "24",
      weightPerMeter: "1.784 kgs",
      weightPerBox: "45 Kgs",
      momentOfInertia: "—",
      profileSurface: "146 mm²",
      application: "Decorations, Workstations, Machinery, Automation Parts",
    },
    finish: "Mill Finish (Silver)",
    description:
      "20x80 T-slot profile with 6 mm slot, 1.5 mm wall thickness and centre bore Ø 4.5 (M6) — built for large-span structural frames.",
    features: [
      "6 mm T-slot channel",
      "1.5 mm wall thickness",
      "Centre bore Ø 4.5 (M6)",
      "Wide 80 mm base for heavy frames",
    ],
  },

  // ------------------------------------------
  // 30x30 SERIES — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 30x30 M",
    slug: "profile-30x30-m",
    category: "Aluminium Profile",
    image: profile30x30M,
    drawing: profile30x30M,
    dimensions: { width: 30, height: 30, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "30x30 M-series aluminium extrusion for general framing and automation builds.",
    features: ["30x30 mm cross-section", "M-series slot geometry", "Suitable for workstations & machinery"],
  },
  {
    name: "Profile 30x30 C.R.",
    slug: "profile-30x30-cr",
    category: "Aluminium Profile",
    image: profile30x30CR,
    drawing: profile30x30CR,
    dimensions: { width: 30, height: 30, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "30x30 C.R. (corner-radius) aluminium profile for rounded-edge framing applications.",
    features: ["30x30 mm cross-section", "Corner-radius design", "Clean aesthetic for enclosures"],
  },
  {
    name: "Profile 30x30 R",
    slug: "profile-30x30-r",
    category: "Aluminium Profile",
    image: profile30x30R,
    drawing: profile30x30R,
    dimensions: { width: 30, height: 30, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "30x30 R-series aluminium extrusion for general structural framing.",
    features: ["30x30 mm cross-section", "R-series slot geometry", "Versatile framing profile"],
  },
  {
    name: "Profile 30x30 2C",
    slug: "profile-30x30-2c",
    category: "Aluminium Profile",
    image: profile30x302C,
    drawing: profile30x302C,
    dimensions: { width: 30, height: 30, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "30x30 2C (two-channel) aluminium profile for dual-slot framing layouts.",
    features: ["30x30 mm cross-section", "Two-channel slot configuration", "Flexible mounting options"],
  },
  {
    name: "Profile 30x30 Square",
    slug: "profile-30x30-square",
    category: "Aluminium Profile",
    image: profile30x30Square,
    drawing: profile30x30Square,
    dimensions: { width: 30, height: 30, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "30x30 square-section aluminium profile for clean, symmetrical frames.",
    features: ["30x30 mm square section", "Symmetrical slot layout", "Ideal for enclosures & frames"],
  },

  // ------------------------------------------
  // 40x40 SERIES — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 40x40 L",
    slug: "profile-40x40-l",
    category: "Aluminium Profile",
    image: profile40x40L,
    drawing: profile40x40L,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 L-series aluminium extrusion for medium-duty structural frames.",
    features: ["40x40 mm cross-section", "L-series slot geometry", "Medium-duty framing"],
  },
  {
    name: "Profile 40x40 M",
    slug: "profile-40x40-m",
    category: "Aluminium Profile",
    image: profile40x40M,
    drawing: profile40x40M,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 M-series aluminium extrusion for machinery and automation frames.",
    features: ["40x40 mm cross-section", "M-series slot geometry", "Strong structural profile"],
  },
  {
    name: "Profile 40x40 M Square",
    slug: "profile-40x40-m-square",
    category: "Aluminium Profile",
    image: profile40x40MSquare,
    drawing: profile40x40MSquare,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 M-series square aluminium profile for symmetrical structural builds.",
    features: ["40x40 mm square section", "M-series slot geometry", "Symmetrical mounting"],
  },
  {
    name: "Profile 40x40 R",
    slug: "profile-40x40-r",
    category: "Aluminium Profile",
    image: profile40x40R,
    drawing: profile40x40R,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 R-series aluminium extrusion for general machinery framing.",
    features: ["40x40 mm cross-section", "R-series slot geometry", "Versatile industrial use"],
  },
  {
    name: "Profile 40x40 (1-Slot)",
    slug: "profile-40x40-1-slot",
    category: "Aluminium Profile",
    image: profile40x401Slot,
    drawing: profile40x401Slot,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 single-slot aluminium profile for simple one-face mounting.",
    features: ["40x40 mm cross-section", "1-slot configuration", "Clean single-face mounting"],
  },
  {
    name: "Profile 40x40 (2-Slot)",
    slug: "profile-40x40-2-slot",
    category: "Aluminium Profile",
    image: profile40x402Slot,
    drawing: profile40x402Slot,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 two-slot aluminium profile for dual-face mounting flexibility.",
    features: ["40x40 mm cross-section", "2-slot configuration", "Dual-face mounting"],
  },
  {
    name: "Profile 40x40 (3-Slot)",
    slug: "profile-40x40-3-slot",
    category: "Aluminium Profile",
    image: profile40x403Slot,
    drawing: profile40x403Slot,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 three-slot aluminium profile for multi-face mounting in complex frames.",
    features: ["40x40 mm cross-section", "3-slot configuration", "Multi-face mounting"],
  },
  {
    name: "Profile 40x40",
    slug: "profile-40x40",
    category: "Aluminium Profile",
    image: profile40x40,
    drawing: profile40x40,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "Standard 40x40 aluminium extrusion for general structural framing.",
    features: ["40x40 mm cross-section", "Standard slot layout", "All-purpose framing profile"],
  },
  {
    name: "Profile 40x40 H Square",
    slug: "profile-40x40-h-square",
    category: "Aluminium Profile",
    image: profile40x40HSquare,
    drawing: profile40x40HSquare,
    dimensions: { width: 40, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x40 H-square aluminium profile with heavy-duty wall geometry.",
    features: ["40x40 mm square section", "H-series heavy-duty design", "High load capacity"],
  },

  // ------------------------------------------
  // 40x80 SERIES — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 40x80 M",
    slug: "profile-40x80-m",
    category: "Aluminium Profile",
    image: profile40x80M,
    drawing: profile40x80M,
    dimensions: { width: 80, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x80 M-series rectangular aluminium profile for heavy structural beams.",
    features: ["40x80 mm cross-section", "M-series slot geometry", "High bending strength"],
  },
  {
    name: "Profile 40x80 H Extra",
    slug: "profile-40x80-h-extra",
    category: "Aluminium Profile",
    image: profile40x80HExtra,
    drawing: profile40x80HExtra,
    dimensions: { width: 80, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x80 H Extra heavy-duty rectangular profile for high-load structural applications.",
    features: ["40x80 mm cross-section", "H Extra heavy-duty design", "Maximum structural rigidity"],
  },
  {
    name: "Profile 40x80 M Square",
    slug: "profile-40x80-m-square",
    category: "Aluminium Profile",
    image: profile40x80MSquare,
    drawing: profile40x80MSquare,
    dimensions: { width: 80, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x80 M-series square-edge rectangular profile for clean structural lines.",
    features: ["40x80 mm cross-section", "M-series slot geometry", "Square-edge design"],
  },
  {
    name: "Profile 40x120",
    slug: "profile-40x120",
    category: "Aluminium Profile",
    image: profile40x120,
    drawing: profile40x120,
    dimensions: { width: 120, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x120 rectangular aluminium profile for large-span structural beams.",
    features: ["40x120 mm cross-section", "High load-bearing capacity", "Ideal for gantries & frames"],
  },
  {
    name: "Profile 40x160",
    slug: "profile-40x160",
    category: "Aluminium Profile",
    image: profile40x160,
    drawing: profile40x160,
    dimensions: { width: 160, height: 40, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "40x160 heavy-duty rectangular aluminium profile for extra-large structural spans.",
    features: ["40x160 mm cross-section", "Extra-high load capacity", "For heavy machinery frames"],
  },

  // ------------------------------------------
  // 45 SERIES — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 45x45 M",
    slug: "profile-45x45-m",
    category: "Aluminium Profile",
    image: profile45x45M,
    drawing: profile45x45M,
    dimensions: { width: 45, height: 45, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "45x45 M-series aluminium profile for robust industrial framing.",
    features: ["45x45 mm cross-section", "M-series slot geometry", "Robust industrial framing"],
  },
  {
    name: "Profile 45x90",
    slug: "profile-45x90",
    category: "Aluminium Profile",
    image: profile45x90,
    drawing: profile45x90,
    dimensions: { width: 90, height: 45, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "45x90 rectangular aluminium profile for heavy structural beams and gantries.",
    features: ["45x90 mm cross-section", "High bending strength", "For gantries & machine bases"],
  },
  {
    name: "Profile 45 R",
    slug: "profile-45-r",
    category: "Aluminium Profile",
    image: profile45R,
    drawing: profile45R,
    dimensions: { width: 45, height: 45, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "45 R-series aluminium extrusion for general structural and automation framing.",
    features: ["45 mm cross-section", "R-series slot geometry", "Versatile framing profile"],
  },

  // ------------------------------------------
  // 50x50 — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 50x50",
    slug: "profile-50x50",
    category: "Aluminium Profile",
    image: profile50x50,
    drawing: profile50x50,
    dimensions: { width: 50, height: 50, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "50x50 aluminium profile for medium-to-heavy structural frames.",
    features: ["50x50 mm cross-section", "Sturdy structural framing", "For machinery & enclosures"],
  },

  // ------------------------------------------
  // 60x60 SERIES — Catalogue data not provided
  // ------------------------------------------
  {
    name: "Profile 60x60 (4-Slot)",
    slug: "profile-60x60-4-slot",
    category: "Aluminium Profile",
    image: profile60x604Slot,
    drawing: profile60x604Slot,
    dimensions: { width: 60, height: 60, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "60x60 four-slot aluminium profile for heavy-duty structural frames.",
    features: ["60x60 mm cross-section", "4-slot configuration", "Heavy-duty framing"],
  },
  {
    name: "Profile 60x60 (8-Slot)",
    slug: "profile-60x60-8-slot",
    category: "Aluminium Profile",
    image: profile60x608Slot,
    drawing: profile60x608Slot,
    dimensions: { width: 60, height: 60, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "60x60 eight-slot aluminium profile for maximum mounting flexibility.",
    features: ["60x60 mm cross-section", "8-slot configuration", "Maximum mounting flexibility"],
  },

  // ------------------------------------------
  // 80x80 / 80x120 / 80x160 / 90x90
  // ------------------------------------------
  {
    name: "Profile 80x80",
    slug: "profile-80x80",
    category: "Aluminium Profile",
    image: profile80x80,
    drawing: profile80x80,
    dimensions: { width: 80, height: 80, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "80x80 heavy-duty aluminium profile for large machine bases and gantries.",
    features: ["80x80 mm cross-section", "Heavy-duty structural framing", "For machine bases & gantries"],
  },
  {
    name: "Profile 80x120",
    slug: "profile-80x120",
    category: "Aluminium Profile",
    image: profile80x120,
    drawing: profile80x120,
    dimensions: { width: 120, height: 80, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "80x120 rectangular aluminium profile for very heavy structural applications.",
    features: ["80x120 mm cross-section", "Very high load capacity", "For heavy industrial frames"],
  },
  {
    name: "Profile 80x160",
    slug: "profile-80x160",
    category: "Aluminium Profile",
    image: profile80x160,
    drawing: profile80x160,
    dimensions: { width: 160, height: 80, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "80x160 extra-heavy aluminium profile for large-span industrial gantries and bases.",
    features: ["80x160 mm cross-section", "Extra-heavy load capacity", "For large-span gantries"],
  },
  {
    name: "Profile 90x90",
    slug: "profile-90x90",
    category: "Aluminium Profile",
    image: profile90x90,
    drawing: profile90x90,
    dimensions: { width: 90, height: 90, slotWidth: null, wallThickness: null, bore: "—", weightPerMeter: null, unit: "mm" },
    specs: { quantityPerBox: "—", weightPerMeter: "—", weightPerBox: "—", momentOfInertia: "—", profileSurface: "—", application: "Workstations, Machinery, Automation Parts" },
    finish: "Mill Finish (Silver)",
    description: "90x90 heavy-duty aluminium profile for large industrial structural frames.",
    features: ["90x90 mm cross-section", "Heavy-duty structural framing", "For large industrial frames"],
  },
];

// ==========================================
// HELPER: CREATE SLUG
// ==========================================

export const createSlug = (name) =>
  name
    .toLowerCase()
    .replace(/[()]/g, "")
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");

// ==========================================
// HELPER: FIND BY SLUG
// ==========================================

export const getProfileBySlug = (slug) =>
  aluminiumProfiles.find((p) => p.slug === slug);

// ==========================================
// OPTIONAL: FIND BY CATEGORY / NAME
// ==========================================

export const getProfilesByCategory = (category) =>
  aluminiumProfiles.filter((p) => p.category === category);

export const getProfileByName = (name) =>
  aluminiumProfiles.find((p) => p.name === name);