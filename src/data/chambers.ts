export interface ChamberMeta {
  id: 'threshold' | 'manifesto' | 'archive' | 'systems' | 'fieldlog' | 'horizon';
  index: string;
  label: string;
  shortTitle: string;
  range: [number, number];
  theme: 'light' | 'dark';
  bgHex: string;
}

export const CHAMBERS: ChamberMeta[] = [
  {
    id: 'threshold',
    index: '01',
    label: 'Threshold',
    shortTitle: 'Identity & Inquiry',
    range: [0.0, 0.14],
    theme: 'light',
    bgHex: '#F4F1EA',
  },
  {
    id: 'manifesto',
    index: '02',
    label: 'Manifesto',
    shortTitle: 'Principles & Focus',
    range: [0.14, 0.28],
    theme: 'light',
    bgHex: '#ECE7DC',
  },
  {
    id: 'archive',
    index: '03',
    label: 'Works',
    shortTitle: '13 Projects & Prototypes',
    range: [0.28, 0.58],
    theme: 'dark',
    bgHex: '#111419',
  },
  {
    id: 'systems',
    index: '04',
    label: 'Systems',
    shortTitle: 'Capabilities Matrix',
    range: [0.58, 0.74],
    theme: 'dark',
    bgHex: '#161B22',
  },
  {
    id: 'fieldlog',
    index: '05',
    label: 'Field Log',
    shortTitle: 'Hackathons & Certificates',
    range: [0.74, 0.9],
    theme: 'light',
    bgHex: '#EFEAE0',
  },
  {
    id: 'horizon',
    index: '06',
    label: 'Horizon',
    shortTitle: 'Connect & Links',
    range: [0.9, 1.0],
    theme: 'light',
    bgHex: '#F4F1EA',
  },
];
