import rawDots from './maharashtraDots.json';

export interface MaharashtraNode {
  id: string;
  city: string;
  role: string;
  lat: number;
  lon: number;
  x: number;
  y: number;
  highlights: string;
  isHq?: boolean;
}

const LON_MIN = 72.6;
const LON_SPAN = 8.35;
const LAT_MAX = 22.1;
const LAT_SPAN = 6.55;

export function projectMaharashtra(lon: number, lat: number): { x: number; y: number } {
  return {
    x: Number((((lon - LON_MIN) / LON_SPAN) * 92 + 4).toFixed(2)),
    y: Number((((LAT_MAX - lat) / LAT_SPAN) * 76.2 + 3.4).toFixed(2)),
  };
}

export const MAHARASHTRA_DOTS: [number, number][] = rawDots as [number, number][];

const RAW_NODES: Omit<MaharashtraNode, 'x' | 'y'>[] = [
  {
    id: 'ahilyanagar',
    city: 'Ahilyanagar',
    role: 'Engineering HQ & Core Hub',
    lat: 19.0948,
    lon: 74.748,
    highlights: '635 kW across featured Industrial, Commercial & Residential EPC deployments + O&M dispatch.',
    isHq: true,
  },
  {
    id: 'pune',
    city: 'Pune',
    role: 'Industrial & Commercial Corridor',
    lat: 18.5204,
    lon: 73.8567,
    highlights: 'MIDC industrial sheds, commercial offices, and institutional solar EPC & consultancy.',
  },
  {
    id: 'nashik',
    city: 'Nashik',
    role: 'North Maharashtra Operations',
    lat: 19.9975,
    lon: 73.7898,
    highlights: 'Manufacturing rooftops, cold-chain facilities, and ground-mounted captive solar projects.',
  },
  {
    id: 'sambhajinagar',
    city: 'Chhatrapati Sambhajinagar',
    role: 'Marathwada Industrial Belt',
    lat: 19.8762,
    lon: 75.3433,
    highlights: 'Industrial rooftop EPC, commercial warehousing, and turnkey commissioning support.',
  },
];

export const MAHARASHTRA_NODES: MaharashtraNode[] = RAW_NODES.map((node) => ({
  ...node,
  ...projectMaharashtra(node.lon, node.lat),
}));
