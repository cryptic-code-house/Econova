export interface EpcStep {
  number: string;
  title: string;
  phase: string;
  summary: string;
  deliverable: string;
}

export const EPC_PROCESS_STEPS: EpcStep[] = [
  {
    number: '01',
    title: 'Site Assessment',
    phase: 'Structural & Electrical Audit',
    summary:
      'On-site inspection of roof geometry, load-bearing capacity, shading profiles, and existing LT/HT electrical panels.',
    deliverable: 'Shadow & Structural Audit Report',
  },
  {
    number: '02',
    title: 'Feasibility & Design',
    phase: 'Yield & ROI Modeling',
    summary:
      'Irradiance simulation tailored to Maharashtra solar insolation curves, tariff analysis, and PM Surya Ghar subsidy mapping where eligible.',
    deliverable: 'kWh Generation & Payback Forecast',
  },
  {
    number: '03',
    title: 'Engineering',
    phase: 'CAD, Wind-Load & SLD',
    summary:
      'Detailed single-line diagrams (SLD), hot-dip galvanized/anodized mounting schematics, DC/AC string sizing, and earthing design.',
    deliverable: 'Certified GFC Engineering Drawings',
  },
  {
    number: '04',
    title: 'Procurement',
    phase: 'Tier-1 Component Sourcing',
    summary:
      'Verified sourcing of Mono-PERC/TOPCon PV modules, smart hybrid/grid-tie inverters, BESS banks, and weatherproof balance-of-system switchgear.',
    deliverable: 'QA-Checked Equipment Dispatch',
  },
  {
    number: '05',
    title: 'Installation',
    phase: 'Disciplined Site Execution',
    summary:
      'Non-penetrating or sealed industrial roof mounting, UV-rated DC cabling, ACDB/DCDB protection, and lightning arrestor integration.',
    deliverable: 'Documented QC Site Checklists',
  },
  {
    number: '06',
    title: 'Commissioning',
    phase: 'Grid Sync & Lifecycle O&M',
    summary:
      'DISCOM net-metering coordination, insulation & thermal testing, telemetry activation, and ongoing preventive O&M support.',
    deliverable: 'Energization & Handover Dossier',
  },
];
