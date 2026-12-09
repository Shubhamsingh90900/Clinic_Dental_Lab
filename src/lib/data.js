/* =========================
   PRODUCT IMAGE IMPORTS
========================= */

import p1 from "@/assets/Products/CAD_CAM_PFM.png";
import p2 from "@/assets/Products/Denture_with_technician.jpeg";
import p3 from "@/assets/Products/Denture.jpeg";
import p4 from "@/assets/Products/DMLS_CADCAM _PFM.png";
import p5 from "@/assets/Products/E-max.png";
import p6 from "@/assets/Products/Implant Screw Retainer.jpeg";
import p7 from "@/assets/Products/Implant_Cemented.jpeg";
import p8 from "@/assets/Products/Intraoral_scanner.jpeg";
import p9 from "@/assets/Products/PFM_Normal.png";
import p10 from "@/assets/Products/Temporary_Crown.jpeg";
import p11 from "@/assets/Products/Zirconia_Layered(lvoclar).png";
import p12 from "@/assets/Products/Zirconia_Monolith(lvoclar).png";
import p13 from "@/assets/Products/cast-parcel.webp";
import p14 from "@/assets/Products/Retainer.jpg";
import C1 from "@/assets/ClientPic/Client1.jpeg";
import C2 from "@/assets/ClientPic/Client2.jpeg";
import C3 from "@/assets/ClientPic/Dummy.jpg";

/* =========================
   SERVICES
========================= */

export const services = [
  {
    icon: "crowns",
    name: "Zirconia & All-Ceramic Restorations",
    description:
      "High-strength monolithic, layered Ivoclar, and E-max restorations crafted for natural translucency and durability.",
  },
  {
    icon: "materials",
    name: "CAD/CAM & DMLS PFM Solutions",
    description:
      "Precision laser-sintered and milled metal-ceramic restorations engineered for optimal marginal fit.",
  },
  {
    icon: "implants",
    name: "Implant Prosthetics",
    description:
      "Custom cemented and screw-retained implant crowns and bridges matched to your clinical workflow.",
  },
  {
    icon: "ortho",
    name: "Removable Dentures & Trays",
    description:
      "Custom full and partial dentures, cast partial dentures, retainers, and temporary crowns with dedicated technician support.",
  },
  {
    icon: "instruments",
    name: "Digital Scanning & Milling Services",
    description:
      "High-accuracy intraoral scanning and precision CAD/CAM milling support for seamless case turnaround.",
  },
];

/* =========================
   PRODUCT CATEGORIES
========================= */

export const categories = [
  "All",
  "Zirconia & Ceramic",
  "PFM",
  "Implants",
  "Prosthetics & Trays",
  "Lab Services",
];

/* =========================
   PRODUCTS
========================= */

export const products = [
  {
    name: "CAD/CAM PFM",
    spec: "Digital workflow · Precision fit",
    description:
      "Accurate, durable and well-fitting PFM restorations using CAD/CAM.",
    category: "PFM",
    image: p1,
  },
  {
    name: "Denture with Technician",
    spec: "Custom setup · Specialist support",
    description:
      "Customized dentures with expert technician support for perfect fit.",
    category: "Prosthetics & Trays",
    image: p2,
  },
  {
    name: "Denture",
    spec: "Full & partial · Removable prosthetic",
    description:
      "Removable full and partial dentures for better function and smile.",
    category: "Prosthetics & Trays",
    image: p3,
  },
  {
    name: "DMLS CAD/CAM PFM",
    spec: "Laser-sintered coping · Metal-ceramic",
    description: "Digital metal-ceramic restorations with DMLS technology.",
    category: "PFM",
    image: p4,
  },
  {
    name: "E-max",
    spec: "Lithium disilicate · High translucency",
    description: "Beautiful, high translucency ceramic for natural results.",
    category: "Zirconia & Ceramic",
    image: p5,
  },
  {
    name: "Implant Screw Retained",
    spec: "Occlusal access · Easy maintenance",
    description:
      "Implant restorations with screw retention for easy maintenance.",
    category: "Implants",
    image: p6,
  },
  {
    name: "Implant Cemented",
    spec: "Custom abutment · Cement-retained",
    description: "Implant supported crowns and bridges with cemented solution.",
    category: "Implants",
    image: p7,
  },
  {
    name: "Intraoral Scanner Facility",
    spec: "3D digital impression · High accuracy",
    description: "Digital scanning for accurate and high-quality impressions.",
    category: "Lab Services",
    image: p8,
  },
  {
    name: "PFM Normal",
    spec: "Traditional casting · Porcelain-fused",
    description: "Traditional porcelain fused to metal restorations.",
    category: "PFM",
    image: p9,
  },
  {
    name: "Temporary Crown",
    spec: "Provisional · Short-term protection",
    description: "Quick and comfortable temporary crowns for short-term use.",
    category: "Prosthetics & Trays",
    image: p10,
  },
  {
    name: "Zirconia Layered",
    spec: "Premium ceramic · Crowns & bridges",
    description:
      "High strength, natural look, premium zirconia crowns and bridges (Ivoclar).",
    category: "Zirconia & Ceramic",
    image: p11,
  },
  {
    name: "Zirconia Monolith (Ivoclar)",
    spec: "Full-contour · High durability",
    description:
      "Strong, durable and aesthetic monolithic zirconia restorations (Ivoclar).",
    category: "Zirconia & Ceramic",
    image: p12,
  },
  {
    name: "Cast Parcel",
    spec: "Cast framework · Precise fit",
    description: "Custom cast parcel for precise fabrication and fitting.",
    category: "Prosthetics & Trays",
    image: p13,
  },
  {
    name: "Retainer",
    spec: "Removable · Post-alignment care",
    description: "Removable retainers for maintaining your perfect smile.",
    category: "Prosthetics & Trays",
    image: p14,
  },
];

/* =========================
   BENEFITS
========================= */

export const benefits = [
  [
    "Precision you can trust",
    "Careful specifications and fit checks, from digital scans to the final restoration.",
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

/* =========================
   TESTIMONIALS
========================= */

export const testimonials = [
  {
    name: "Dr. Rohan Bhatia (MDS)",
    clinic: "Dr. Bhatia's Dental Clinic & Implant Center, Model Town, Panipat",
    initials: "RB",
    image: C1,
    quote:
      "Excellent experience working with this dental laboratory. The technician is extremely polite, humble, cooperative, and professional in his approach. His willingness to listen, discuss cases, and suggest appropriate solutions reflects his experience and technical expertise. It's always a pleasure working with someone who combines technical knowledge with such a positive attitude and dedication to quality.",
  },
  {
    name: "Dr.Rohit Attri ",
    clinic: "Oral and maxillofacial surgery, Sonipat",
    initials: "RA",
    image: C2,
    quote:
      "Very beautiful work done for full mouth implant supported rehabilitation.",
  },
  {
    name: "Dr. Neha Kapoor",
    clinic: "Pearl Dental Studio, Bengaluru",
    initials: "NK",
    image: C3,
    quote:
      "Clear timelines, thoughtful technical support and dependable quality. Canine Dental Lab has become a valuable extension of our practice.",
  },
];
