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
    phase: 'Site Audit',
    summary: 'We check your roof strength, shading and electrical setup on site.',
    deliverable: 'Site & Shadow Report',
  },
  {
    number: '02',
    title: 'Feasibility & Design',
    phase: 'Sizing & ROI',
    summary: 'We estimate energy yield and size the system to your power bills.',
    deliverable: 'Yield & Sizing Study',
  },
  {
    number: '03',
    title: 'Engineering',
    phase: 'Drawings & Safety',
    summary: 'We prepare structural, electrical and protection layouts for your site.',
    deliverable: 'Engineering Drawings',
  },
  {
    number: '04',
    title: 'Procurement',
    phase: 'Equipment Sourcing',
    summary: 'We source panels, inverters and mounts to clear quality specs.',
    deliverable: 'QA-Checked Dispatch',
  },
  {
    number: '05',
    title: 'Installation',
    phase: 'Site Execution',
    summary: 'Our crew installs the system following safety rules and stage checks.',
    deliverable: 'Site Safety Checklists',
  },
  {
    number: '06',
    title: 'Commissioning',
    phase: 'Grid Sync & O&M',
    summary: 'We test, connect net-metering, hand over docs and support upkeep.',
    deliverable: 'Handover & Net-Metering',
  },
];
