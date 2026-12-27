// Fitment data transcribed from the Movil Rubtech product catalogue. Part numbers are as printed.
// [make, part no., model no., size, type] with type B = bolt-on, C = clip-on.
type Row = [make: string, part: string, model: string, size: string, type: "B" | "C"];

const excavator: Row[] = [
  ["Tata Hitachi", "MVL952536/1", "ZAXIS 23U", "250 mm", "B"],
  ["Tata Hitachi", "MVL952536/2", "TMX 20 / EX 30", "280 mm", "B"],
  ["Tata Hitachi", "MVL952536", "ZAXIS 33U", "300 mm", "B"],
  ["Tata Hitachi", "MVL952566", "EX-70", "450 mm", "B"],
  ["Tata Hitachi", "MVL952566", "EX-70", "450 mm", "C"],
  ["Tata Hitachi", "MVL952517", "EX-130 / ZAXIS 140 H / EX-200", "500 mm", "C"],
  [
    "Tata Hitachi",
    "MVL952569",
    "EX-215 / EX-210 / ZX220LC / ZAXIS 370LCH / ZAXIS 400 MTH",
    "600 mm",
    "C",
  ],
  ["Tata Hitachi", "MVL952552", "ZAXIS 470 H", "750 mm", "C"],
  ["Hyundai", "MVL952536", "R30Z-9AK", "300 mm", "B"],
  ["Hyundai", "MVL952566", "R85A", "450 mm", "B"],
  ["Hyundai", "MVL952566", "R85A", "450 mm", "C"],
  ["Hyundai", "MVL952517 / MVL592569", "HX140 / R140", "500 mm / 600 mm", "C"],
  ["Hyundai", "MVL952517 / MVL592569", "HX130 / R130", "500 mm / 600 mm", "C"],
  [
    "Hyundai",
    "MVL592569",
    "R210 / R215 / R220 / R230 / R340 / HX360 / HX380 / HX520 / HX150",
    "600 mm",
    "C",
  ],
  ["Hyundai", "MVL952551", "R245", "800 mm", "C"],
  ["Kobelco", "MVL952536", "SK30 / SK35", "300 mm", "B"],
  ["Kobelco", "MVL952517", "SK140 / SK145", "500 mm", "C"],
  ["Kobelco", "MVL952569", "SK220 / SK380 / SK520", "600 mm", "C"],
  ["Kobelco", "MVL952569/1 / MVL952551/1", "SK850", "650 mm / 750 mm", "C"],
  ["Sany", "MVL952536/1", "SY20U", "230 mm", "B"],
  ["Sany", "MVL952536", "SY27U / SY35C", "300 mm", "B"],
  ["Sany", "MVL952537", "SY60U", "400 mm", "B"],
  ["Sany", "MVL952566", "SY80C", "450 mm", "B"],
  ["Sany", "MVL952566", "SY80C", "450 mm", "C"],
  ["Sany", "MVL952517", "SY120C / SY140C", "500 mm", "C"],
  [
    "Sany",
    "MVL952569",
    "SY210C / SY215 / SY220C / SY225C / SY230C / SY240C / SY260C / SY365 / SY375C",
    "600 mm",
    "C",
  ],
  ["Kubota", "MVL952536/1", "U17-3", "230 mm", "B"],
  ["Kubota", "MVL952536", "U30", "300 mm", "B"],
  ["Kubota", "MVL952537", "U50", "400 mm", "B"],
  ["Komatsu", "MVL952566", "PC71", "450 mm", "B"],
  ["Komatsu", "MVL952517", "PC130", "500 mm", "C"],
  ["Komatsu", "MVL952569", "PC205 / PC210 / PC300 / PC350 / PC450 / PC500", "600 mm", "C"],
  ["Komatsu", "MVL952569", "PC800 / PC850", "610 mm", "C"],
  ["Komatsu", "MVL952552", "PC1250", "700 mm", "C"],
  ["Komatsu", "MVL952551", "PC2000", "810 mm", "C"],
  ["Volvo", "MVL952517", "EC120D", "500 mm", "C"],
  [
    "Volvo",
    "MVL952569",
    "EC550E / EC480D / EC380D / EC350D / EC250D / EC300D / EC200D / EC210 / EC140D",
    "600 mm",
    "C",
  ],
  ["Volvo", "MVL9569/1", "EC950E / EC750D", "650 mm", "C"],
  ["LiuGong", "MVL952536/1", "9017F ZTS", "230 mm", "B"],
  ["LiuGong", "MVL952536", "9035E", "300 mm", "B"],
  ["LiuGong", "MVL952517", "CLG906E", "400 mm", "B"],
  ["LiuGong", "MVL952566", "908E / 909ECR", "450 mm", "B"],
  ["LiuGong", "MVL952566", "908E / 909ECR", "450 mm", "C"],
  ["LiuGong", "MVL952517", "913E / 913FCR / 915E", "500 mm", "C"],
  ["LiuGong", "MVL952569", "920E / 922E / 922F", "600 mm", "C"],
  ["LiuGong", "MVL952552", "915E", "700 mm", "C"],
  ["LiuGong", "MVL952551", "922E", "800 mm", "C"],
  ["JCB", "MVL952536/1", "JCB 30PLUS", "250 mm", "B"],
  ["JCB", "MVL952536", "JCB 35Z / JCB 37C", "300 mm", "B"],
  ["JCB", "MVL952537", "JCB 50Z / JCB 55Z", "400 mm", "B"],
  ["JCB", "MVL952566", "JCB 8I", "450 mm", "C"],
  ["JCB", "MVL952517", "JCB 130 / JCB 145 / JCB 205LC / JCB 140", "500 mm", "C"],
  ["JCB", "MVL952569", "JCB 150 / JCB NXT 215LC / JCB NXT 225LC / JCB 220", "600 mm", "C"],
  ["CAT", "MVL952517", "320D / 323D / 326 / 330GC / 336", "600 mm", "C"],
  ["CAT", "MVL952552", "320DL", "700 mm", "C"],
];

export const excavatorFitmentColumns = ["Make", "Part no.", "Machine model", "Pad size"];

export function excavatorFitment(type: "B" | "C"): string[][] {
  return excavator
    .filter((row) => row[4] === type)
    .map(([make, part, model, size]) => [make, part, model, size]);
}

export const paverColumns = ["Part no.", "Make", "Machine model", "Pad size"];

export const paverRubberRows = [
  ["MVL952501", "Volvo / Bitelli / Titan", "Bitelli / Volvo / Dynapac – F181C", "300 mm"],
  ["MVL952505", "Vogele", "Vogele 1800 / 1800-3 / 2100 / 1400", "300 mm"],
  ["MVL952566", "Apollo / Sany / LiuGong", "AP1000 / SY60C / 908E", "450 mm"],
  ["MVL952531/1", "Vogele", "Vogele 1300", "260 mm"],
  ["MVL952531", "Bitelli", "BB651C / BB670C / BB671C etc.", "300 mm"],
  ["MVL952532", "Volvo", "Volvo P5320B", "300 mm"],
];

export const paverPuBoltOnRows = [
  ["MVL952510", "Wirtgen", "SP64 / SP500 / SP250", "300 mm"],
  ["MVL952526", "Apollo", "KP1200", "230 mm"],
  ["MVL952541", "Wirtgen", "W200 / 195 / TCM 1800 / 180 / 95 / 951", "260 mm"],
  ["MVL952555", "Wirtgen", "SP94", "350 mm"],
];

export const paverPuFourHoleRows = [
  ["MVL952539", "Wirtgen", "SP1600", "500 mm"],
  ["MVL952510", "Wirtgen", "SP850", "300 mm"],
];

export const rollerColumns = ["Part no.", "Make", "Machine model", "Size"];

export const rollerPlateRows = [
  [
    "MVL953001",
    "Dynapac",
    "CH25, CA15, CA30, CA35, CA4, CA152, CA182, CA250, CA25, CA300, CA302, CC20, CC21, CC30, CC41, CC50, CC142",
    "Length 175 mm · Width 175 mm · Height 75 mm · Hole centre 145 mm",
  ],
  [
    "MVL953001",
    "Ingersoll Rand / Volvo / Escort",
    "DD24, DD32, DD65, DD70, DD90, DD110, SD0, SD70, SD100, SD150, SD175",
    "Length 175 mm · Width 175 mm · Height 75 mm · Hole centre 145 mm",
  ],
  [
    "MVL953001",
    "Caterpillar",
    "CP533, CS533, CB543C, CP563, CAT531",
    "Length 175 mm · Width 175 mm · Height 75 mm · Hole centre 145 mm",
  ],
  [
    "MVL953002",
    "Ingersoll Rand / Volvo",
    "SD100C, SD100D, DD118, SD110DC",
    "Top circle 163 mm · Bottom plate 216 mm · Height 75 mm · Hole centre 180 mm",
  ],
  [
    "MVL953008",
    "L&T / Case",
    "L&T 752, L&T 491, L&T 990, 1190D, 405 etc.",
    "OD 162 mm · Bottom 213 mm · Hole centre 180 mm · Height 70 mm · Bolt M16",
  ],
  [
    "MVL953012",
    "Bitelli",
    "C-100, C120, DTV 100, 135, 154, 650",
    "Length 155 mm · Width 155 mm · Height 70 mm · Hole centre 127 mm",
  ],
  [
    "MVL953015",
    "Dynapac / Kent / ICE",
    "CA51, CA551, CA602, KHP65, 135, 18RF",
    "Length 180 mm · Width 180 mm · Height 100 mm · Hole centre 145 mm",
  ],
];

export const rollerStudRows = [
  [
    "MVL953003",
    "Escort / Hamm / Ammann / ACE",
    "2220, 2320, 2410SD, 2420, 2420-D, 2422DA, 2422DS-CE, 2520, 2520-D, 2620, 3010, 4010, 5011, DV6 Super, DV6.4, DV8 Super, DV8.4, HD120-130, HD70-75, HD85-2270872, HD90-110",
    "OD 163 mm · Bolt M20 · Nut 20 mm thread · Height 75 mm",
  ],
  [
    "MVL953004 (baby roller)",
    "Escort / Hamm",
    "2420SD, 2510SD, 3412HT, 3520HT, DV3, HD10-13, HD75",
    "OD 105 mm · Bolt M16 · Nut 16 mm thread · Height 55 mm",
  ],
  [
    "MVL953006",
    "Bomag / Greaves",
    "BW141, BW151, BW161, BW174, BW90, BW100, BW120, BW123",
    "OD 162 mm · Both-side bolt M20 · Height 75 mm",
  ],
  [
    "MVL953007 (baby roller)",
    "Bomag / Greaves",
    "BW 172, BW 172 AD, BW 172 D-2A, BW 172 PD, BW 172 PD-HG, BW 172 PDB",
    "OD 105 mm · Both-side bolt M16 · Height 55 mm",
  ],
  ["MVL953013", "CAT", "683E, CB334D", "OD 168 mm · Height 98 mm · Nut 20 mm thread"],
];

export const rollerBlockRows = [
  [
    "MVL953005",
    "Bomag / Greaves",
    "BW4AS-BW6, BW212A, BW212D, BW213, BW217, BW214, BW219",
    "Length 306 mm · Width 100 mm · Height 80 mm · Nut 16 mm thread",
  ],
];

export const isolationRows = [
  ["300", "30.00", "43.34", "59.97"],
  ["400", "16.90", "24.43", "33.82"],
  ["500", "10.81", "15.60", "21.61"],
  ["600", "7.50", "10.83", "15.00"],
  ["700", "5.52", "7.97", "11.02"],
  ["800", "4.22", "6.10", "8.44"],
  ["900", "3.33", "4.81", "6.66"],
  ["1000", "2.70", "3.90", "5.40"],
  ["1050", "2.45", "3.54", "4.90"],
  ["1100", "2.23", "3.22", "4.46"],
  ["1150", "2.04", "2.95", "4.08"],
  ["1200", "1.87", "2.70", "3.74"],
  ["1250", "1.73", "2.50", "3.46"],
  ["1300", "1.60", "2.30", "3.19"],
  ["1350", "1.48", "2.14", "2.96"],
  ["1400", "1.37", "1.99", "2.75"],
  ["1450", "1.28", "1.86", "2.57"],
  ["1500", "1.19", "1.73", "2.40"],
  ["1550", "1.12", "1.62", "2.24"],
  ["1600", "1.05", "1.52", "2.10"],
  ["1650", "0.99", "1.43", "1.98"],
  ["1700", "0.93", "1.34", "1.86"],
  ["1750", "0.88", "1.27", "1.76"],
  ["1800", "0.83", "1.20", "1.66"],
  ["1850", "0.76", "1.14", "1.57"],
  ["1900", "0.74", "1.08", "1.49"],
  ["1950", "0.71", "1.02", "1.42"],
  ["2000", "0.67", "0.97", "1.34"],
  ["2200", "0.55", "0.80", "1.11"],
  ["2400", "0.46", "0.67", "0.93"],
  ["2600", "0.40", "0.57", "0.80"],
  ["2800", "0.34", "0.49", "0.68"],
  ["3000", "0.30", "0.43", "0.60"],
];

export const oMountRows = [
  [
    "20 × 25",
    "A / B / C / D / E",
    "6.0 / 8.0 / 11 / 18 / 21",
    "3.0 / 3.0 / 3.0 / 4.0 / 3.0",
    "M6, M8",
  ],
  ["30 × 30", "A", "22", "3.0", "M8, M10"],
  ["40 × 30", "B", "60", "5.0", "M8, M10"],
  ["40 × 40", "A / B / C", "43 / 59 / 82", "6.0", "M10"],
  ["50 × 40", "A / B / C", "65 / 110 / 150", "5.0", "M10, M12"],
  ["50 × 50", "A", "106", "7.0", "M10, M12"],
  ["60 × 50", "A / B / C", "214 / 311 / 453", "8.0", "M10, M12"],
  ["60 × 60", "A / B / C", "110 / 150 / 200", "8.0", "M10, M12"],
  ["75 × 55", "A / B / C", "158 / 180 / 290", "6.0", "M12"],
  ["80 × 60", "A / B / C", "300 / 400 / 520", "8.0", "M12"],
  ["80 × 75", "A / B / C", "205 / 310 / 420", "10", "M12"],
  ["100 × 55", "A", "320", "6.0", "M12, M16"],
  ["100 × 75", "A / B / C", "280 / 390 / 520", "10", "M12, M16"],
  ["100 × 100", "A / B / C", "290 / 410 / 550", "12", "M14, M16"],
  ["115 × 100", "A / B / C", "380 / 540 / 720", "10", "M14, M16"],
];
