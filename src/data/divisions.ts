export type DivisionId = 'ai' | 'studio' | 'sync' | 'space' | 'learn' | 'research' | 'os';

export type ExperienceNodeId = 'ai' | 'studio' | 'research' | 'os';

export interface DivisionFeature {
  name: string;
  desc: string;
}

export interface DivisionInfo {
  id: DivisionId;
  status: 'LIVE' | 'COMING SOON';
  name: string;
  shortLabel: string;
  subtitle: string;
  tagline: string;
  cardDescription: string;
  modalBody: string;
  ctaLabel: string;
  highlights?: string[];
  featuresLabel?: string;
  features: DivisionFeature[];
  accent: 'blue' | 'violet';
  tier: 'flagship' | 'connected' | 'horizon';
}

export interface ExperienceNodeInfo {
  id: ExperienceNodeId;
  title: string;
  summary: string;
  status: 'LIVE DIVISION' | 'COMING SOON';
  detailCopy: string;
  accent: 'blue' | 'violet';
}

export const DIVISIONS: Record<DivisionId, DivisionInfo> = {
  ai: {
    id: 'ai',
    status: 'LIVE',
    name: 'GEVIXA AI',
    shortLabel: 'AI',
    subtitle: 'Artificial Intelligence',
    tagline: 'Intelligence, reimagined.',
    cardDescription:
      'An intelligent digital platform focused on AI-powered experiences, assistance, productivity and intelligent tools.',
    modalBody:
      'An intelligent digital platform focused on AI-powered experiences, assistance, productivity and intelligent tools.',
    ctaLabel: 'Explore Gevixa AI',
    featuresLabel: 'Core Focus',
    features: [
      { name: 'Intelligent Tools', desc: 'Smart capabilities built for everyday clarity and speed.' },
      { name: 'Digital Assistance', desc: 'Responsive AI guidance that adapts to your intent.' },
      { name: 'Productivity', desc: 'Streamlined workflows that reduce friction across tasks.' },
      { name: 'AI Experiences', desc: 'Human-centered intelligence woven into modern interfaces.' },
    ],
    accent: 'blue',
    tier: 'flagship',
  },
  studio: {
    id: 'studio',
    status: 'LIVE',
    name: 'GEVIXA STUDIO',
    shortLabel: 'Studio',
    subtitle: 'Digital Experiences',
    tagline: 'Ideas into digital experiences.',
    cardDescription:
      'A creative technology division focused on website development, UI/UX design, digital products and modern online experiences.',
    modalBody:
      'A creative technology division focused on website development, UI/UX design, digital products and modern online experiences.',
    ctaLabel: 'Explore Gevixa Studio',
    featuresLabel: 'Core Focus',
    features: [
      { name: 'Website Development', desc: 'Fast, responsive web platforms engineered with precision.' },
      { name: 'UI/UX Design', desc: 'Clean, expressive interfaces shaped around real users.' },
      { name: 'Digital Products', desc: 'End-to-end product craft from concept to launch.' },
      { name: 'Online Experiences', desc: 'Memorable interactive journeys with refined motion.' },
    ],
    accent: 'violet',
    tier: 'flagship',
  },
  sync: {
    id: 'sync',
    status: 'COMING SOON',
    name: 'GEVIXA SYNC',
    shortLabel: 'Sync',
    subtitle: 'Everything Connected.',
    tagline: 'Everything Connected.',
    cardDescription:
      'Connects your phones, computers, and supported devices into one seamless ecosystem—from instant file transfer and clipboard sync to remote access.',
    modalBody:
      'GEVIXA SYNC aims to connect your digital devices into one seamless ecosystem so switching between devices feels effortless.',
    ctaLabel: 'Explore Gevixa Sync',
    highlights: ['File Transfer', 'Cloud Sync', 'Cross-device Control'],
    featuresLabel: 'Planned Capabilities',
    features: [
      { name: 'File Transfer', desc: 'Transfer files between phones, computers and supported devices.' },
      { name: 'Cloud Sync', desc: 'Keep files and documents synchronised across devices.' },
      { name: 'Clipboard Sync', desc: 'Copy text on one device and paste on another.' },
      { name: 'Notification Sync', desc: 'View phone notifications on your computer.' },
      { name: 'Device Finder', desc: 'Help locate connected devices.' },
      { name: 'Remote Access', desc: 'Access supported computers from other devices.' },
      { name: 'Cross-device Control', desc: 'Use one keyboard and mouse across multiple devices.' },
      { name: 'Backup & Restore', desc: 'Keep important data backed up and recoverable.' },
    ],
    accent: 'blue',
    tier: 'connected',
  },
  space: {
    id: 'space',
    status: 'COMING SOON',
    name: 'GEVIXA SPACE',
    shortLabel: 'Space',
    subtitle: 'Your Entire Digital World. Organised.',
    tagline: 'Your Entire Digital World. Organised.',
    cardDescription:
      'One organised personal digital workspace bringing together projects, notes, tasks, documents, calendar, and visual whiteboards.',
    modalBody:
      'GEVIXA SPACE aims to provide one organised environment where people can manage their digital work and everyday projects.',
    ctaLabel: 'Explore Gevixa Space',
    highlights: ['Projects & Tasks', 'Whiteboard', 'Collaboration'],
    featuresLabel: 'Planned Capabilities',
    features: [
      { name: 'Projects', desc: 'Create and manage projects.' },
      { name: 'Notes', desc: 'Write, save and organise ideas.' },
      { name: 'Documents', desc: 'Store and manage important files.' },
      { name: 'Tasks', desc: 'Manage to-do lists and deadlines.' },
      { name: 'Calendar', desc: 'Organise events and schedules.' },
      { name: 'Collaboration', desc: 'Work together with other people.' },
      { name: 'Digital Whiteboard', desc: 'Visually organise ideas and plans.' },
      { name: 'Dashboard', desc: 'View projects, tasks and activities in one place.' },
      { name: 'Templates', desc: 'Use ready-made layouts for different workflows.' },
    ],
    accent: 'violet',
    tier: 'connected',
  },
  learn: {
    id: 'learn',
    status: 'COMING SOON',
    name: 'GEVIXA LEARN',
    shortLabel: 'Learn',
    subtitle: 'Learn Without Limits.',
    tagline: 'Learn Without Limits.',
    cardDescription:
      'A modern digital learning ecosystem designed for interactive lessons, structured skill paths, and collaborative knowledge building.',
    modalBody:
      'GEVIXA LEARN aims to create a modern digital learning ecosystem for interactive lessons, structured skill paths, and collaborative knowledge building.',
    ctaLabel: 'Explore Gevixa Learn',
    highlights: ['Interactive Lessons', 'Skill Paths', 'Study Hub'],
    featuresLabel: 'Planned Capabilities',
    features: [
      { name: 'Interactive Lessons', desc: 'Engaging, hands-on modules built for clarity.' },
      { name: 'Skill Paths', desc: 'Structured progressions to master new disciplines.' },
      { name: 'Study Hub', desc: 'Centralised notes, resources, and learning milestones.' },
      { name: 'Collaborative Learning', desc: 'Grow and explore concepts alongside peers.' },
    ],
    accent: 'blue',
    tier: 'connected',
  },
  research: {
    id: 'research',
    status: 'COMING SOON',
    name: 'GEVIXA RESEARCH',
    shortLabel: 'Research',
    subtitle: 'Research & Innovation',
    tagline: "Exploring what's next.",
    cardDescription:
      'A research-focused division exploring emerging technologies, new ideas, experiments and future possibilities.',
    modalBody:
      'A research-focused division exploring emerging technologies, new ideas, experiments and future possibilities.',
    ctaLabel: 'Explore Research',
    features: [],
    accent: 'blue',
    tier: 'horizon',
  },
  os: {
    id: 'os',
    status: 'COMING SOON',
    name: 'GEVIXA OS',
    shortLabel: 'OS',
    subtitle: 'Operating System',
    tagline: 'A new way forward.',
    cardDescription:
      'A future operating-system initiative focused on building a connected digital environment and bringing different GEVIXA products together.',
    modalBody:
      'A future operating-system initiative focused on building a connected digital environment and bringing different GEVIXA products together.',
    ctaLabel: 'Explore Gevixa OS',
    features: [],
    accent: 'violet',
    tier: 'horizon',
  },
};

export const FLAGSHIP_DIVISIONS: DivisionInfo[] = [DIVISIONS.ai, DIVISIONS.studio];
export const CONNECTED_DIVISIONS: DivisionInfo[] = [DIVISIONS.sync, DIVISIONS.space, DIVISIONS.learn];
export const HORIZON_DIVISIONS: DivisionInfo[] = [DIVISIONS.research, DIVISIONS.os];
export const ALL_DIVISIONS: DivisionInfo[] = [
  DIVISIONS.ai,
  DIVISIONS.studio,
  DIVISIONS.sync,
  DIVISIONS.space,
  DIVISIONS.learn,
  DIVISIONS.research,
  DIVISIONS.os,
];

export const EXPERIENCE_NODES: ExperienceNodeInfo[] = [
  {
    id: 'ai',
    title: 'GEVIXA AI',
    summary: 'AI creates intelligent experiences.',
    status: 'LIVE DIVISION',
    detailCopy:
      'AI creates intelligent experiences—bringing thoughtful automation and next-generation digital assistance into everyday workflows.',
    accent: 'blue',
  },
  {
    id: 'studio',
    title: 'GEVIXA STUDIO',
    summary: 'Studio creates digital experiences.',
    status: 'LIVE DIVISION',
    detailCopy:
      'Studio creates digital experiences—turning ambitious ideas into expressive websites, interfaces, and digital products.',
    accent: 'violet',
  },
  {
    id: 'research',
    title: 'GEVIXA RESEARCH',
    summary: 'Research explores future possibilities.',
    status: 'COMING SOON',
    detailCopy:
      'Research explores future possibilities—investigating emerging technologies, open experiments, and next-horizon concepts.',
    accent: 'blue',
  },
  {
    id: 'os',
    title: 'GEVIXA OS',
    summary: 'OS represents a future platform vision.',
    status: 'COMING SOON',
    detailCopy:
      'OS represents a future platform vision—an operating-system initiative designed to unify intelligent tools and human-centered computing.',
    accent: 'violet',
  },
];
