import {
  Cog,
  Construction,
  Droplets,
  Forklift,
  Gauge,
  Layers,
  Pickaxe,
  Pill,
  Zap,
  type LucideIcon,
} from "lucide-react";

import type { ProductInterest } from "./quote.schema";

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1200&q=70`;
const pexels = (id: string) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

export const images = {
  factory: unsplash("1567789884554-0b844b597180"),
  earthMoving: unsplash("1517089596392-fb9a9033e05b"),
};

export type Product = {
  name: ProductInterest;
  summary: string;
  application: string;
  features: string[];
  image: string;
  alt: string;
};

export const products: Product[] = [
  {
    name: "Rubber Track Pad",
    summary: "Track pads for asphalt and concrete pavers and excavators.",
    application: "Asphalt pavers, concrete pavers and excavators.",
    features: [
      "Protects finished road and concrete surfaces",
      "Strong grip with reduced noise and vibration",
      "Wear-resistant rubber compound for long service life",
      "Made to fit common track shoe patterns",
    ],
    image: unsplash("1580901368919-7738efb0f87e"),
    alt: "Close view of an excavator's steel tracks on rocky ground",
  },
  {
    name: "Compector Pad",
    summary: "Anti-vibration pads for heavy machines.",
    application: "Compactors and other heavy machines that need vibration isolation.",
    features: [
      "Absorbs shock and vibration from heavy equipment",
      "Reduces wear on machine frames and components",
      "Holds its shape under sustained heavy loads",
      "Helps operators work with less fatigue",
    ],
    image: pexels("27390316"),
    alt: "Orange vibratory roller compactor on a construction site",
  },
  {
    name: "Paver Tyres",
    summary: "Tyres for pavers, trolleys and milling machines.",
    application: "Pavers, trolleys and milling machines.",
    features: [
      "Solid rubber construction, no punctures",
      "Stable under heavy loads and hot asphalt",
      "Smooth rolling for an even paving finish",
      "Built for long working shifts",
    ],
    image: pexels("14053429"),
    alt: "Road crew working behind an asphalt paver at night",
  },
  {
    name: "Crusher Mounts",
    summary: "Mounts for cone crushers, jaw crushers, vibrating screens and stone crushers.",
    application: "Cone crushers, jaw crushers, vibrating screens, stone crushers and similar plant.",
    features: [
      "Isolates crusher vibration from the supporting structure",
      "Rubber bonded to metal for dependable load bearing",
      "Withstands dust, impact and continuous duty",
      "Helps extend the life of bearings and frames",
    ],
    image: pexels("31096912"),
    alt: "Conveyors and crushing plant in a gravel quarry",
  },
];

export const industries: { name: string; icon: LucideIcon }[] = [
  { name: "Road & Construction", icon: Construction },
  { name: "Earth Moving", icon: Pickaxe },
  { name: "Generator Set", icon: Zap },
  { name: "Plastic", icon: Layers },
  { name: "Pump", icon: Droplets },
  { name: "Hydraulic", icon: Gauge },
  { name: "Machine Tools", icon: Cog },
  { name: "Pharmaceutical", icon: Pill },
  { name: "Material Handling Equipment", icon: Forklift },
];

export const contact = {
  usa: {
    company: "Otronix International LLC",
    addressLines: ["5900 Balcones Drive STE 100", "Austin, TX 78731"],
    email: "info@otronixint.com",
    mapQuery: "5900 Balcones Drive STE 100, Austin, TX 78731",
  },
  india: {
    company: "Movil Rubtech India LLP",
    location: "Ahmedabad, Gujarat, India",
    phone: "+91 9824939599",
    phoneHref: "tel:+919824939599",
    email: "info@movilrubtechindiallp.com",
    factoryLines: [
      "Plot no. 2-3, Aaditya Industrial Estate Phase-4",
      "Vatva GIDC, Ahmedabad 382445",
    ],
  },
};
