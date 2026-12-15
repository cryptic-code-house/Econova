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
    id: 'solar-epc',
    code: '01',
    title: 'Solar EPC',
    segment: 'Industrial',
    tagline: 'Single-Point Turnkey Execution',
    description:
      'Complete engineering, procurement, installation, and commissioning for commercial, industrial, and institutional energy assets.',
    applications: 'Factories, MIDC facilities, campuses & large commercial complexes',
    highlights: ['Structural & wind-load design', 'DISCOM net-metering coordination', 'Documented QA commissioning'],
  },
  {
    id: 'industrial-rooftop',
    code: '02',
    title: 'Industrial Rooftop Solar',
    segment: 'Industrial',
    tagline: 'High-Yield Factory & Shed Arrays',
    description:
      'Custom non-penetrating standing-seam and RCC rooftop arrays engineered to slash daytime manufacturing power tariffs.',
    applications: 'Manufacturing units, cold storages, textile mills & processing plants',
    highlights: ['Zero roof-leakage clamps', 'High-capacity string inverters', 'Fast 3–4 year industrial payback'],
  },
  {
    id: 'commercial-solar',
    code: '03',
    title: 'Commercial Solar',
    segment: 'Commercial',
    tagline: 'Daytime Peak Tariff Offset',
    description:
      'High-efficiency solar architecture for commercial buildings, hospitals, logistics hubs, and educational institutions.',
    applications: 'Warehouses, offices, hospitals, showrooms & institutions',
    highlights: ['Elevated & flush mounting options', 'Hybrid battery backup readiness', 'Accelerated depreciation benefits'],
  },
  {
    id: 'ground-mounted',
    code: '04',
    title: 'Ground-Mounted Solar',
    segment: 'Industrial',
    tagline: 'Utility & Captive Land Arrays',
    description:
      'Precision-aligned open-land solar power plants with geotechnical foundation design, trenching, and HT/LT evacuation.',
    applications: 'Industrial captive land, agricultural estates & institutional campuses',
    highlights: ['Optimal tilt & row-pitch spacing', 'Hot-dip galvanized pile foundations', 'Bifacial albedo gain optimization'],
  },
  {
    id: 'residential-rooftop',
    code: '05',
    title: 'Residential Rooftop',
    segment: 'Residential',
    tagline: 'PM Surya Ghar Eligible Systems',
    description:
      'Clean architectural rooftop solar for homes, bungalows, and housing societies with end-to-end subsidy documentation.',
    applications: 'Independent homes, villas, bungalows & cooperative housing societies',
    highlights: [
      'Up to ₹78,000 PM Surya Ghar subsidy (individual homes)',
      '₹18,000/kW up to 500 kW for housing societies',
      'Hybrid LiFePO4 battery integration option',
    ],
    badge: 'PM Surya Ghar Subsidy',
  },
  {
    id: 'solar-om-consultancy',
    code: '06',
    title: 'Solar O&M & Consultancy',
    segment: 'Commercial',
    tagline: 'Lifecycle Asset Health & Advisory',
    description:
      'Preventive maintenance, thermographic diagnostics, inverter health checks, and independent technical consultancy.',
    applications: 'Existing commercial plants, industrial rooftops & upcoming solar investments',
    highlights: ['Scheduled cleaning & torque checks', 'IV-curve & PR performance audits', 'Feasibility & DPR advisory'],
  },
];
