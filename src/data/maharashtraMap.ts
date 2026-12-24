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

const LON_MIN = 72.5;
const LON_SPAN = 8.6;
const LAT_MAX = 22.15;
const LAT_SPAN = 6.65;

export function projectMaharashtra(lon: number, lat: number): { x: number; y: number } {
  return {
    x: Number((((lon - LON_MIN) / LON_SPAN) * 92 + 4).toFixed(2)),
    y: Number((((LAT_MAX - lat) / LAT_SPAN) * 74 + 4).toFixed(2)),
  };
}

// Clockwise Maharashtra boundary polygon in [longitude, latitude]
export const MAHARASHTRA_BORDER_LON_LAT: [number, number][] = [
  [72.68, 20.15], // Palghar north coast
  [72.75, 19.65], // Palghar
  [72.80, 19.07], // Mumbai
  [72.92, 18.65], // Alibag / Raigad
  [73.15, 18.00], // Shrivardhan
  [73.25, 17.50], // Ratnagiri north
  [73.30, 16.99], // Ratnagiri
  [73.42, 16.40], // Devgad
  [73.65, 15.75], // Sindhudurg south
  [74.05, 15.65], // Kolhapur south
  [74.45, 16.15], // Kolhapur SE
  [74.75, 16.75], // Sangli
  [75.35, 16.95], // Solapur SW
  [75.95, 17.30], // Solapur south
  [76.35, 17.75], // Dharashiv south
  [76.95, 17.95], // Latur south
  [77.65, 18.35], // Nanded south
  [78.05, 18.90], // Kinwat
  [78.90, 19.35], // Yavatmal south
  [79.85, 18.95], // Chandrapur south
  [80.35, 18.70], // Sironcha tip
  [80.75, 19.35], // Gadchiroli east
  [80.85, 20.15], // Gadchiroli NE
  [80.55, 21.15], // Gondia east
  [80.30, 21.55], // Gondia NE
  [79.65, 21.65], // Bhandara north
  [79.05, 21.55], // Nagpur north
  [78.25, 21.45], // Amravati east
  [77.45, 21.70], // Melghat north
  [76.65, 21.35], // Buldhana north
  [75.95, 21.30], // Jalgaon north
  [75.15, 21.35], // Jalgaon NW
  [74.45, 21.75], // Nandurbar north
  [73.85, 21.85], // Nandurbar NW
  [73.65, 21.25], // Nandurbar west
  [73.50, 20.65], // Nashik NW
  [73.15, 20.25], // Palghar NE
];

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
