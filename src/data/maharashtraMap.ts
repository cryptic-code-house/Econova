export interface MaharashtraNode {
  id: string;
  city: string;
  role: string;
  x: number; // normalized 0..100 SVG coordinate
  y: number; // normalized 0..100 SVG coordinate
  highlights: string;
  isHq?: boolean;
}

export const MAHARASHTRA_NODES: MaharashtraNode[] = [
  {
    id: 'ahilyanagar',
    city: 'Ahilyanagar',
    role: 'Engineering HQ & Core Hub',
    x: 42,
    y: 48,
    highlights: '635 kW across featured Industrial, Commercial & Residential EPC deployments + O&M dispatch.',
    isHq: true,
  },
  {
    id: 'pune',
    city: 'Pune',
    role: 'Industrial & Commercial Corridor',
    x: 28,
    y: 58,
    highlights: 'MIDC industrial sheds, commercial offices, and institutional solar EPC & consultancy.',
  },
  {
    id: 'nashik',
    city: 'Nashik',
    role: 'North Maharashtra Operations',
    x: 27,
    y: 33,
    highlights: 'Manufacturing rooftops, cold-chain facilities, and ground-mounted captive solar projects.',
  },
  {
    id: 'sambhajinagar',
    city: 'Chhatrapati Sambhajinagar',
    role: 'Marathwada Industrial Belt',
    x: 56,
    y: 38,
    highlights: 'Industrial rooftop EPC, commercial warehousing, and turnkey commissioning support.',
  },
];
