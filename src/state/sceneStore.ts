import type { CustomerSegment } from '../utils/solarCalculations';

export interface AssessmentPrefill {
  segment: CustomerSegment;
  recommendedKw?: number;
  monthlyBillInr?: number;
  roofAreaSqFt?: number;
  requiredAreaSqFt?: number;
  annualUnitsKwh?: number;
  estimatedAnnualSavingsInr?: number;
  estimatedPaybackYears?: number;
  estimatedSubsidyInr?: number;
  sourceLabel?: string;
}
