export type CustomerSegment = 'Industrial' | 'Commercial' | 'Residential';

export interface SolarEstimateInput {
  segment: CustomerSegment;
  monthlyBillInr: number;
  roofAreaSqFt: number;
}

export interface SolarEstimateResult {
  recommendedKw: number;
  billDrivenKw: number;
  maxRoofKw: number;
  isRoofLimited: boolean;
  tariffInrPerKwh: number;
  requiredAreaSqFt: number;
  annualUnitsKwh: number;
  estimatedAnnualSavingsInr: number;
  subsidyInr: number;
  estimatedPaybackYears: number;
  co2OffsetTonsPerYear: number;
}

const TARIFF_INR_PER_KWH: Record<CustomerSegment, number> = {
  Industrial: 10.5,
  Commercial: 11.5,
  Residential: 8.5,
};

const COST_PER_KW_INR: Record<CustomerSegment, number> = {
  Industrial: 46000,
  Commercial: 49000,
  Residential: 58000,
};

export function calculatePmSuryaGharSubsidy(kw: number): number {
  if (kw <= 0) return 0;
  if (kw <= 2) return Math.round(kw * 30000);
  if (kw < 3) return Math.round(60000 + (kw - 2) * 18000);
  return 78000;
}

export function calculateSolarEstimate(input: SolarEstimateInput): SolarEstimateResult {
  const tariff = TARIFF_INR_PER_KWH[input.segment];
  const monthlyUnits = Math.max(100, input.monthlyBillInr) / tariff;
  // Conservative Maharashtra baseline: 125 kWh/month per kW (~1,500 kWh/kW/year)
  const billDrivenKw = Math.max(1, Math.round(monthlyUnits / 125));
  const maxRoofKw = Math.max(1, Math.floor(Math.max(100, input.roofAreaSqFt) / 100));
  const recommendedKw = Math.min(billDrivenKw, maxRoofKw);

  const requiredAreaSqFt = recommendedKw * 100;
  const annualUnitsKwh = recommendedKw * 1500;
  const estimatedAnnualSavingsInr = Math.round(annualUnitsKwh * tariff);

  const subsidyInr =
    input.segment === 'Residential' ? calculatePmSuryaGharSubsidy(recommendedKw) : 0;

  const grossCapex = recommendedKw * COST_PER_KW_INR[input.segment];
  const netCapex = Math.max(grossCapex - subsidyInr, grossCapex * 0.4);
  const estimatedPaybackYears = Number((netCapex / Math.max(1, estimatedAnnualSavingsInr)).toFixed(1));
  const co2OffsetTonsPerYear = Number(((annualUnitsKwh * 0.82) / 1000).toFixed(1));

  return {
    recommendedKw,
    billDrivenKw,
    maxRoofKw,
    isRoofLimited: billDrivenKw > maxRoofKw,
    tariffInrPerKwh: tariff,
    requiredAreaSqFt,
    annualUnitsKwh,
    estimatedAnnualSavingsInr,
    subsidyInr,
    estimatedPaybackYears,
    co2OffsetTonsPerYear,
  };
}

export function buildWhatsAppEstimateUrl(
  whatsappDigits: string,
  params: {
    segment: CustomerSegment;
    recommendedKw: string | number;
    roofAreaSqFt?: string | number;
    monthlyBillInr?: number;
    annualUnitsKwh?: number;
    estimatedAnnualSavingsInr?: number;
    estimatedSubsidyInr?: number;
    location?: string;
  }
): string {
  const lines = [
    'Hello Econova Power Solutions Pvt. Ltd.,',
    'I would like a solar EPC site assessment based on this estimate:',
    `- Segment: ${params.segment}`,
    `- Estimated System Size: ${params.recommendedKw} kW`,
  ];
  if (params.roofAreaSqFt) {
    const areaStr = String(params.roofAreaSqFt).trim();
    lines.push(`- Roof / Land Area: ${/sq\.?\s*ft$/i.test(areaStr) ? areaStr : `${areaStr} sq.ft`}`);
  }
  if (params.monthlyBillInr) {
    lines.push(`- Monthly Electricity Bill: ₹${params.monthlyBillInr.toLocaleString('en-IN')}`);
  }
  if (params.annualUnitsKwh) {
    lines.push(`- Est. Annual Generation: ${params.annualUnitsKwh.toLocaleString('en-IN')} kWh`);
  }
  if (params.estimatedAnnualSavingsInr) {
    lines.push(`- Est. Annual Savings: ₹${params.estimatedAnnualSavingsInr.toLocaleString('en-IN')}`);
  }
  if (params.estimatedSubsidyInr && params.estimatedSubsidyInr > 0) {
    lines.push(`- Est. PM Surya Ghar Subsidy: ₹${params.estimatedSubsidyInr.toLocaleString('en-IN')}`);
  }
  if (params.location) {
    lines.push(`- Location: ${params.location}`);
  }
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(lines.join('\n'))}`;
}

