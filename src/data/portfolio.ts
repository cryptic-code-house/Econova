export interface PortfolioProject {
  id: string;
  capacityKw: number;
  category: 'Industrial' | 'Commercial' | 'Residential';
  title: string;
  location: string;
  scope: string;
  architecture: string;
  annualYieldMwh: string;
  co2OffsetTons: string;
  methodologyNote: string;
  photoPath?: string; // Optional verified site photograph under /public/projects/
  summary: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ahilyanagar-industrial-200kw',
    capacityKw: 200,
    category: 'Industrial',
    title: 'Industrial Rooftop Solar Plant',
    location: 'Ahilyanagar, Maharashtra',
    scope: 'Complete Turnkey EPC',
    architecture: 'High-efficiency Mono-PERC array on industrial metal shed with multi-MPPT string inverters & LT synchronization',
    annualYieldMwh: '~300 MWh / yr (est.)',
    co2OffsetTons: '~246 tCO₂ / yr (est.)',
    methodologyNote: 'Calculated @ 1,500 kWh/kW/yr Maharashtra irradiance & 0.82 kg CO₂/kWh CEA grid factor',
    summary:
      'Engineered and commissioned a 200 kW industrial rooftop installation in Ahilyanagar, offsetting peak daytime manufacturing demand under a full EPC scope.',
  },
  {
    id: 'ahilyanagar-commercial-155kw',
    capacityKw: 155,
    category: 'Commercial',
    title: 'Commercial Rooftop Solar System',
    location: 'Ahilyanagar, Maharashtra',
    scope: 'Complete Turnkey EPC',
    architecture: 'Elevated galvanized mounting structure with bidirectional net-metering and surge/earthing protection',
    annualYieldMwh: '~232 MWh / yr (est.)',
    co2OffsetTons: '~190 tCO₂ / yr (est.)',
    methodologyNote: 'Calculated @ 1,500 kWh/kW/yr Maharashtra irradiance & 0.82 kg CO₂/kWh CEA grid factor',
    summary:
      'Delivered a 155 kW commercial rooftop solar plant engineered for unobstructed rooftop utility and consistent daytime commercial load reduction.',
  },
  {
    id: 'ahilyanagar-residential-280kw',
    capacityKw: 280,
    category: 'Residential',
    title: 'Residential Rooftop Solar Deployment',
    location: 'Ahilyanagar, Maharashtra',
    scope: 'Complete Turnkey EPC',
    architecture: 'Distributed residential & society rooftop PV arrays with smart monitoring and grid-synchronized protection',
    annualYieldMwh: '~420 MWh / yr (est.)',
    co2OffsetTons: '~344 tCO₂ / yr (est.)',
    methodologyNote: 'Calculated @ 1,500 kWh/kW/yr Maharashtra irradiance & 0.82 kg CO₂/kWh CEA grid factor',
    summary:
      'Executed 280 kW of residential rooftop solar installations in Ahilyanagar, combining clean roof integration, DISCOM approvals, and long-term support.',
  },
];
