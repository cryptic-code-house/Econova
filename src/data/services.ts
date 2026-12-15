export interface SolarService {
  id: string;
  code: string;
  title: string;
  segment: 'Industrial' | 'Commercial' | 'Residential';
  tagline: string;
  description: string;
  applications: string;
  highlights: string[];
  badge?: string;
}

export const SOLAR_SERVICES: SolarService[] = [
  {
    id: 'residential-rooftop',
    code: '01',
    title: 'Residential Rooftop Solar',
    segment: 'Residential',
    tagline: 'Home Solar',
    description: 'Custom rooftop solar for homes, from site check to net-metering.',
    applications: 'Homes, villas & societies',
    highlights: [
      'Custom roof sizing & design',
      'Net-metering & grid setup',
      'Lower bills & ongoing care',
    ],
    badge: 'PM Surya Ghar',
  },
  {
    id: 'industrial-rooftop',
    code: '02',
    title: 'Industrial Rooftop Solar',
    segment: 'Industrial',
    tagline: 'Factories & Sheds',
    description: 'High-output arrays engineered for factory roofs and daytime loads.',
    applications: 'Factories, sheds & plants',
    highlights: [
      'Roof load & shadow check',
      'Safe factory-floor install',
      'Net-metering & handover',
    ],
  },
  {
    id: 'commercial-solar',
    code: '03',
    title: 'Commercial Solar',
    segment: 'Commercial',
    tagline: 'Offices & Warehouses',
    description: 'Solar systems sized to your building’s daytime power use.',
    applications: 'Offices, warehouses & retail',
    highlights: [
      'Consumption-based sizing',
      'Minimal business disruption',
      'Transparent costing & reports',
    ],
  },
  {
    id: 'ground-mounted',
    code: '04',
    title: 'Ground-Mounted Solar',
    segment: 'Industrial',
    tagline: 'Land-Based Plants',
    description: 'Open-land solar plants built from soil study to grid connection.',
    applications: 'Open land & campuses',
    highlights: [
      'Land survey & soil study',
      'Foundations & civil works',
      'Grid sync & plant handover',
    ],
  },
  {
    id: 'solar-om',
    code: '05',
    title: 'Solar O&M',
    segment: 'Commercial',
    tagline: 'Plant Care',
    description: 'Preventive upkeep and monitoring to keep your plant performing.',
    applications: 'Rooftop & ground plants',
    highlights: [
      'Scheduled cleaning & checks',
      'Generation tracking & reports',
      'Fast fault response & repairs',
    ],
  },
  {
    id: 'solar-consultancy',
    code: '06',
    title: 'Solar Consultancy',
    segment: 'Commercial',
    tagline: 'Project Advisory',
    description: 'Clear feasibility, sizing and vendor guidance before you invest.',
    applications: 'Feasibility & proposal review',
    highlights: [
      'Site & cost-benefit study',
      'Technology & vendor review',
      'Clear execution roadmap',
    ],
  },
];
