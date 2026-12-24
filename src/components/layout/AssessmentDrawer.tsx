import React, { useEffect, useMemo, useState } from 'react';
import { Phone, Mail, CheckCircle2, X, MessageCircle } from 'lucide-react';
import { BRAND } from '../../data/brand';
import type { AssessmentPrefill } from '../../state/sceneStore';
import { buildWhatsAppEstimateUrl, type CustomerSegment } from '../../utils/solarCalculations';
import { trackConversion } from '../../utils/analytics';

interface AssessmentDrawerProps {
  open: boolean;
  onClose: () => void;
  prefill: AssessmentPrefill | null;
}

const PROJECT_TYPES = [
  'Industrial Rooftop',
  'Commercial Rooftop',
  'Ground Mounted',
  'Institutional',
  'O&M',
  'Consultancy',
  'Other',
] as const;

const CAPACITY_RANGES = [
  'Below 10 kW',
  '10–50 kW',
  '50–100 kW',
  '100–500 kW',
  'Above 500 kW',
  'Not Sure',
] as const;

export const AssessmentDrawer: React.FC<AssessmentDrawerProps> = ({
  open,
  onClose,
  prefill,
}) => {
  const [segment, setSegment] = useState<CustomerSegment>('Industrial');
  const [projectType, setProjectType] = useState<string>('Industrial Rooftop');
  const [city, setCity] = useState('Ahilyanagar');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [capacity, setCapacity] = useState('');
  const [roofArea, setRoofArea] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const sanitizeSingleLine = (val: string, maxLen: number) =>
    val.replace(/[\r\n\0]+/g, ' ').trim().slice(0, maxLen);

  // Reset confirmation/error state whenever the drawer opens fresh
  useEffect(() => {
    if (open) {
      setSubmitted(false);
      setFormError('');
    }
  }, [open]);

  // Sync only when a new prefill payload arrives (preserves user edits while drawer stays open)
  useEffect(() => {
    if (!prefill) return;
    setSegment(prefill.segment);
    if (prefill.segment === 'Industrial') setProjectType('Industrial Rooftop');
    else if (prefill.segment === 'Commercial') setProjectType('Commercial Rooftop');
    else setProjectType('Other');
    if (prefill.recommendedKw) {
      setCapacity(`${prefill.recommendedKw} kW`);
    }
    if (prefill.roofAreaSqFt) {
      setRoofArea(`${prefill.roofAreaSqFt.toLocaleString('en-IN')} sq.ft`);
    }
    if (prefill.sourceLabel === 'ROI Estimator' && prefill.recommendedKw) {
      const parts = [
        `Monthly bill: ₹${(prefill.monthlyBillInr ?? 0).toLocaleString('en-IN')}`,
        prefill.annualUnitsKwh ? `Est. generation: ${prefill.annualUnitsKwh.toLocaleString('en-IN')} kWh/yr` : null,
        prefill.estimatedAnnualSavingsInr ? `Est. savings: ₹${prefill.estimatedAnnualSavingsInr.toLocaleString('en-IN')}/yr` : null,
        prefill.estimatedPaybackYears ? `Est. payback: ~${prefill.estimatedPaybackYears} yrs` : null,
      ].filter(Boolean);
      setNotes(parts.join(' · '));
    }
    setSubmitted(false);
  }, [prefill]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const whatsappUrl = useMemo(() => {
    const numericKw = parseFloat(capacity) || prefill?.recommendedKw || '';
    const numericArea = roofArea || prefill?.roofAreaSqFt || '';
    return buildWhatsAppEstimateUrl(BRAND.whatsappDigits, {
      segment,
      recommendedKw: numericKw || 'To be assessed',
      roofAreaSqFt: numericArea || undefined,
      monthlyBillInr: prefill?.monthlyBillInr,
      annualUnitsKwh: prefill?.annualUnitsKwh,
      estimatedAnnualSavingsInr: prefill?.estimatedAnnualSavingsInr,
      estimatedSubsidyInr: prefill?.estimatedSubsidyInr,
      location: city,
    });
  }, [capacity, roofArea, segment, city, prefill]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeSingleLine(name, 80);
    const cleanPhone = sanitizeSingleLine(phone, 20);
    const cleanEmail = sanitizeSingleLine(email, 120);
    const cleanNotes = notes.replace(/\0/g, '').trim().slice(0, 600);

    if (!cleanName || !cleanPhone || !cleanEmail || !cleanNotes) {
      setFormError('Please fill in all required fields without leaving them blank.');
      return;
    }
    if (!/^[+0-9\s\-()]{7,20}$/.test(cleanPhone)) {
      setFormError('Please enter a valid phone number (7–20 digits/symbols).');
      return;
    }
    setFormError('');
    setName(cleanName);
    setCompany(sanitizeSingleLine(company, 100));
    setPhone(cleanPhone);
    setEmail(cleanEmail);
    setRoofArea(sanitizeSingleLine(roofArea, 40));
    setNotes(cleanNotes);
    setSubmitted(true);
    trackConversion('drawer_prepare', { segment, source: prefill?.sourceLabel ?? 'direct_form' });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Request Solar Site Assessment"
      data-lenis-prevent
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        justifyContent: 'flex-end',
        backgroundColor: 'var(--color-backdrop)',
        backdropFilter: 'blur(6px)',
        overscrollBehavior: 'contain',
      }}
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(100%, 540px)',
          height: '100%',
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          backgroundColor: 'var(--color-surface-elevated)',
          color: 'var(--color-white)',
          borderLeft: '1px solid var(--color-border)',
          padding: 'clamp(1.5rem, 3vw, 2.5rem)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '2rem',
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 500, color: 'var(--color-brand-navy)' }}>
              Site Assessment Request
            </h3>
            <button
              type="button"
              aria-label="Close assessment drawer"
              onClick={onClose}
              style={{
                width: 36,
                height: 36,
                borderRadius: 'var(--radius-button)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-surface-subtle)',
                color: 'var(--color-charcoal)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <X size={17} />
            </button>
          </div>

          <h2 style={{ fontSize: 'var(--text-h2-compact)', fontWeight: 300, letterSpacing: '-0.04em', lineHeight: 1.15, margin: '0 0 0.65rem', color: 'var(--color-brand-navy)' }}>
            Engineer your solar plant.
          </h2>
          <p style={{ color: 'var(--color-secondary-text)', fontSize: 'var(--text-body)', fontWeight: 400, margin: '0 0 1.4rem' }}>
            Share your facility details for a structural roof audit, irradiance modeling, and EPC proposal from {BRAND.legalName}
          </p>

          {prefill?.recommendedKw && (
            <div
              style={{
                padding: '0.9rem 1.05rem',
                borderRadius: 'var(--radius-button)',
                backgroundColor: 'rgba(242, 140, 40, 0.09)',
                border: '1px solid rgba(242, 140, 40, 0.36)',
                marginBottom: '1.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.72rem',
                lineHeight: 1.5,
                color: 'var(--color-brand-navy)',
              }}
            >
              <div style={{ color: 'var(--color-accent-muted)', fontWeight: 500, marginBottom: '0.2rem' }}>
                PREFILLED FROM ROI CALCULATOR
              </div>
              <strong>{prefill.recommendedKw} kW</strong> · {prefill.segment}
              {prefill.roofAreaSqFt ? ` · ${prefill.roofAreaSqFt.toLocaleString('en-IN')} sq.ft` : ''}
              {prefill.estimatedAnnualSavingsInr
                ? ` · Est. ₹${prefill.estimatedAnnualSavingsInr.toLocaleString('en-IN')}/yr savings`
                : ''}
              {prefill.estimatedSubsidyInr
                ? ` · PM Surya Ghar Est. ₹${prefill.estimatedSubsidyInr.toLocaleString('en-IN')}`
                : ''}
            </div>
          )}

          {submitted ? (
            <div
              style={{
                padding: '1.75rem 1.4rem',
                borderRadius: 'var(--radius-card-sm)',
                backgroundColor: 'var(--color-surface-subtle)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '0.85rem', color: 'var(--color-accent-muted)' }}>
                <CheckCircle2 size={22} />
                <strong style={{ fontSize: '1.05rem', fontWeight: 500, color: 'var(--color-brand-navy)' }}>Assessment Request Prepared</strong>
              </div>
              <p style={{ color: 'var(--color-secondary-text)', fontSize: '0.9rem', lineHeight: 1.5, margin: '0 0 1.25rem' }}>
                Your {segment} solar inquiry for <strong>{city}</strong>{capacity ? ` (${capacity})` : ''} is ready. Choose a channel below to send it directly to our Ahilyanagar EPC desk:
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <a
                  href={BRAND.phoneHref}
                  onClick={() => trackConversion('handoff_click', { channel: 'phone', segment, source: 'assessment_drawer' })}
                  className="arch-btn arch-btn-accent"
                >
                  <Phone size={13} /> Call {BRAND.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('handoff_click', { channel: 'whatsapp', segment, source: 'assessment_drawer' })}
                  className="arch-btn arch-btn-outline-navy"
                >
                  <MessageCircle size={13} /> Send via WhatsApp
                </a>
                <a
                  href={`${BRAND.emailHref}?subject=${encodeURIComponent(sanitizeSingleLine(`Solar EPC Site Assessment — ${projectType} (${city})`, 140))}&body=${encodeURIComponent(`Name: ${sanitizeSingleLine(name, 80)}\nCompany: ${sanitizeSingleLine(company, 100)}\nPhone: ${sanitizeSingleLine(phone, 20)}\nEmail: ${sanitizeSingleLine(email, 120)}\nLocation: ${sanitizeSingleLine(city, 50)}\nProject Type: ${sanitizeSingleLine(projectType, 40)}\nApproximate Capacity: ${sanitizeSingleLine(capacity, 40)}\nRoof Area: ${sanitizeSingleLine(roofArea, 40)}\nMessage: ${notes.replace(/\0/g, '').trim().slice(0, 600)}`.slice(0, 1500))}`}
                  onClick={() => trackConversion('handoff_click', { channel: 'email', segment, source: 'assessment_drawer' })}
                  className="arch-btn arch-btn-outline-navy"
                >
                  <Mail size={13} /> Send via Email
                </a>
              </div>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                style={{
                  marginTop: '1rem',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--color-muted-text)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.7rem',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                }}
              >
                Edit or submit another request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
              <div>
                <span style={{ display: 'block', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-muted-text)', marginBottom: '0.5rem' }}>
                  Project Type
                </span>
                <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => {
                        setProjectType(type);
                        if (type === 'Industrial Rooftop' || type === 'Ground Mounted') setSegment('Industrial');
                        else if (type === 'Commercial Rooftop' || type === 'Institutional' || type === 'O&M' || type === 'Consultancy') setSegment('Commercial');
                        else setSegment('Residential');
                      }}
                      style={{
                        padding: '0.42rem 0.78rem',
                        borderRadius: 'var(--radius-button)',
                        border: '1px solid',
                        borderColor: projectType === type ? 'var(--color-amber)' : 'var(--color-border)',
                        backgroundColor: projectType === type ? 'var(--color-amber)' : 'var(--color-surface-subtle)',
                        color: projectType === type ? 'var(--color-on-amber-text)' : 'var(--color-charcoal)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        fontWeight: projectType === type ? 500 : 400,
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <label style={labelStyle}>
                  Full Name *
                  <input required maxLength={80} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" style={inputStyle} />
                </label>
                <label style={labelStyle}>
                  Phone Number *
                  <input required type="tel" maxLength={20} pattern="[+0-9\s\-\(\)]{7,20}" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 ..." style={inputStyle} />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <label style={labelStyle}>
                  Company / Facility
                  <input maxLength={100} value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Optional" style={inputStyle} />
                </label>
                <label style={labelStyle}>
                  Maharashtra Location *
                  <select value={city} onChange={(e) => setCity(e.target.value)} style={inputStyle}>
                    <option value="Ahilyanagar">Ahilyanagar</option>
                    <option value="Pune">Pune</option>
                    <option value="Nashik">Nashik</option>
                    <option value="Chhatrapati Sambhajinagar">Chhatrapati Sambhajinagar</option>
                    <option value="Other Maharashtra">Other Maharashtra</option>
                  </select>
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '0.75rem' }}>
                <label style={labelStyle}>
                  Approximate Capacity
                  <select value={CAPACITY_RANGES.includes(capacity as (typeof CAPACITY_RANGES)[number]) ? capacity : ''} onChange={(e) => setCapacity(e.target.value)} style={inputStyle}>
                    <option value="">{capacity || 'Select range (optional)'}</option>
                    {CAPACITY_RANGES.map((range) => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </label>
                <label style={labelStyle}>
                  Roof / Land Area (Optional)
                  <input maxLength={40} value={roofArea} onChange={(e) => setRoofArea(e.target.value)} placeholder="e.g. 5,000 sq.ft" style={inputStyle} />
                </label>
              </div>

              <label style={labelStyle}>
                Email Address *
                <input required type="email" maxLength={120} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" style={inputStyle} />
              </label>

              <label style={labelStyle}>
                Message &amp; Facility Details *
                <textarea
                  required
                  maxLength={600}
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share facility details, roof type, or energy requirements for our follow-up discussion..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </label>

              {formError && (
                <div role="alert" style={{ fontSize: '0.78rem', color: 'var(--color-accent-muted)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
                  {formError}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: '0.25rem' }}>
                <button type="submit" className="arch-btn arch-btn-accent" style={{ width: '100%', height: '44px' }}>
                  Submit Assessment Request
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackConversion('handoff_click', { channel: 'whatsapp', segment, source: 'assessment_drawer_form' })}
                  className="arch-btn arch-btn-outline-navy"
                  style={{ width: '100%', height: '42px' }}
                >
                  <MessageCircle size={14} />
                  Get Estimate on WhatsApp
                </a>
                <p style={{ margin: '0.25rem 0 0', fontSize: '0.72rem', lineHeight: 1.45, color: 'var(--color-muted-text)' }}>
                  No enquiry data is stored on this website. Submitting prepares your details locally so you can send them via Phone, WhatsApp, or Email under that service&apos;s own privacy terms.
                </p>
              </div>
            </form>
          )}
        </div>

        <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-muted-text)' }}>
          <a
            href={BRAND.phoneHref}
            onClick={() => trackConversion('handoff_click', { channel: 'phone', segment, source: 'assessment_drawer_footer' })}
            style={{ color: 'var(--color-brand-navy)', fontWeight: 500 }}
          >
            {BRAND.phoneDisplay}
          </a>
          <a
            href={BRAND.emailHref}
            onClick={() => trackConversion('handoff_click', { channel: 'email', segment, source: 'assessment_drawer_footer' })}
            style={{ color: 'var(--color-charcoal)' }}
          >
            {BRAND.email}
          </a>
        </div>
      </div>
    </div>
  );
};

const labelStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '0.35rem',
  fontSize: '0.78rem',
  fontWeight: 500,
  color: 'var(--color-brand-navy)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.68rem 0.85rem',
  borderRadius: 'var(--radius-button)',
  border: '1px solid var(--color-border)',
  backgroundColor: 'var(--color-secondary-background)',
  color: 'var(--color-brand-navy)',
  fontFamily: 'var(--font-display)',
  fontSize: '0.86rem',
};
