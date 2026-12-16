export type Locale = 'es' | 'en';

/** Cada especialidad tiene un color de cable propio en todo el sitio. */
export type Area = 'net' | 'sec' | 'ai' | 'dev' | 'data';

export type Stage = {
  title: string;
  nodes: { name: string; note: string }[];
};

export type CaseStudy = {
  slug: string;
  area: Area;
  title: string;
  shortTitle: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  problem: string;
  objective: string;
  architecture: string;
  stages: Stage[];
  method: string[];
  results: string[];
  tech: string[];
  evidenceNote?: string;
  website?: string;
  images?: { src: string; alt: string; caption: string; width: number; height: number }[];
};

export type Specialty = {
  area: Area;
  id: string;
  nav: string;
  title: string;
  lead: string;
  skills: { label: string; items: string }[];
};

export type Proof = {
  label: string;
  href: string;
  /** Qué demuestra esta evidencia en cada especialidad. */
  why: Partial<Record<Area, string>>;
};

export type Content = {
  meta: { title: string; description: string };
  ui: {
    skip: string;
    menu: string;
    close: string;
    mainNav: string;
    home: string;
    switchLanguage: string;
    switchTheme: string;
    readCase: string;
    allCases: string;
    nextCase: string;
    verify: string;
    newTab: string;
    problem: string;
    objective: string;
    architecture: string;
    method: string;
    results: string;
    evidence: string;
    tech: string;
    role: string;
    org: string;
    period: string;
    skills: string;
  };
  hero: {
    headline: string;
    intro: string;
    ctaCase: string;
    ctaContact: string;
  };
  rack: {
    label: string;
    statusUp: string;
    statusDown: string;
    simulate: string;
    running: string;
    note: string;
    steps: { title: string; text: string }[];
  };
  profile: {
    title: string;
    paragraphs: string[];
    panelTitle: string;
    panelHint: string;
    proofs: Proof[];
  };
  specialties: Record<Area, Specialty>;
  blackmonarch: { explorerTitle: string; explorerHint: string };
  complementary: {
    title: string;
    lead: string;
    links: Record<'ai' | 'dev' | 'data', { label: string; href: string }>;
  };
  docs: {
    nav: string;
    title: string;
    lead: string;
    items: { name: string; text: string }[];
    note: string;
  };
  cases: CaseStudy[];
  education: {
    title: string;
    lead: string;
    studies: { title: string; school: string; period: string; text: string }[];
    coursesLabel: string;
    courses: string;
    certsTitle: string;
    certsNote: string;
    filterLabel: string;
    all: string;
    profiles: string;
  };
  stack: {
    title: string;
    lead: string;
    columns: { area: string; practice: string; projects: string; training: string };
    rows: {
      area: Area | null;
      name: string;
      practice: string;
      projects: string;
      training: string;
    }[];
  };
  contact: {
    title: string;
    lead: string;
    email: string;
    location: string;
    locationValue: string;
    name: string;
    mail: string;
    subject: string;
    message: string;
    messageHint: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  notFound: { title: string; text: string; back: string };
};
