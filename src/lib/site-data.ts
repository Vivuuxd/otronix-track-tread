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
  /** Business WhatsApp number confirmed by the company. */
  whatsapp: { display: "+91 9898399599", number: "919898399599" },
  usa: {
    company: "Otronix International LLC",
    addressLines: ["5900 Balcones Drive STE 100", "Austin, TX 78731"],
    email: "info@movilrubtechindiallp.com",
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
