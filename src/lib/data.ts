import p0 from "@/assets/product-0.webp.asset.json";
import p1 from "@/assets/product-1.webp.asset.json";
import p2 from "@/assets/product-2.webp.asset.json";
import p3 from "@/assets/product-3.webp.asset.json";
import p4 from "@/assets/product-4.webp.asset.json";
import p5 from "@/assets/product-5.webp.asset.json";
import p6 from "@/assets/product-6.webp.asset.json";
import p7 from "@/assets/product-7.webp.asset.json";
import lab from "@/assets/dental-lab.webp.asset.json";
export const services = [
  {
    icon: "instruments",
    name: "Dental Instruments & Clinical Tools",
    description:
      "Dependable stainless-steel instruments, designed for control, durability and repeated sterilization.",
  },
  {
    icon: "materials",
    name: "CAD/CAM & Zirconia Materials",
    description:
      "Consistent milling materials and shade options for your digital restorative workflow.",
  },
  {
    icon: "crowns",
    name: "Crowns & Bridges",
    description:
      "Precision-fit restorations with natural aesthetics, from single units to complex bridge cases.",
  },
  {
    icon: "implants",
    name: "Implant Components & Prosthetics",
    description:
      "Prosthetic components and case support, matched to your specified implant system.",
  },
  {
    icon: "ortho",
    name: "Orthodontics & Lab Supplies",
    description:
      "Everyday orthodontic tools and lab essentials, ready for convenient bulk procurement.",
  },
];
export const categories = ["All", "Instruments", "Materials", "Restorations", "Implants"] as const;
export const products = [
  {
    name: "Diagnostic Instrument Set",
    spec: "Mirror & probe · Stainless steel",
    category: "Instruments",
    image: p0.url,
  },
  {
    name: "Extraction Forceps",
    spec: "Ergonomic grip · Autoclavable",
    category: "Instruments",
    image: p1.url,
  },
  {
    name: "Multilayer Zirconia Disc",
    spec: "98 mm disc · Multiple shade options",
    category: "Materials",
    image: p2.url,
  },
  {
    name: "CAD/CAM Ceramic Blocks",
    spec: "Precision milling · High translucency",
    category: "Materials",
    image: p3.url,
  },
  {
    name: "Zirconia Crowns",
    spec: "Custom shade · Digital case workflow",
    category: "Restorations",
    image: p4.url,
  },
  {
    name: "Precision Dental Bridges",
    spec: "Multi-unit · Case-specific design",
    category: "Restorations",
    image: p5.url,
  },
  {
    name: "Implant & Abutment",
    spec: "Titanium · System-specific options",
    category: "Implants",
    image: p6.url,
  },
  {
    name: "Orthodontic Pliers",
    spec: "Precision tips · Stainless steel",
    category: "Instruments",
    image: p7.url,
  },
];
export const benefits = [
  [
    "Precision you can trust",
    "Careful specifications and fit checks, from the first instrument to the final restoration.",
  ],
  [
    "Built for digital workflows",
    "Support for STL files from leading intraoral scanners and your preferred CAD/CAM workflow.",
  ],
  [
    "Turnaround that keeps up",
    "Clear case timelines and dispatch coordination that keep your practice moving.",
  ],
  [
    "Better value at scale",
    "Straightforward volume quotes and consolidated orders for clinics and partner labs.",
  ],
  [
    "A team, not just a supplier",
    "Responsive technical guidance for material selection, cases and reorders.",
  ],
  [
    "Quality at every step",
    "Documented checks for finishing, material consistency and careful hygienic handling.",
  ],
];
export const testimonials = [
  {
    name: "Dr. Aditi Sharma",
    clinic: "SmileCraft Dental, Delhi",
    initials: "AS",
    quote:
      "The zirconia fit and finishing have been consistently excellent. Their team understands our digital workflow and makes case coordination easy.",
  },
  {
    name: "Dr. Rahul Mehta",
    clinic: "Mehta Dental Care, Mumbai",
    initials: "RM",
    quote:
      "From instruments to restorative materials, we can consolidate our requirements with one reliable team. Bulk orders are straightforward.",
  },
  {
    name: "Dr. Neha Kapoor",
    clinic: "Pearl Dental Studio, Bengaluru",
    initials: "NK",
    quote:
      "Clear timelines, thoughtful technical support and dependable quality. Canine has become a valuable extension of our practice.",
  },
];
export const gallery = [
  { image: lab.url, name: "Precision finishing at the laboratory" },
  { image: p4.url, name: "Shade-matched zirconia restorations" },
  { image: p0.url, name: "Clinical-grade diagnostic instruments" },
  { image: p2.url, name: "CAD/CAM zirconia materials" },
];
export const labImage = lab.url;
