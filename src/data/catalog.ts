// Otronix product catalogue. Every name, part number, size and figure here is taken from the
// Movil Rubtech India LLP product catalogue; nothing is estimated. Photographs are the
// company's own product photos, or pictures from the catalogue where no photo exists.
import {
  excavatorFitment,
  excavatorFitmentColumns,
  isolationRows,
  oMountRows,
  paverColumns,
  paverPuBoltOnRows,
  paverPuFourHoleRows,
  paverRubberRows,
  rollerBlockRows,
  rollerColumns,
  rollerPlateRows,
  rollerStudRows,
} from "./fitment";
import { img } from "./product-images";

export const CONTACT_FOR_SPECS = "Contact us for specifications";

export type CategoryId =
  | "excavator-track-pads"
  | "paver-track-pads"
  | "roller-pads"
  | "piling-mounts"
  | "crusher-mounts"
  | "anti-vibration-mounts"
  | "solid-tyres";

export type Category = {
  id: CategoryId;
  name: string;
  description: string;
  image: string;
  alt: string;
};

export const categories: Category[] = [
  {
    id: "excavator-track-pads",
    name: "Excavator Track Pads",
    description: "Bolt-on and clip-on rubber pads for steel-tracked excavators, 230 mm to 810 mm.",
    image: img.p0050,
    alt: "Black bolt-on rubber excavator track pad with two fixing bolts",
  },
  {
    id: "paver-track-pads",
    name: "Paver Track Pads",
    description: "Rubber and PU track pads for asphalt and concrete pavers.",
    image: img.p0020,
    alt: "Yellow PU paver track pad with chevron tread",
  },
  {
    id: "roller-pads",
    name: "Vibrating Roller Pads",
    description: "Soil compactor and vibrating roller pads bonded to steel plates and studs.",
    image: img.p0077,
    alt: "Vibrating roller pad with rubber bonded between two square steel plates",
  },
  {
    id: "piling-mounts",
    name: "Piling Mounts",
    description: "Vibrator pads for vibratory pile hammers.",
    image: img.p0084,
    alt: "Square-plate rubber-to-metal bonded vibrator pad",
  },
  {
    id: "crusher-mounts",
    name: "Crusher Mounts",
    description:
      "Shock mounts for cone crushers, jaw crushers, vibrating screens and stone crushers.",
    image: img.p0043,
    alt: "Crusher mount with convoluted rubber between two square steel plates",
  },
  {
    id: "anti-vibration-mounts",
    name: "Anti-Vibration Mounts",
    description: "Cushyfoot, sandwich, foot, U shear, combi and O mounts for machinery isolation.",
    image: img.combi_mount,
    alt: "Catalogue picture of a combi anti-vibration mount",
  },
  {
    id: "solid-tyres",
    name: "Paver & Trolley Solid Tyres",
    description: "Hub-type solid tyres for paver finishers, curb pavers and trolleys.",
    image: img.solid_tyre_22x16x12,
    alt: "Catalogue picture of a solid paver tyre with U type lug pattern",
  },
];

export const applications = [
  { id: "excavators", label: "Excavators" },
  { id: "pavers", label: "Asphalt & concrete pavers" },
  { id: "rollers", label: "Road rollers & soil compactors" },
  { id: "piling", label: "Vibratory pile hammers & breakers" },
  { id: "crushers", label: "Crushers & vibrating screens" },
  { id: "engines", label: "Engines, gensets & compressors" },
  { id: "hvac", label: "Pumps, fans & HVAC equipment" },
  { id: "handling", label: "Trolleys & material handling" },
] as const;

export type ApplicationId = (typeof applications)[number]["id"];

/**
 * Industries the catalogue names, each with the equipment types whose products the catalogue
 * documents for it. An empty list means the catalogue names the industry but ties no specific
 * product to it, so the finder shows no match rather than a guessed one.
 */
export const industryGroups: { id: string; label: string; equipment: ApplicationId[] }[] = [
  { id: "road-construction", label: "Road Construction", equipment: ["pavers", "rollers"] },
  { id: "earthmoving", label: "Earthmoving Equipment", equipment: ["excavators", "piling"] },
  { id: "mining-crushing", label: "Mining & Crushing", equipment: ["crushers"] },
  { id: "generator-sets", label: "Generator Sets", equipment: ["engines"] },
  { id: "pump", label: "Pump Industries", equipment: ["hvac"] },
  { id: "material-handling", label: "Material Handling", equipment: ["handling"] },
  { id: "plastic", label: "Plastic Industries", equipment: [] },
  { id: "hydraulic", label: "Hydraulic Industries", equipment: [] },
  { id: "machine-tools", label: "Machine Tools", equipment: [] },
  { id: "pharmaceutical", label: "Pharmaceutical Industries", equipment: [] },
];

export type SpecTable = { title: string; note?: string; columns: string[]; rows: string[][] };
export type ProductImage = { src: string; alt: string };

export type CatalogProduct = {
  slug: string;
  name: string;
  categoryId: CategoryId;
  summary: string;
  description: string[];
  features: string[];
  /** Short line shown on cards. */
  application: string;
  applications: ApplicationId[];
  /** Material as documented in the catalogue; undefined when it is not documented. */
  material?: string;
  /** Sizes and configurations as documented; undefined when not documented. */
  sizes?: string;
  tables: SpecTable[];
  images: ProductImage[];
  /** Set when the pictures are catalogue pictures rather than product photographs. */
  imageNote?: string;
  /** Rubber hardness as documented; undefined because the catalogue gives no figures. */
  hardness?: string;
  /** URL of a real GLB/GLTF model of the part. Never set this to a photograph. */
  model3d?: string;
};

const photos = (alt: string, ...sources: string[]): ProductImage[] =>
  sources.map((src, index) => ({ src, alt: index === 0 ? alt : `${alt}, view ${index + 1}` }));

const trackPadFeatures = [
  "Protects paved surfaces that bare steel tracks would damage",
  "Absorbs vibration during operation, which helps keep undercarriage parts from working loose",
  "Better traction when climbing and on wet or sloping ground",
  "Pads are replaced on their own, without removing or changing the track shoes",
  "Track shoes stay protected and can be reused many times",
  "Catalogue-stated working life of up to 4,000 hours",
];

const trackPadIntro =
  "Track pads protect the surface and give the machine the traction it needs. Movil Rubtech formulates the rubber compound for each track pad according to the type of equipment it is fitted to.";

const naturalOrPu =
  "Natural rubber or PU rubber, as stated in the catalogue. Ask us for the compound used on a specific part.";

const catalogueImageNote = "Pictures shown are from the Movil Rubtech product catalogue.";

const rollerFeatures = [
  "Available in various sizes, shapes and hardness",
  "Horizontal and vertical shock resistance to suit a load of 5,000 kg and above per pad (catalogue figure)",
  "Tear- and wear-resistant rubber with an anti-ageing formula",
  "Rubber and steel plates bonded under pressure by high-temperature vulcanisation",
];

const rollerIntro =
  "Movil Rubtech vibrating roller pads isolate the vibrating drum from the machine frame on road rollers and soil compactors.";

export const catalog: CatalogProduct[] = [
  {
    slug: "bolt-on-excavator-track-pad",
    name: "Bolt-On Excavator Track Pad",
    categoryId: "excavator-track-pads",
    summary: "Rubber pads bolted through the steel track shoe, for mini and mid-size excavators.",
    description: [
      trackPadIntro,
      "Bolt-on pads fix to the track shoe with bolts and lock nuts. The catalogue lists them from 230 mm to 450 mm for Tata Hitachi, Hyundai, Kobelco, Sany, Kubota, Komatsu, LiuGong and JCB machines.",
    ],
    features: trackPadFeatures,
    application: "Steel-tracked excavators working on asphalt, concrete and finished surfaces.",
    applications: ["excavators"],
    material: naturalOrPu,
    sizes: "230, 250, 280, 300, 400 and 450 mm pad lengths, bolt-on fixing.",
    tables: [
      {
        title: "Bolt-on fitment by machine",
        note: "Part numbers are shown as printed in the catalogue. Confirm fitment with us before ordering.",
        columns: excavatorFitmentColumns,
        rows: excavatorFitment("B"),
      },
    ],
    images: photos(
      "Bolt-on rubber excavator track pad",
      img.p0050,
      img.p0053,
      img.p0081,
      img.p0083,
      img.p0051,
      img.p0082,
      img.p0060,
      img.p0072,
      img.p0030,
      img.p0054,
    ),
  },
  {
    slug: "clip-on-excavator-track-pad",
    name: "Clip-On Excavator Track Pad",
    categoryId: "excavator-track-pads",
    summary:
      "Rubber pads clipped to the track shoe at each end, for mid-size and large excavators.",
    description: [
      trackPadIntro,
      "Clip-on pads are held by clips at both ends of the track shoe, so no holes are needed in the shoe. The catalogue lists them from 450 mm to 810 mm for Tata Hitachi, Hyundai, Kobelco, Sany, Komatsu, Volvo, LiuGong, JCB and CAT machines.",
    ],
    features: trackPadFeatures,
    application: "Steel-tracked excavators working on asphalt, concrete and finished surfaces.",
    applications: ["excavators"],
    material: naturalOrPu,
    sizes: "450, 500, 600, 610, 650, 700, 750, 800 and 810 mm pad lengths, clip-on fixing.",
    tables: [
      {
        title: "Clip-on fitment by machine",
        note: "Part numbers are shown as printed in the catalogue. Confirm fitment with us before ordering.",
        columns: excavatorFitmentColumns,
        rows: excavatorFitment("C"),
      },
    ],
    images: photos("Clip-on rubber excavator track pad", img.p0070, img.p0080, img.p0069),
  },
  {
    slug: "rubber-paver-track-pad",
    name: "Rubber Paver Track Pad",
    categoryId: "paver-track-pads",
    summary: "Black rubber track pads for asphalt and concrete paver crawlers.",
    description: [
      trackPadIntro,
      "The catalogue lists rubber paver pads for Volvo, Bitelli, Titan, Dynapac, Vogele, Apollo, Sany and LiuGong pavers in 260 mm, 300 mm and 450 mm sizes.",
    ],
    features: trackPadFeatures,
    application: "Asphalt and concrete pavers.",
    applications: ["pavers"],
    material: naturalOrPu,
    sizes: "260, 300 and 450 mm pad lengths.",
    tables: [
      {
        title: "Paver fitment",
        note: "Confirm the part number against your machine before ordering.",
        columns: paverColumns,
        rows: paverRubberRows,
      },
    ],
    images: photos(
      "Black rubber paver track pad",
      img.p0048,
      img.p0052,
      img.p0049,
      img.p0068,
      img.p0037,
      img.p0039,
      img.p0055,
      img.p0085,
      img.p0061,
      img.p0032,
      img.p0073,
    ),
  },
  {
    slug: "pu-paver-track-pad",
    name: "PU Paver Track Pad",
    categoryId: "paver-track-pads",
    summary: "Moulded PU track pads with a chevron tread, in yellow and red.",
    description: [
      "PU track pads for paver crawlers, moulded with a chevron tread and fixed from the underside.",
      "The catalogue lists this pad style for Wirtgen and Apollo machines in 230 mm to 350 mm sizes.",
    ],
    features: [
      "Protects paved surfaces that bare steel tracks would damage",
      "Chevron tread moulded into the pad face",
      "Pads are replaced on their own, without removing or changing the track shoes",
      "Compound chosen for the type of equipment",
    ],
    application: "Asphalt and concrete pavers.",
    applications: ["pavers"],
    material: "PU rubber. Ask us for the compound used on a specific part.",
    sizes: "230, 260, 300 and 350 mm pad lengths.",
    tables: [
      {
        title: "Paver fitment",
        note: "Confirm the part number against your machine before ordering.",
        columns: paverColumns,
        rows: paverPuBoltOnRows,
      },
    ],
    images: photos(
      "PU paver track pad",
      img.p0020,
      img.p0019,
      img.p0024,
      img.p0022,
      img.p0027,
      img.p0021,
      img.p0067,
      img.p0062,
    ),
  },
  {
    slug: "pu-four-hole-paver-track-pad",
    name: "PU Four-Hole Paver Track Pad",
    categoryId: "paver-track-pads",
    summary: "PU pads bonded to a steel plate, with four through-holes for bolting from the top.",
    description: [
      "A PU track pad bonded to a notched steel backing plate. Four recessed holes in the pad take the fixing bolts.",
      "The catalogue lists this pad style for Wirtgen SP1600 and SP850 pavers.",
    ],
    features: [
      "PU pad bonded to a steel backing plate",
      "Four recessed holes for bolting through the pad",
      "Protects paved surfaces that bare steel tracks would damage",
      "Pads are replaced on their own, without removing or changing the track shoes",
    ],
    application: "Concrete pavers.",
    applications: ["pavers"],
    material: "PU rubber bonded to steel. Ask us for the compound used on a specific part.",
    sizes: "300 and 500 mm pad lengths.",
    tables: [
      {
        title: "Paver fitment",
        note: "Confirm the part number against your machine before ordering.",
        columns: paverColumns,
        rows: paverPuFourHoleRows,
      },
    ],
    images: photos(
      "PU four-hole paver track pad on a steel plate",
      img.p0026,
      img.p0028,
      img.p0023,
      img.p0025,
      img.p0029,
      img.p0031,
    ),
  },
  {
    slug: "plate-type-vibrating-roller-pad",
    name: "Plate-Type Vibrating Roller Pad",
    categoryId: "roller-pads",
    summary: "Rubber bonded between steel mounting plates, for roller and compactor drums.",
    description: [
      rollerIntro,
      "Plate-type pads have a rubber body bonded between two steel plates with bolt holes. The catalogue lists them for Dynapac, Ingersoll Rand, Volvo, Escort, Caterpillar, L&T, Case, Bitelli, Kent and ICE machines.",
    ],
    features: rollerFeatures,
    application: "Road rollers, soil compactors, vibratory pile hammers and breakers.",
    applications: ["rollers", "piling"],
    material: "Rubber bonded to steel plates. Hardness is chosen to suit the machine.",
    sizes: "Square plates from 155 × 155 mm to 180 × 180 mm, and round-top pads of 162–163 mm.",
    tables: [{ title: "Fitment and sizes", columns: rollerColumns, rows: rollerPlateRows }],
    images: photos(
      "Plate-type vibrating roller pad",
      img.p0077,
      img.p0033,
      img.p0034,
      img.p0056,
      img.p0036,
      img.p0076,
      img.p0041,
      img.p0038,
      img.p0089,
      img.p0088,
    ),
  },
  {
    slug: "stud-type-vibrating-roller-pad",
    name: "Stud-Type Vibrating Roller Pad",
    categoryId: "roller-pads",
    summary: "Round roller pads with threaded studs or inserts, including baby roller sizes.",
    description: [
      rollerIntro,
      "Stud-type pads are round, with a threaded stud or insert on one or both faces. The catalogue lists them for Escort, Hamm, Ammann, ACE, Bomag, Greaves and CAT rollers.",
    ],
    features: rollerFeatures,
    application: "Road rollers, soil compactors and baby rollers.",
    applications: ["rollers"],
    material: "Rubber bonded to steel. Hardness is chosen to suit the machine.",
    sizes: "105 mm, 162–163 mm and 168 mm outside diameters with M16 or M20 threads.",
    tables: [{ title: "Fitment and sizes", columns: rollerColumns, rows: rollerStudRows }],
    images: photos(
      "Stud-type vibrating roller pad",
      img.p0075,
      img.p0074,
      img.p0064,
      img.p0065,
      img.p0087,
      img.p0047,
      img.p0066,
      img.p0063,
      img.p0086,
    ),
  },
  {
    slug: "block-type-vibrating-roller-pad",
    name: "Block-Type Vibrating Roller Pad",
    categoryId: "roller-pads",
    summary: "Rectangular roller pad, part MVL953005, for Bomag and Greaves rollers.",
    description: [
      rollerIntro,
      "A rectangular rubber block with threaded fixings along its length, listed in the catalogue as part MVL953005.",
    ],
    features: rollerFeatures,
    application: "Road rollers and soil compactors.",
    applications: ["rollers"],
    material: "Rubber with threaded fixings. Hardness is chosen to suit the machine.",
    sizes: "306 × 100 × 80 mm.",
    tables: [{ title: "Fitment and size", columns: rollerColumns, rows: rollerBlockRows }],
    images: photos("Block-type vibrating roller pad", img.p0035, img.p0045),
  },
  {
    slug: "pile-hammer-vibrator-pad",
    name: "Pile Hammer Vibrator Pad",
    categoryId: "piling-mounts",
    summary: "Rubber-to-metal bonded vibrator pads for vibratory pile hammers.",
    description: [
      "Vibrator pads isolate the vibrating gearbox of a pile hammer from its suspension. The catalogue lists three parts for Allied, CAT, ICE, Atlas Copco, PVE, APE, Kent, Tempo and Stanley equipment.",
    ],
    features: [
      "Rubber bonded to steel mounting plates",
      "Tear- and wear-resistant rubber with an anti-ageing formula",
      "Bonded under pressure by high-temperature vulcanisation",
    ],
    application: "Vibratory pile hammers.",
    applications: ["piling"],
    material: "Rubber bonded to steel plates.",
    sizes: "180 × 180 × 100 mm, 220 × 220 × 101 mm and 482 × 290 × 350 mm.",
    tables: [
      {
        title: "Fitment and sizes",
        columns: rollerColumns,
        rows: [
          [
            "MVL951041",
            "Allied / CAT / ICE / Atlas Copco",
            "9700, HD6, 44/416, 3376100730, 269905578",
            "Length 180 mm · Width 180 mm · Height 100 mm · Hole centre 140 mm",
          ],
          [
            "MVL951042",
            "PVE / APE / ICE",
            "105M, 55NF, ICE4416, 420, 423, 815, 817",
            "Length 482 mm · Width 290 mm · Height 350 mm",
          ],
          [
            "MVL951043",
            "Allied / Kent / Tempo / Stanley",
            "HC30, KHP220, RS166A, HS-11000",
            "Length 220 mm · Width 220 mm · Height 101 mm · Hole centre 190 mm",
          ],
        ],
      },
    ],
    images: photos(
      "Square-plate rubber-to-metal bonded vibrator pad",
      img.p0084,
      img.p0059,
      img.p0058,
    ),
    imageNote:
      "Photographs show the square-plate mount style from the Movil Rubtech range. Ask us for a photo of a specific part number.",
  },
  {
    slug: "crusher-mount",
    name: "Crusher Mount",
    categoryId: "crusher-mounts",
    summary: "Shock mounts with a rubber section vulcanised to steel plates.",
    description: [
      "Crusher mounts consist of a rubber section vulcanised to a metal plate, or of simply moulded rubber components. A shock mount reduces the shock passed to the surrounding structure through relatively high deflections in the rubber.",
      "The catalogue gives bumpers on commercial vehicles, crane buffers and crusher machines as examples of shock-mounting applications.",
    ],
    features: [
      "Rubber section vulcanised to steel mounting plates",
      "Reduces shock transmitted to the supporting structure",
      "Relatively high deflection in the rubber",
      "Square-plate sizes from 165 mm to 240 mm, with an optional M30 centre bolt on MVL951032-1",
    ],
    application: "Cone crushers, jaw crushers, vibrating screens and stone crushers.",
    applications: ["crushers"],
    material: "Rubber vulcanised to metal plates.",
    sizes: "165 × 165 × 60 mm up to 240 × 240 × 150 mm.",
    tables: [
      {
        title: "Plate-type crusher mounts",
        columns: ["Part no.", "Size"],
        rows: [
          ["MVL951031", "Length 165 mm · Width 165 mm · Height 60 mm · Hole centre 135 mm"],
          ["MVL951032", "Length 180 mm · Width 180 mm · Height 120 mm · Hole centre 150 mm"],
          [
            "MVL951032-1",
            "Length 180 mm · Width 180 mm · Height 120 mm · Hole centre 150 mm · Centre bolt M30",
          ],
          ["MVL951038", "Length 200 mm · Width 200 mm · Height 80 mm · Hole centre 170 mm"],
          ["MVL951033", "Length 240 mm · Width 240 mm · Height 150 mm · Hole centre 180 mm"],
        ],
      },
      {
        title: "Moulded rubber crusher parts",
        columns: ["Part no.", "Size"],
        rows: [
          ["MVL952043", "Length 292 mm · Width 72 mm & 81 mm · Height 33 mm"],
          ["MVL952042", "Length 492 mm · Width 75 mm & 85 mm"],
        ],
      },
    ],
    images: photos(
      "Crusher mount with convoluted rubber between steel plates",
      img.p0043,
      img.p0040,
      img.p0044,
      img.p0046,
      img.p0042,
    ),
  },
  {
    slug: "cylindrical-crusher-mount",
    name: "Cylindrical Crusher Mount",
    categoryId: "crusher-mounts",
    summary: "Round crusher mount, part MVL951035, with threaded steel end fixings.",
    description: [
      "A cylindrical rubber mount with a steel end plate carrying a centre thread and four smaller threads, listed in the catalogue as part MVL951035.",
      "Like the plate-type mounts, it reduces the shock passed from the crusher to its supporting structure.",
    ],
    features: [
      "Cylindrical rubber body bonded to steel",
      "M16 centre thread, with four M12 threads on one side",
      "Reduces shock transmitted to the supporting structure",
    ],
    application: "Cone crushers, jaw crushers, vibrating screens and stone crushers.",
    applications: ["crushers"],
    material: "Rubber bonded to steel.",
    sizes: "124 mm outside diameter × 142 mm height.",
    tables: [
      {
        title: "Size",
        columns: ["Part no.", "Size"],
        rows: [
          [
            "MVL951035",
            "OD 124 mm · Height 142 mm · Centre nut M16 thread · One side 4 nut M12 thread",
          ],
        ],
      },
    ],
    images: photos("Cylindrical crusher mount", img.p0079, img.p0078),
  },
  {
    slug: "cushyfoot-mount",
    name: "Cushyfoot Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Machine-foot mounts for engines, marine sets, compressors and gensets.",
    description: [
      "Cushyfoot mounts are available in a variety of sizes and styles, to suit both heavy-duty machinery and lighter precision applications. Different machine-foot designs can be offered, with or without rebound control, and with a variety of fitment configurations.",
      "They are designed for both static and mobile applications. Some machine feet offer different stiffness in the three main directions of loading, which gives good vibration isolation while limiting movement in other planes.",
    ],
    features: [
      "For static and mobile applications",
      "Available with or without rebound control",
      "Different stiffness in the three main directions of loading",
      "Several fitment and installation configurations",
    ],
    application: "Engine mounts, marine mounts, compressor mounts and genset mounts.",
    applications: ["engines"],
    sizes:
      "Two catalogue parts, MVL95131 and MVL95132. Dimension drawings are shown in the photo gallery.",
    tables: [
      {
        title: "Catalogue parts",
        columns: ["Part no.", "Dimensions"],
        rows: [
          ["MVL95131", "See dimension drawing"],
          ["MVL95132", "See dimension drawing"],
        ],
      },
    ],
    images: [
      { src: img.cushyfoot_mount, alt: "Catalogue picture of a cushyfoot mount" },
      { src: img.cushyfoot_mount_drawing_1, alt: "Dimension drawing of cushyfoot mount MVL95131" },
      { src: img.cushyfoot_mount_drawing_2, alt: "Dimension drawing of cushyfoot mount MVL95132" },
    ],
    imageNote: catalogueImageNote,
  },
  {
    slug: "sandwich-mount",
    name: "Sandwich Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Rectangular mounts with rubber placed between two metal plates.",
    description: [
      "Sandwich mounts, also known as rectangular mounts, consist of rubber placed between two metal plates. They can be made in various sizes and styles, with mounting holes, stud fastenings and sometimes multiple metal interleaves.",
      "A range is typically kept in stock, and custom mounts can be designed and developed when the part you need is not readily available.",
    ],
    features: [
      "Different stiffness in the three directions of loading",
      "Simple construction that suits a wide range of applications",
      "Mounting holes, stud fastenings or multiple metal interleaves",
      "Custom sizes designed and developed on request",
    ],
    application: "Engine mounts, screen and conveyor mounts, and springs for vibratory equipment.",
    applications: ["engines", "crushers"],
    material: "Rubber between two metal plates.",
    sizes: "Three catalogue parts: MVL95121, MVL95122 and MVL95123.",
    tables: [
      {
        title: "Catalogue parts",
        columns: ["Part no.", "Dimensions"],
        rows: [
          ["MVL95121", CONTACT_FOR_SPECS],
          ["MVL95122", CONTACT_FOR_SPECS],
          ["MVL95123", CONTACT_FOR_SPECS],
        ],
      },
    ],
    images: [
      {
        src: img.sandwich_mount,
        alt: "Catalogue picture of a sandwich mount with two steel plates",
      },
      {
        src: img.sandwich_mount_stud,
        alt: "Catalogue picture of a sandwich mount with a stud fastening",
      },
    ],
    imageNote: catalogueImageNote,
  },
  {
    slug: "foot-mount",
    name: "Foot Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Domed foot mounts with a two-hole base, in two catalogue sizes.",
    description: [
      "A domed anti-vibration foot mount with a two-hole base plate and a central threaded fixing. The catalogue lists two sizes with full dimensions.",
    ],
    features: [
      "Two-hole base plate for fixing to the floor or frame",
      "Central M12 or M16 threaded fixing",
      "Two catalogue sizes with documented dimensions",
    ],
    application: "Machinery that needs vibration isolation at its mounting feet.",
    applications: ["engines", "hvac"],
    sizes: "Two sizes: 160 × 105 mm and 195 × 124 mm base, 36 mm and 44 mm high.",
    tables: [
      {
        title: "Dimensions (mm)",
        note: "Dimension letters refer to the drawing in the photo gallery.",
        columns: ["Part no.", "H", "L", "W", "D", "ØA", "ØM", "ØK", "T"],
        rows: [
          ["MVL95813", "36", "160", "105", "130", "68", "M12", "12.5", "3"],
          ["MVL95814", "44", "195", "124", "156", "105", "M16", "14 × 27 slot", "3"],
        ],
      },
    ],
    images: [
      { src: img.foot_mount, alt: "Catalogue picture of a domed foot mount" },
      { src: img.foot_mount_drawing, alt: "Dimension drawing of the foot mount" },
    ],
    imageNote: catalogueImageNote,
  },
  {
    slug: "u-shear-mount",
    name: "U Shear Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Light-duty mounts loaded in shear, allowing relatively high movement.",
    description: [
      "U shear mounts are used for light applications that need relatively high movement, for example protecting electronic equipment or in transit cases. U type and hole type designs are available.",
      "They can be loaded in any of the three planes, but are generally loaded vertically so that the rubber works in shear and allows relatively high deflections.",
    ],
    features: [
      "Can be loaded in any of the three planes",
      "Rubber loaded in shear for relatively high deflection",
      "U type and hole type designs",
      "Custom mounts designed and developed on request",
    ],
    application: "Pumps and fans on stationary equipment, electronic equipment and transit cases.",
    applications: ["hvac"],
    sizes: "Two catalogue sizes, rated 95 kg and 205 kg.",
    tables: [
      {
        title: "Dimensions (mm), load and deflection",
        note: "Dimension letters refer to the drawing in the photo gallery.",
        columns: ["Part no.", "A", "B", "C", "D", "E", "F", "G", "H", "Load", "Deflection"],
        rows: [
          [
            "MVL95213",
            "80",
            "50",
            "84",
            "50",
            "62",
            "32",
            "13 mm slot",
            "13 mm slot",
            "95 kg",
            "4.5 mm",
          ],
          [
            "MVL95214",
            "90",
            "64",
            "108",
            "77",
            "90",
            "39",
            "16 mm slot",
            "16 mm slot",
            "205 kg",
            "4 mm",
          ],
        ],
      },
    ],
    images: [
      { src: img.u_shear_mount, alt: "Catalogue picture of a U shear mount" },
      { src: img.u_shear_mount_hole_type, alt: "Catalogue picture of a hole type U shear mount" },
      { src: img.u_shear_mount_drawing, alt: "Dimension drawing of the U shear mount" },
    ],
    imageNote: catalogueImageNote,
  },
  {
    slug: "combi-mount",
    name: "Combi Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Isolation mounts for static equipment, in six catalogue sizes.",
    description: [
      "Combi mounts reduce unwanted vibration and noise. The range comes in different sizes and rubber hardnesses to suit each application, and many are held in stock.",
      "Their design allows relatively high static deflections, which gives isolation against low disturbing frequencies. A bespoke mount can be designed in house when the part you need is not in the range.",
    ],
    features: [
      "Reduces vibration transmission in static applications",
      "Relatively high static deflection for low disturbing frequencies",
      "Different sizes and rubber hardnesses",
      "Bespoke designs developed in house",
    ],
    application: "Fans, heating and ventilation equipment and air-conditioning units.",
    applications: ["hvac"],
    sizes: "Six sizes from 98 × 60 mm to 165 × 110 mm base.",
    tables: [
      {
        title: "Dimensions (mm)",
        note: "Dimension letters refer to the drawing in the photo gallery.",
        columns: ["Part no.", "H", "L", "W", "D", "A", "M", "K", "T"],
        rows: [
          ["MVL95412", "34", "98", "60", "76", "45", "M8 / M10", "7", "5"],
          ["MVL95412/1", "45", "98", "60", "76", "45", "M10", "8.5", "5"],
          ["MVL95413", "48", "140", "85", "104", "61", "M12", "14", "6"],
          ["MVL95413/1", "73", "140", "85", "104", "61", "M12", "14", "6"],
          ["MVL95414", "45", "165", "110", "127", "100", "M12", "14", "6"],
          ["MVL95414/1", "75", "165", "110", "127", "100", "M12", "14", "6"],
        ],
      },
    ],
    images: [
      { src: img.combi_mount, alt: "Catalogue picture of combi mount MVL95413" },
      { src: img.combi_mount_small, alt: "Catalogue picture of combi mount MVL95412" },
      { src: img.combi_mount_drawing, alt: "Dimension drawing of the combi mount" },
    ],
    imageNote: catalogueImageNote,
  },
  {
    slug: "o-mount",
    name: "O Mount",
    categoryId: "anti-vibration-mounts",
    summary: "Cylindrical mounts in fifteen sizes and five stiffness grades.",
    description: [
      "Cylindrical anti-vibration mounts offered in many types and sizes to solve most vibration isolation requirements. Five fixing types are shown in the catalogue, and five stiffness grades are identified by colour.",
      "To select a mount: divide the equipment weight by the number of mounting points to get the load per mount; find the lowest disturbing frequency; read the required deflection for your isolation level from the isolation table (80% is recommended); then choose a mount with that load and deflection.",
    ],
    features: [
      "Fifteen sizes from 20 × 25 mm to 115 × 100 mm (outside diameter × height)",
      "Five stiffness grades: A blue, B white, C green, D yellow, E red, in increasing stiffness",
      "Five fixing types with bolt and nut threads from M6 to M16",
      "Application engineers available for advice and for testing and trialling products",
    ],
    application: "General vibration isolation of machinery and equipment.",
    applications: ["engines", "hvac"],
    sizes: "20 × 25 mm to 115 × 100 mm, threads M6 to M16.",
    tables: [
      {
        title: "Sizes and ratings",
        note: "Where a size has several grades, loads are listed in grade order.",
        columns: [
          "Size OD × height (mm)",
          "Grade",
          "Max compressive load (kg)",
          "Static deflection (mm)",
          "Thread",
        ],
        rows: oMountRows,
      },
      {
        title: "Isolation table: deflection needed (mm)",
        columns: ["Disturbing frequency (rpm)", "50% isolation", "70% isolation", "80% isolation"],
        rows: isolationRows,
      },
    ],
    images: [{ src: img.o_mount_types, alt: "Catalogue diagram of the five O mount fixing types" }],
    imageNote: catalogueImageNote,
  },
  {
    slug: "paver-trolley-solid-tyre",
    name: "Paver & Trolley Solid Tyre",
    categoryId: "solid-tyres",
    summary: "Hub-type solid tyres with a U type lug pattern, in four sizes.",
    description: [
      "Movil Rubtech offers a range of solid tyres for construction equipment and material handling. The tyres are moulded from natural rubber compounds and made to the latest construction guidelines, with a tread pattern designed for the equipment they fit.",
      "Paver tyres are used on road construction equipment such as paver finishers and curb pavers, and suit sensor, semi-sensor and mechanical pavers.",
    ],
    features: [
      "Moulded from natural rubber compounds",
      "U type lug tread pattern",
      "Hub-type solid construction",
      "Suits sensor, semi-sensor and mechanical pavers",
    ],
    application: "Paver finishers, curb pavers and trolleys.",
    applications: ["pavers", "handling"],
    material: "Natural rubber compounds.",
    sizes: "22 × 16 × 12, 22 × 16 × 7, 18 × 12 × 6 and 16 × 11 × 4.",
    tables: [
      {
        title: "Sizes and load index",
        columns: ["Size", "Load index (kg)", "Tread type", "Section width (inch)", "OD (inch)"],
        rows: [
          ["22 × 16 × 12", "3300", "U type lug pattern", "12", "22"],
          ["22 × 16 × 7", "2350", "U type lug pattern", "7", "22"],
          ["16 × 11 × 4", "1150", "U type lug pattern", "4", "16"],
          ["18 × 12 × 6", "2300", "U type lug pattern", "6", "18"],
        ],
      },
    ],
    images: [
      { src: img.solid_tyre_22x16x12, alt: "Catalogue picture of a 22 × 16 × 12 solid paver tyre" },
      { src: img.solid_tyre_22x16x7, alt: "Catalogue picture of a 22 × 16 × 7 solid paver tyre" },
      { src: img.solid_tyre_18x12x6, alt: "Catalogue picture of an 18 × 12 × 6 solid tyre" },
      { src: img.solid_tyre_hub, alt: "Catalogue picture of a hub-type solid tyre" },
    ],
    imageNote: catalogueImageNote,
  },
];

export const officePhoto = img.p0091;

/** Photographs of moulded parts shown where the site talks about custom rubber-to-metal work. */
export const customPartPhotos: ProductImage[] = [
  { src: img.p0071, alt: "Moulded black rubber bar" },
  { src: img.p0057, alt: "Underside of a moulded rubber pad with a steel insert" },
];

export const productNames = catalog.map((product) => product.name);

export function categoryById(id: CategoryId): Category {
  const category = categories.find((item) => item.id === id);
  if (!category) throw new Error(`Unknown category ${id}`);
  return category;
}

export function productBySlug(slug: string): CatalogProduct | undefined {
  return catalog.find((product) => product.slug === slug);
}

/** Products from the same category first, then the rest of the catalogue, never the product itself. */
export function relatedProducts(product: CatalogProduct, limit = 3): CatalogProduct[] {
  const others = catalog.filter((item) => item.slug !== product.slug);
  const same = others.filter((item) => item.categoryId === product.categoryId);
  const shared = others.filter(
    (item) =>
      item.categoryId !== product.categoryId &&
      item.applications.some((application) => product.applications.includes(application)),
  );
  const rest = others.filter((item) => !same.includes(item) && !shared.includes(item));
  return [...same, ...shared, ...rest].slice(0, limit);
}

export type CatalogFilter = {
  q?: string;
  category?: string;
  application?: string;
  industry?: string;
  sort?: string;
};

export function filterCatalog(filter: CatalogFilter): CatalogProduct[] {
  const query = filter.q?.trim().toLowerCase() ?? "";
  const industry = filter.industry
    ? industryGroups.find((group) => group.id === filter.industry)
    : undefined;
  const result = catalog.filter((product) => {
    if (filter.industry) {
      if (!industry) return false;
      if (!product.applications.some((id) => industry.equipment.includes(id))) return false;
    }
    if (filter.category && product.categoryId !== filter.category) return false;
    if (filter.application && !product.applications.some((id) => id === filter.application)) {
      return false;
    }
    if (!query) return true;
    const haystack = [
      product.name,
      product.summary,
      product.application,
      categoryById(product.categoryId).name,
      ...product.tables.flatMap((table) => table.rows.flat()),
    ]
      .join(" ")
      .toLowerCase();
    return query.split(/\s+/).every((word) => haystack.includes(word));
  });
  if (filter.sort === "name-asc") return [...result].sort((a, b) => a.name.localeCompare(b.name));
  if (filter.sort === "name-desc") return [...result].sort((a, b) => b.name.localeCompare(a.name));
  return result;
}
