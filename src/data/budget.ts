export interface BudgetYear {
  year: string;
  publicSafety: number;
  transport: number;
  utilities: number;
  parks: number;
  health: number;
  housing: number;
  admin: number;
  debtService: number;
  total: number;
  perResident: number;
  yearOverYearChange: number; // percentage
}

/** Figures in millions of dollars unless noted. perResident in dollars. */
export const budgetByYear: BudgetYear[] = [
  { year: "FY2021-22", publicSafety: 718, transport: 488, utilities: 582, parks: 178, health: 231, housing: 184, admin: 146, debtService: 112, total: 2639, perResident: 2282, yearOverYearChange: 3.1 },
  { year: "FY2022-23", publicSafety: 742, transport: 512, utilities: 604, parks: 186, health: 244, housing: 198, admin: 152, debtService: 118, total: 2756, perResident: 2366, yearOverYearChange: 4.4 },
  { year: "FY2023-24", publicSafety: 768, transport: 548, utilities: 631, parks: 194, health: 259, housing: 221, admin: 158, debtService: 122, total: 2901, perResident: 2462, yearOverYearChange: 5.3 },
  { year: "FY2024-25", publicSafety: 795, transport: 586, utilities: 662, parks: 205, health: 271, housing: 248, admin: 163, debtService: 128, total: 3058, perResident: 2570, yearOverYearChange: 5.4 },
  { year: "FY2025-26", publicSafety: 818, transport: 621, utilities: 688, parks: 216, health: 284, housing: 266, admin: 169, debtService: 132, total: 3194, perResident: 2668, yearOverYearChange: 4.4 },
  { year: "FY2026-27", publicSafety: 842, transport: 694, utilities: 712, parks: 228, health: 301, housing: 289, admin: 174, debtService: 138, total: 3378, perResident: 2780, yearOverYearChange: 5.8 },
];

export const budgetHeadline = {
  totalBudget: "$3.24b",
  perResident: "$2,780",
  capitalProjects: "$614m",
  fiscalYear: "FY2026-27",
};

/** Current-year breakdown for the donut/bar chart. */
export const currentYearBreakdown = (() => {
  const cy = budgetByYear[budgetByYear.length - 1];
  return [
    { category: "Public safety", amount: cy.publicSafety, colour: "oklch(0.55 0.18 15)" },
    { category: "Transport", amount: cy.transport, colour: "oklch(0.60 0.15 250)" },
    { category: "Utilities", amount: cy.utilities, colour: "oklch(0.62 0.14 145)" },
    { category: "Health", amount: cy.health, colour: "oklch(0.58 0.16 330)" },
    { category: "Housing", amount: cy.housing, colour: "oklch(0.65 0.12 70)" },
    { category: "Parks", amount: cy.parks, colour: "oklch(0.63 0.16 160)" },
    { category: "Administration", amount: cy.admin, colour: "oklch(0.55 0.08 260)" },
    { category: "Debt service", amount: cy.debtService, colour: "oklch(0.50 0.06 240)" },
  ];
})();
