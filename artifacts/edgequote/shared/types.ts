// JSONB payload shapes shared between the wizard, API, and public proposal page.

export type CurrentSystem = {
  equipmentType: string; // furnace | ac | heat_pump | boiler | water_heater
  age: number | null;
  fuelType: string; // gas | electric | oil
  seer: number | null; // current cooling efficiency
  afue: number | null; // current heating efficiency (percent, e.g. 80)
  monthlyEnergyCost: number; // from the customer's bill
  heatingShare: number; // 0..1 portion of the bill that is heating
};

export type OptionSavings = {
  annualSavings: number;
  monthlyCostBefore: number;
  monthlyCostAfter: number;
  paybackYears: number | null;
  horizonYears: number;
};

export type ProposalOption = {
  label: string; // Good | Better | Best (or custom)
  equipmentId: number | null;
  category: string;
  brand: string;
  model: string;
  seer2: number | null;
  afue: number | null;
  btu: number | null;
  tonnage: number | null;
  price: number;
  warrantyYears: number | null;
  imageUrl: string | null;
  description: string | null;
  scopeOfWork: string[];
  savings: OptionSavings;
};

export type Rebate = {
  name: string;
  amount: number;
  note?: string;
};

export type Financing = {
  enabled: boolean;
  ratePct: number;
  termMonths: number;
};

export type SavingsMeta = {
  horizonYears: number;
  copMultiplier: number; // heat-pump conversion adjustment, rep-editable
};

export type PublicProposal = {
  id: number;
  token: string;
  status: string;
  title: string;
  currentSystem: CurrentSystem | null;
  options: ProposalOption[];
  rebates: Rebate[];
  financing: Financing | null;
  savings: SavingsMeta | null;
  expiresAt: string | null;
  sentAt: string | null;
  acceptedOption: number | null;
  acceptedAt: string | null;
  signatureName: string | null;
  createdAt: string;
  customer: { name: string; address: string | null; city: string | null };
  preparedBy: string | null;
  company: {
    companyName: string;
    logoUrl: string | null;
    primaryColor: string;
    phone: string | null;
    email: string | null;
    address: string | null;
    licenseNo: string | null;
    disclaimerText: string;
  };
};

export function monthlyPayment(amount: number, ratePct: number, termMonths: number): number {
  if (termMonths <= 0) return 0;
  const r = ratePct / 100 / 12;
  if (r === 0) return amount / termMonths;
  return (amount * r) / (1 - Math.pow(1 + r, -termMonths));
}

// v1 savings model: efficiency-delta on the split annual bill.
export function computeOptionSavings(
  current: CurrentSystem,
  option: Pick<ProposalOption, "category" | "seer2" | "afue">,
  meta: SavingsMeta,
): OptionSavings {
  const annualCost = current.monthlyEnergyCost * 12;
  const heatingCost = annualCost * current.heatingShare;
  const coolingCost = annualCost * (1 - current.heatingShare);

  let annualSavings = 0;

  // Cooling: savings = cost × (1 − current_SEER / new_SEER)
  if (option.seer2 && current.seer && option.seer2 > current.seer) {
    annualSavings += coolingCost * (1 - current.seer / option.seer2);
  }

  // Heating (gas/oil): savings = cost × (1 − current_AFUE / new_AFUE)
  if (option.afue && current.afue && option.afue > current.afue) {
    annualSavings += heatingCost * (1 - current.afue / option.afue);
  }

  // Heat pump conversion: apply the rep-adjustable COP multiplier to heating.
  if (option.category === "heat_pump" && !option.afue) {
    annualSavings += heatingCost * Math.max(0, 1 - 1 / Math.max(meta.copMultiplier, 1));
  }

  const monthlyCostBefore = current.monthlyEnergyCost;
  const monthlyCostAfter = Math.max(0, monthlyCostBefore - annualSavings / 12);

  return {
    annualSavings: Math.round(annualSavings),
    monthlyCostBefore: Math.round(monthlyCostBefore),
    monthlyCostAfter: Math.round(monthlyCostAfter),
    paybackYears: null, // filled in once price and rebates are known
    horizonYears: meta.horizonYears,
  };
}
