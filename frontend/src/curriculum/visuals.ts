export const dialogue = [
  ["Inside a seed", "The seed coat protects a small embryo and a food supply."],
  [
    "Water enters",
    "Water enters the seed. The embryo resumes growth as enzymes become active.",
  ],
  [
    "Energy for growth",
    "A germinating seed uses stored food. Oxygen supports respiration.",
  ],
  [
    "The first root",
    "The radicle emerges first. It anchors the seedling and takes up water.",
  ],
  [
    "The first leaves",
    "The shoot grows upward. As leaves open, photosynthesis supplies sugars.",
  ],
  [
    "A flowering plant",
    "A mature plant produces flowers. After fertilisation, seeds develop and the cycle can begin again.",
  ],
];
export const labs = [
  "Plant growth",
  "Planet orbit",
  "Water cycle",
  "Counting seeds",
  "Shape matching",
  "Alphabet sounds",
];
export const scholarLabs = [
  "Plant growth",
  "Electric circuit",
  "Linear graph",
  "Planet orbit",
  "Water cycle",
  "Plant cell",
  "Geometry",
];

export function labSummary(mode: string, v: number, childText?: string) {
  const summaries: Record<string, string> = {
    "Plant growth": childText ?? dialogue[Math.min(v, 5)][1],
    "Electric circuit":
      "At 6 V and " +
      v +
      " Ω, the current is " +
      (6 / v).toFixed(2) +
      " A. Increasing resistance reduces current.",
    "Linear graph":
      "The slope is " +
      (v - 5) +
      ". Each unit step in x changes y by this amount.",
    "Planet orbit": "The planet has completed " + v * 10 + "% of one orbit.",
    "Water cycle": [
      "Sunlight warms water, turning some into vapour.",
      "Cooling vapour gathers into cloud droplets.",
      "Droplets fall as rain.",
      "Water collects in lakes and rivers.",
    ][v % 4],
    "Counting seeds":
      "There " + (v === 1 ? "is one seed." : "are " + v + " seeds."),
  };
  return summaries[mode];
}

export const figures = ["Circle", "Triangle", "Square"];
export const abc = ["Apple", "Book", "Cat", "Duck", "Egg", "Fish"];
export const parts = [
  ["Cell wall", "A rigid outer layer that supports the cell."],
  ["Nucleus", "Contains genetic information and helps direct cell activities."],
  ["Chloroplast", "Uses light energy to make sugars during photosynthesis."],
  ["Vacuole", "Stores cell sap and helps keep the cell firm."],
];
