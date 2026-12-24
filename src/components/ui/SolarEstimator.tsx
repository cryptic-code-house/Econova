import React, { useMemo, useState } from 'react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { BRAND } from '../../data/brand';
import {
  buildWhatsAppEstimateUrl,
  calculateSolarEstimate,
  type CustomerSegment,
} from '../../utils/solarCalculations';
import { trackConversion } from '../../utils/analytics';
import type { AssessmentPrefill } from '../../state/sceneStore';

const SEGMENT_DEFAULTS: Record<CustomerSegment, { monthlyBillInr: number; roofAreaSqFt: number }> = {
  Residential: { monthlyBillInr: 6500, roofAreaSqFt: 600 },
  Commercial: { monthlyBillInr: 65000, roofAreaSqFt: 6000 },
  Industrial: { monthlyBillInr: 125000, roofAreaSqFt: 15000 },
};

interface SolarEstimatorProps {
  onLockSpecs: (prefill: AssessmentPrefill) => void;
  initialSegment?: CustomerSegment;
}

export const SolarEstimator: React.FC<SolarEstimatorProps> = ({
  onLockSpecs,
  initialSegment = 'Industrial',
}) => {
  const [segment, setSegment] = useState<CustomerSegment>(initialSegment);
  const [monthlyBillInr, setMonthlyBillInr] = useState<number>(SEGMENT_DEFAULTS[initialSegment].monthlyBillInr);
  const [roofAreaSqFt, setRoofAreaSqFt] = useState<number>(SEGMENT_DEFAULTS[initialSegment].roofAreaSqFt);

  const handleSegmentChange = (next: CustomerSegment) => {
    setSegment(next);
    trackConversion('estimator_segment_change', { segment: next, source: 'estimator_tabs' });
    if (next === 'Residential') {
      setMonthlyBillInr(SEGMENT_DEFAULTS.Residential.monthlyBillInr);
      setRoofAreaSqFt(SEGMENT_DEFAULTS.Residential.roofAreaSqFt);
    } else if (next === 'Commercial') {
      setMonthlyBillInr(SEGMENT_DEFAULTS.Commercial.monthlyBillInr);
      setRoofAreaSqFt(SEGMENT_DEFAULTS.Commercial.roofAreaSqFt);
    } else {
      setMonthlyBillInr(180000);
      setRoofAreaSqFt(18000);
    }
  };

  const result = useMemo(
    () => calculateSolarEstimate({ segment, monthlyBillInr, roofAreaSqFt }),
    [segment, monthlyBillInr, roofAreaSqFt]
  );

  const maxRoofSlider = segment === 'Residential' ? 4000 : 35000;
  const neededAreaForFullBill = result.billDrivenKw * 100;

  const whatsappUrl = useMemo(
    () =>
      buildWhatsAppEstimateUrl(BRAND.whatsappDigits, {
        segment,
        recommendedKw: result.recommendedKw,
        roofAreaSqFt,
        monthlyBillInr,
        annualUnitsKwh: result.annualUnitsKwh,
        estimatedAnnualSavingsInr: result.estimatedAnnualSavingsInr,
        estimatedSubsidyInr: result.subsidyInr || undefined,
      }),
    [segment, result, roofAreaSqFt, monthlyBillInr]
  );

  return (
    <div
      style={{
        backgroundColor: 'var(--color-secondary-background)',
        color: 'var(--color-brand-navy)',
        borderRadius: 'var(--radius-card-lg)',
        border: '1px solid var(--color-border)',
        padding: 'clamp(1.5rem, 3.5vw, 2.75rem)',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
        gap: 'clamp(1.75rem, 3.5vw, 3rem)',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div>
          <span className="eyebrow-label" style={{ color: 'var(--color-slate-grey)', marginBottom: '0.65rem' }}>
            Capacity &amp; ROI Estimator
          </span>
          <h3 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.15, margin: 0, color: 'var(--color-brand-navy)' }}>
            Size your solar plant in seconds.
          </h3>
        </div>

        <div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-muted-text)', marginBottom: '0.45rem', textTransform: 'uppercase' }}>
            1. Property Type
          </div>
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            {(['Industrial', 'Commercial', 'Residential'] as CustomerSegment[]).map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => handleSegmentChange(seg)}
                style={{
                  padding: '0.5rem 0.95rem',
                  borderRadius: 'var(--radius-button)',
                  border: '1px solid',
                  borderColor: segment === seg ? 'var(--color-amber)' : 'var(--color-border)',
                  backgroundColor: segment === seg ? 'var(--color-amber)' : 'var(--color-surface-elevated)',
                  color: segment === seg ? 'var(--color-on-amber-text)' : 'var(--color-charcoal)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  fontWeight: 500,
                }}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--color-secondary-text)' }}>2. Monthly Electricity Bill</span>
            <strong style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--color-brand-navy)' }}>₹{monthlyBillInr.toLocaleString('en-IN')} / mo</strong>
          </div>
          <input
            type="range"
            aria-label="Monthly electricity bill in INR"
            className="solar-range"
            min={segment === 'Residential' ? 2000 : 15000}
            max={segment === 'Residential' ? 35000 : 500000}
            step={segment === 'Residential' ? 500 : 5000}
            value={monthlyBillInr}
            onChange={(e) => setMonthlyBillInr(Number(e.target.value))}
          />
        </div>

        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--color-secondary-text)' }}>3. Open Roof / Land Area</span>
            <strong style={{ fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--color-brand-navy)' }}>{roofAreaSqFt.toLocaleString('en-IN')} sq.ft</strong>
          </div>
          <input
            type="range"
            aria-label="Shadow-free roof or land area in square feet"
            className="solar-range"
            min={segment === 'Residential' ? 200 : 1000}
            max={maxRoofSlider}
            step={segment === 'Residential' ? 100 : 500}
            value={roofAreaSqFt}
            onChange={(e) => setRoofAreaSqFt(Number(e.target.value))}
          />
          {result.isRoofLimited && (
            <div
              style={{
                marginTop: '0.6rem',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                fontSize: '0.78rem',
                color: 'var(--color-amber-ink)',
                lineHeight: 1.4,
              }}
            >
              <span>
                Roof area caps size at {result.maxRoofKw} kW (need {neededAreaForFullBill.toLocaleString('en-IN')} sq.ft for full bill).
              </span>
              <button
                type="button"
                onClick={() => setRoofAreaSqFt(Math.min(maxRoofSlider, neededAreaForFullBill))}
                style={{
                  padding: '0.28rem 0.65rem',
                  borderRadius: 'var(--radius-button)',
                  border: '1px solid var(--color-amber)',
                  backgroundColor: 'var(--color-amber)',
                  color: 'var(--color-on-amber-text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  whiteSpace: 'nowrap',
                }}
              >
                Fit full bill
              </button>
            </div>
          )}
        </div>

        <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--color-muted-text)', lineHeight: 1.48 }}>
          Based on ~₹{result.tariffInrPerKwh}/unit tariff and ~100 sq.ft per kW. Final sizing is confirmed during site audit.
        </p>
      </div>

      <div
        style={{
          backgroundColor: 'var(--color-navy)',
          color: 'var(--color-on-dark-text)',
          borderRadius: 'var(--radius-card-sm)',
          padding: 'clamp(1.35rem, 2.5vw, 2rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', borderBottom: '1px solid var(--color-border-dark)', paddingBottom: '1rem' }}>
          <div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-on-dark-muted)' }}>
              Recommended Plant Size
            </span>
            <div style={{ fontSize: 'clamp(2.4rem, 4vw, 3.2rem)', fontWeight: 300, letterSpacing: '-0.04em', color: 'var(--color-on-dark-text)', lineHeight: 1.05 }}>
              {result.recommendedKw} kW
            </div>
            {result.isRoofLimited && (
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-on-dark-muted)', marginTop: '0.25rem' }}>
                Capped by roof space ({result.maxRoofKw} kW max)
              </div>
            )}
          </div>
          <div style={{ textAlign: 'right', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-on-dark-muted)' }}>
            <div>Space Used: {result.requiredAreaSqFt.toLocaleString('en-IN')} sq.ft</div>
            <div>Payback: ~{result.estimatedPaybackYears} yrs</div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-on-dark-muted)' }}>EST. YEARLY SAVINGS</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>₹{result.estimatedAnnualSavingsInr.toLocaleString('en-IN')}</div>
            <div style={{ fontSize: '0.74rem', color: 'var(--color-on-dark-muted)' }}>~₹{Math.round(result.estimatedAnnualSavingsInr / 12).toLocaleString('en-IN')} / mo</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-on-dark-muted)' }}>POWER GENERATED / YR</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 500 }}>{result.annualUnitsKwh.toLocaleString('en-IN')} units</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-on-dark-muted)' }}>CARBON SAVED / YR</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 500 }}>{result.co2OffsetTonsPerYear} tons CO₂</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--color-on-dark-muted)' }}>GOVT. SUBSIDY</div>
            <div style={{ fontSize: '1.15rem', fontWeight: 500, color: result.subsidyInr > 0 ? 'var(--color-on-dark-text)' : 'var(--color-on-dark-muted)' }}>
              {result.subsidyInr > 0 ? `₹${result.subsidyInr.toLocaleString('en-IN')}` : 'Homes only'}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          <button
            type="button"
            onClick={() => {
              trackConversion('estimator_book_click', { segment, source: 'ROI Estimator' });
              onLockSpecs({
                segment,
                recommendedKw: result.recommendedKw,
                monthlyBillInr,
                roofAreaSqFt,
                requiredAreaSqFt: result.requiredAreaSqFt,
                annualUnitsKwh: result.annualUnitsKwh,
                estimatedAnnualSavingsInr: result.estimatedAnnualSavingsInr,
                estimatedPaybackYears: result.estimatedPaybackYears,
                estimatedSubsidyInr: result.subsidyInr || undefined,
                sourceLabel: 'ROI Estimator',
              });
            }}
            className="arch-btn arch-btn-accent"
            style={{ width: '100%' }}
          >
            Book Assessment with This Estimate
            <ArrowUpRight size={14} />
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('handoff_click', { channel: 'whatsapp', segment, source: 'ROI Estimator' })}
            className="arch-btn arch-btn-glass"
            style={{ width: '100%' }}
          >
            <MessageCircle size={14} />
            Send Estimate on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
