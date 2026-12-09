import { ColorDefinition, ColorKey, PassLightStatus, Quarter } from './types';

export const CLASSROOM_ID = 'chuh-tigers';

export const ALLOWED_TEACHER_EMAILS = [
  'l_durban@chuh.org',
  'ky_baker@chuh.org',
] as const;

export const QUARTERS: Quarter[] = ['Q1', 'Q2', 'Q3', 'Q4'];

export interface PassLightMeta {
  status: PassLightStatus;
  label: string;
  shortLabel: string;
  description: string;
}

export const PASS_LIGHT_ORDER: PassLightStatus[] = ['green', 'yellow', 'red'];

export const PASS_LIGHT_META: Record<PassLightStatus, PassLightMeta> = {
  green: {
    status: 'green',
    label: 'Green Light',
    shortLabel: 'Green',
    description: 'Anyone can ask for a pass',
  },
  yellow: {
    status: 'yellow',
    label: 'Yellow Light',
    shortLabel: 'Yellow',
    description: 'Only if work is done',
  },
  red: {
    status: 'red',
    label: 'Red Light',
    shortLabel: 'Red',
    description: 'No passes right now',
  },
};

export const COLOR_PALETTE_ORDER: ColorKey[] = [
  'red',
  'orange',
  'blue',
  'yellow',
  'green',
  'purple',
];

export const COLOR_DEFINITIONS: Record<ColorKey, ColorDefinition> = {
  red: {
    key: 'red',
    name: 'Red',
    dot: '🔴',
    badgeBg: 'bg-rose-500',
    cardBorder: 'border-rose-500',
    headerText: 'text-rose-400',
  },
  orange: {
    key: 'orange',
    name: 'Orange',
    dot: '🟠',
    badgeBg: 'bg-orange-500',
    cardBorder: 'border-orange-500',
    headerText: 'text-orange-400',
  },
  blue: {
    key: 'blue',
    name: 'Blue',
    dot: '🔵',
    badgeBg: 'bg-blue-500',
    cardBorder: 'border-blue-500',
    headerText: 'text-blue-400',
  },
  yellow: {
    key: 'yellow',
    name: 'Yellow',
    dot: '🟡',
    badgeBg: 'bg-amber-400',
    cardBorder: 'border-amber-400',
    headerText: 'text-amber-300',
  },
  green: {
    key: 'green',
    name: 'Green',
    dot: '🟢',
    badgeBg: 'bg-emerald-500',
    cardBorder: 'border-emerald-500',
    headerText: 'text-emerald-400',
  },
  purple: {
    key: 'purple',
    name: 'Purple',
    dot: '🟣',
    badgeBg: 'bg-purple-500',
    cardBorder: 'border-purple-500',
    headerText: 'text-purple-400',
  },
};

export interface SeedSectionPreset {
  id: string;
  name: string;
  order: number;
  students: { id: string; name: string }[];
}

export const DEFAULT_TEACHER_SECTIONS: SeedSectionPreset[] = [
  {
    id: 'sec_p2',
    name: 'Period 2 - Algebra',
    order: 0,
    students: [],
  },
  {
    id: 'sec_p3',
    name: 'Period 3 - Algebra',
    order: 1,
    students: [],
  },
  {
    id: 'sec_p4',
    name: 'Period 4 - Algebra',
    order: 2,
    students: [],
  },
  {
    id: 'sec_p6',
    name: 'Period 6 - Algebra',
    order: 3,
    students: [],
  },
  {
    id: 'sec_p7',
    name: 'Period 7 - Algebra',
    order: 4,
    students: [],
  },
];
