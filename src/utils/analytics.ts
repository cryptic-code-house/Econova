export type ConversionEventName =
  | 'cta_click'
  | 'service_estimate_click'
  | 'estimator_segment_change'
  | 'estimator_book_click'
  | 'drawer_open'
  | 'drawer_prepare'
  | 'handoff_click';

export interface ConversionEventDetail {
  event: ConversionEventName;
  source?: string;
  segment?: string;
  channel?: 'whatsapp' | 'phone' | 'email';
  timestamp: string;
}

/**
 * Dispatches privacy-safe, non-PII conversion funnel events on window.
 * Never logs or transmits form text, names, phone numbers, or email addresses.
 */
export function trackConversion(
  event: ConversionEventName,
  meta: Omit<ConversionEventDetail, 'event' | 'timestamp'> = {}
): void {
  if (typeof window === 'undefined') return;
  const detail: ConversionEventDetail = {
    event,
    ...meta,
    timestamp: new Date().toISOString(),
  };
  window.dispatchEvent(new CustomEvent<ConversionEventDetail>('econova:conversion', { detail }));
}
