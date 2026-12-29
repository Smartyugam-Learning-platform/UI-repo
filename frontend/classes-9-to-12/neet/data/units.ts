import type { Question } from "../../../src/data/catalog";
import type { SeniorGrade } from "../../../src/curriculum/config";

export const subjects = ["Physics", "Chemistry", "Biology"] as const;
export type Subject = (typeof subjects)[number];
export type Unit = {
  id: string;
  grade: SeniorGrade;
  subject: Subject;
  chapter: string;
  title: string;
  concept: string;
  rule: string;
  questions: Question[];
};
const mcq = (
  q: string,
  choices: string[],
  answer: number,
  why: string,
): Question => ({ q, choices, answer, why });

// Original practice examples. No official syllabus mapping or past-paper attribution.
export const units: Unit[] = [
  {
    id: "current",
    grade: "10",
    subject: "Physics",
    chapter: "Electricity",
    title: "Current and voltage",
    concept:
      "The amount of charge passing a point each second is the current. Voltage describes energy transferred per unit charge.",
    rule: "I = Q / t",
    questions: [
      mcq(
        "12 C flows in 4 s. Find the current.",
        ["3 A", "8 A", "48 A"],
        0,
        "Divide 12 coulombs by 4 seconds.",
      ),
      mcq(
        "Which unit measures potential difference?",
        ["Ampere", "Volt", "Ohm"],
        1,
        "A volt equals one joule per coulomb.",
      ),
    ],
  },
  {
    id: "heat",
    grade: "10",
    subject: "Physics",
    chapter: "Electricity",
    title: "Electrical energy",
    concept:
      "Power measures how quickly a device transfers energy. For constant power, double the time transfers twice the energy.",
    rule: "E = P × t",
    questions: [
      mcq(
        "A 10 W lamp runs for 5 s. How much energy is transferred?",
        ["2 J", "15 J", "50 J"],
        2,
        "10 joules each second for 5 seconds gives 50 J.",
      ),
      mcq(
        "What is one watt?",
        ["1 J/s", "1 J·s", "1 C/s"],
        0,
        "Power is energy per unit time.",
      ),
    ],
  },
  {
    id: "acids",
    grade: "10",
    subject: "Chemistry",
    chapter: "Acids and bases",
    title: "Indicators",
    concept:
      "An indicator changes colour according to the acidity of a solution. Blue litmus turns red in acid.",
    rule: "At 25 °C, neutral water has pH 7.",
    questions: [
      mcq(
        "Which sample is acidic at 25 °C?",
        ["pH 9", "pH 4", "pH 7"],
        1,
        "pH 4 is below the neutral value of 7.",
      ),
      mcq(
        "What does blue litmus do in dilute acid?",
        ["Turns red", "Turns green", "Stays blue"],
        0,
        "Blue litmus turns red in an acid.",
      ),
    ],
  },
  {
    id: "salts",
    grade: "10",
    subject: "Chemistry",
    chapter: "Acids and bases",
    title: "Neutralisation",
    concept:
      "Hydrogen ions from an acid combine with hydroxide ions from an alkali to form water.",
    rule: "H⁺ + OH⁻ → H₂O",
    questions: [
      mcq(
        "Which salt forms when HCl reacts with NaOH?",
        ["NaOH", "NaCl", "KCl"],
        1,
        "Sodium and chloride remain as the salt ions.",
      ),
      mcq(
        "What forms when H⁺ combines with OH⁻?",
        ["Hydrogen", "Oxygen", "Water"],
        2,
        "The ions combine in a one-to-one ratio to form water.",
      ),
    ],
  },
  {
    id: "leaves",
    grade: "10",
    subject: "Biology",
    chapter: "Life processes",
    title: "Photosynthesis",
    concept:
      "Chlorophyll absorbs light. Plants use light energy to make carbohydrates from carbon dioxide and water.",
    rule: "Carbon dioxide + water → glucose + oxygen, using light",
    questions: [
      mcq(
        "Which gas supplies carbon for photosynthesis?",
        ["Oxygen", "Nitrogen", "Carbon dioxide"],
        2,
        "The carbon in sugars comes from carbon dioxide.",
      ),
      mcq(
        "Which pigment captures light for photosynthesis?",
        ["Chlorophyll", "Haemoglobin", "Melanin"],
        0,
        "Chlorophyll absorbs light in chloroplasts.",
      ),
    ],
  },
  {
    id: "vessels",
    grade: "10",
    subject: "Biology",
    chapter: "Life processes",
    title: "Transport in plants",
    concept:
      "Water and minerals move through xylem. Phloem carries sugars from producing regions to tissues that need them.",
    rule: "Xylem carries water. Phloem carries sugars.",
    questions: [
      mcq(
        "Which tissue carries water from roots to leaves?",
        ["Phloem", "Xylem", "Epidermis"],
        1,
        "Xylem vessels conduct water and minerals.",
      ),
      mcq(
        "Which substance is transported by phloem?",
        ["Sucrose", "Sand", "Chlorophyll"],
        0,
        "Phloem distributes sugars such as sucrose.",
      ),
    ],
  },
  {
    id: "motion",
    grade: "11",
    subject: "Physics",
    chapter: "Mechanics",
    title: "Uniform acceleration",
    concept:
      "With constant acceleration, velocity changes by equal amounts in equal times. The slope of a velocity–time graph gives acceleration.",
    rule: "v = u + at",
    questions: [
      mcq(
        "From rest, a body accelerates at 3 m/s² for 4 s. Find its speed.",
        ["7 m/s", "12 m/s", "24 m/s"],
        1,
        "Initial speed is zero. Multiply 3 by 4.",
      ),
      mcq(
        "What is the slope of a velocity–time graph?",
        ["Distance", "Momentum", "Acceleration"],
        2,
        "The slope is the rate of change of velocity.",
      ),
    ],
  },
  {
    id: "force",
    grade: "11",
    subject: "Physics",
    chapter: "Mechanics",
    title: "Net force",
    concept:
      "For constant mass, acceleration is proportional to the net force and inversely proportional to mass.",
    rule: "ΣF = ma",
    questions: [
      mcq(
        "A 6 N net force acts on 2 kg. Find the acceleration.",
        ["3 m/s²", "4 m/s²", "12 m/s²"],
        0,
        "Divide the net force by the mass.",
      ),
      mcq(
        "If mass doubles at fixed net force, acceleration becomes…",
        ["Double", "Half", "Unchanged"],
        1,
        "Acceleration varies inversely with mass.",
      ),
    ],
  },
  {
    id: "mole",
    grade: "11",
    subject: "Chemistry",
    chapter: "Stoichiometry",
    title: "Mole concept",
    concept:
      "Molar mass converts a measured sample mass into an amount of substance. Use matching units for both masses.",
    rule: "n = m / M",
    questions: [
      mcq(
        "How many moles are in 36 g of water if M = 18 g/mol?",
        ["0.5", "2", "18"],
        1,
        "36 divided by 18 gives 2 mol.",
      ),
      mcq(
        "Find the mass of 0.5 mol of CO₂ at 44 g/mol.",
        ["22 g", "44 g", "88 g"],
        0,
        "Multiply amount by molar mass.",
      ),
    ],
  },
  {
    id: "ratios",
    grade: "11",
    subject: "Chemistry",
    chapter: "Stoichiometry",
    title: "Reaction ratios",
    concept:
      "Balanced coefficients give the relative numbers of reacting molecules and the corresponding mole ratios.",
    rule: "2H₂ + O₂ → 2H₂O",
    questions: [
      mcq(
        "For 4 mol of H₂ reacting fully to make water, how much O₂ is needed?",
        ["1 mol", "4 mol", "2 mol"],
        2,
        "Two moles of hydrogen react with one mole of oxygen.",
      ),
      mcq(
        "How much water forms from 3 mol O₂ with excess H₂?",
        ["6 mol", "3 mol", "1.5 mol"],
        0,
        "Each mole of oxygen produces two moles of water.",
      ),
    ],
  },
  {
    id: "organelles",
    grade: "11",
    subject: "Biology",
    chapter: "Cell biology",
    title: "Cell organelles",
    concept:
      "Membrane-bound compartments separate processes in eukaryotic cells. Mitochondria support aerobic ATP production. Ribosomes assemble proteins.",
    rule: "Ribosomes translate mRNA into polypeptides.",
    questions: [
      mcq(
        "Where does translation take place?",
        ["Lysosome", "Ribosome", "Golgi apparatus"],
        1,
        "Ribosomes read mRNA to assemble polypeptides.",
      ),
      mcq(
        "Which organelle contains cristae?",
        ["Mitochondrion", "Nucleus", "Vacuole"],
        0,
        "Cristae are folds of the inner mitochondrial membrane.",
      ),
    ],
  },
  {
    id: "division",
    grade: "11",
    subject: "Biology",
    chapter: "Cell biology",
    title: "Cell cycle",
    concept:
      "DNA replication occurs during S phase before mitosis. During anaphase, separated sister chromatids move towards opposite poles.",
    rule: "Interphase proceeds from G₁ to S to G₂.",
    questions: [
      mcq(
        "During which phase is nuclear DNA replicated?",
        ["G₁", "G₂", "S"],
        2,
        "S phase is the synthesis phase.",
      ),
      mcq(
        "When do sister chromatids separate in mitosis?",
        ["Anaphase", "Prophase", "Metaphase"],
        0,
        "Separation defines the start of anaphase.",
      ),
    ],
  },
  {
    id: "potential",
    grade: "12",
    subject: "Physics",
    chapter: "Electrostatics",
    title: "Electric potential",
    concept:
      "A potential difference is the change in electric potential energy per unit charge. Its sign depends on both energy change and charge.",
    rule: "ΔV = ΔU / q",
    questions: [
      mcq(
        "A +2 C charge gains 8 J of potential energy. Find ΔV.",
        ["16 V", "4 V", "6 V"],
        1,
        "Divide the energy change by charge.",
      ),
      mcq(
        "A +3 C charge moves through a rise of 5 V. Find ΔU.",
        ["15 J", "8 J", "2 J"],
        0,
        "ΔU equals charge times potential difference.",
      ),
    ],
  },
  {
    id: "capacitor",
    grade: "12",
    subject: "Physics",
    chapter: "Electrostatics",
    title: "Capacitance",
    concept:
      "A capacitor stores separated charge. For a fixed geometry and dielectric the stored charge is proportional to the voltage.",
    rule: "C = Q / V",
    questions: [
      mcq(
        "A 2 μF capacitor is charged to 5 V. Find Q.",
        ["2.5 μC", "7 μC", "10 μC"],
        2,
        "Multiply capacitance by voltage.",
      ),
      mcq(
        "A capacitor stores 12 μC at 3 V. Find C.",
        ["4 μF", "9 μF", "36 μF"],
        0,
        "Divide charge by voltage.",
      ),
    ],
  },
  {
    id: "solutions",
    grade: "12",
    subject: "Chemistry",
    chapter: "Solutions",
    title: "Molarity",
    concept:
      "Molarity measures moles of solute per litre of solution. Use the final solution volume.",
    rule: "M = n / V (L)",
    questions: [
      mcq(
        "Find molarity for 0.5 mol in 250 mL of solution.",
        ["0.125 M", "2 M", "5 M"],
        1,
        "250 mL is 0.25 L. Divide 0.5 by 0.25.",
      ),
      mcq(
        "How much solute is in 2 L of a 0.3 M solution?",
        ["0.15 mol", "0.3 mol", "0.6 mol"],
        2,
        "Multiply 0.3 mol/L by 2 L.",
      ),
    ],
  },
  {
    id: "dilution",
    grade: "12",
    subject: "Chemistry",
    chapter: "Solutions",
    title: "Dilution",
    concept:
      "Adding solvent changes the concentration while the amount of solute remains constant if no reaction occurs.",
    rule: "M₁V₁ = M₂V₂",
    questions: [
      mcq(
        "100 mL of 2 M solution is diluted to 400 mL. Find the new molarity.",
        ["0.5 M", "1 M", "8 M"],
        0,
        "The volume quadruples so concentration is quartered.",
      ),
      mcq(
        "Which quantity stays fixed when only water is added to a salt solution?",
        ["Volume", "Moles of salt", "Molarity"],
        1,
        "Water adds solvent without changing the amount of salt.",
      ),
    ],
  },
  {
    id: "genetics",
    grade: "12",
    subject: "Biology",
    chapter: "Genetics",
    title: "Monohybrid crosses",
    concept:
      "In a single-gene cross each parent contributes one allele. Two heterozygotes produce three genotype categories.",
    rule: "Aa × Aa → 1 AA : 2 Aa : 1 aa",
    questions: [
      mcq(
        "What fraction of Aa × Aa offspring is expected to be aa?",
        ["1/2", "1/4", "3/4"],
        1,
        "Each parent has a 1/2 chance of contributing a.",
      ),
      mcq(
        "In Aa × aa, what fraction is expected to be heterozygous?",
        ["1/2", "1/4", "1"],
        0,
        "The first parent passes A half the time. The other always passes a.",
      ),
    ],
  },
  {
    id: "dna",
    grade: "12",
    subject: "Biology",
    chapter: "Genetics",
    title: "DNA complementarity",
    concept:
      "In double-stranded DNA, adenine pairs with thymine and guanine pairs with cytosine. Complementary strands run in opposite directions.",
    rule: "A = T and G = C across both strands",
    questions: [
      mcq(
        "Double-stranded DNA contains 30% A. What percentage is G?",
        ["30%", "40%", "20%"],
        2,
        "A and T total 60%. G and C divide the other 40% equally.",
      ),
      mcq(
        "Which base pairs with cytosine in DNA?",
        ["Guanine", "Thymine", "Adenine"],
        0,
        "Guanine and cytosine pair via three hydrogen bonds.",
      ),
    ],
  },
];

export type PastQuestion = {
  year: number;
  source: string;
  unitId: string;
  question: Question;
};
export const previousPapers: PastQuestion[] = [];
