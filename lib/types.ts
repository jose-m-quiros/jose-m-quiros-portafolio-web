export type Locale = 'es' | 'en';

export type ProjectImage = {
  src: string;
  alt: string;
  caption: string;
  /** Nombre corto para el selector de vistas. */
  label: string;
  width: number;
  height: number;
};

export type Stage = {
  title: string;
  nodes: { name: string; note: string }[];
};

/**
 * - flagship: panel a todo el ancho con imagen.
 * - featured: panel a todo el ancho con demostración interactiva.
 * - standard: tarjeta de la cuadrícula «Otros desarrollos».
 */
export type ProjectTier = 'flagship' | 'featured' | 'standard';

export type ProjectPreview =
  | { type: 'images'; images: [ProjectImage, ...ProjectImage[]] }
  | { type: 'demo'; demo: 'parking' };

export type Project = {
  slug: string;
  name: string;
  tier: ProjectTier;
  tagline: string;
  summary: string;
  problem: string;
  solution: string;
  capabilities: { title: string; text: string }[];
  /** Recorrido de la información dentro del sistema. */
  stages: Stage[];
  /** Con la lista vacía, el detalle omite la sección de tecnologías. */
  stack: string[];
  /** Datos comprobables sobre el alcance o el estado del proyecto. */
  facts?: string[];
  /** Cifras comprobadas que se muestran en el panel principal. */
  scale?: { value: string; label: string }[];
  note?: string;
  preview?: ProjectPreview;
  links?: { label: string; href: string }[];
};

export type SpecimenId = 'tokens' | 'motion' | 'patch' | 'states';

export type DesignItem = {
  id: string;
  title: string;
  kind: string;
  rationale: string;
  view: { type: 'image'; image: ProjectImage } | { type: 'specimen'; specimen: SpecimenId };
};

export type ContactField = 'name' | 'email' | 'subject' | 'message';

export type SubmitCopy = { idle: string; sending: string; success: string; error: string };

export type ParkingCopy = {
  title: string;
  free: string;
  plan: string;
  spot: string;
  statusFree: string;
  statusTaken: string;
  enter: string;
  exit: string;
  entered: string;
  left: string;
  full: string;
  empty: string;
  log: string;
  hint: string;
};

/** Etapas por las que pasa una petición. stopsAt es el índice del control que la rechaza. */
export type RequestCopy = {
  label: string;
  request: string;
  response: string;
  caption: string;
  gates: { name: string; check: string }[];
  states: Record<'pending' | 'passed' | 'blocked' | 'skipped', string>;
  cases: {
    id: string;
    label: string;
    stopsAt: number | null;
    status: number;
    title: string;
    body: string;
  }[];
};

export type DetectionCopy = {
  threshold: string;
  window: string;
  caption: string;
  sources: Record<'person' | 'burst' | 'slow', string>;
  /** {s} se sustituye por el segundo de la alerta. */
  verdicts: Record<'detected' | 'missed' | 'quiet' | 'falseAlarm', string>;
  outcomes: Record<'solved' | 'sensitive' | 'blind', string>;
};

export type LedgerCopy = {
  entries: { original: string; altered: string }[];
  previous: string;
  hash: string;
  alter: string;
  restore: string;
  verified: string;
  mismatch: string;
  untrusted: string;
  intact: string;
  /** {n} se sustituye por el número de la entrada alterada. */
  broken: string;
};

export type WorkflowCopy = {
  record: string;
  advance: string;
  restart: string;
  states: { name: string; rule: string }[];
};

export type InterfaceCopy = {
  density: string;
  comfortable: string;
  compact: string;
  grid: string;
  rows: { name: string; detail: string }[];
};

export type SpecimenCopy = {
  tokens: { surface: string; contrast: string; type: string; hint: string };
  motion: { play: string; curve: string; spring: string; hint: string };
  patch: {
    up: string;
    down: string;
    simulate: string;
    running: string;
    port: string;
    steps: { title: string; text: string }[];
  };
  states: { label: string; options: SubmitCopy; button: SubmitCopy; hint: string };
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
    newTab: string;
    previous: string;
    next: string;
    zoomIn: string;
    zoomOut: string;
  };
  nav: {
    specialties: string;
    projects: string;
    security: string;
    designs: string;
    contact: string;
    cta: string;
  };
  hero: {
    headline: string[];
    intro: string;
    primary: string;
    secondary: string;
    pillars: { name: string; text: string }[];
  };
  specialties: {
    title: string;
    lead: string;
    api: { title: string; text: string; demo: RequestCopy };
    detection: { title: string; text: string; demo: DetectionCopy };
    systems: { title: string; text: string; demo: WorkflowCopy };
    interfaces: { title: string; text: string; demo: InterfaceCopy };
    stack: { title: string; text: string; groups: { name: string; items: string[] }[] };
  };
  projects: {
    title: string;
    lead: string;
    others: string;
    open: string;
    openPage: string;
    views: string;
    problem: string;
    solution: string;
    capabilities: string;
    flow: string;
    stack: string;
    facts: string;
    back: string;
    next: string;
    items: Project[];
    parking: ParkingCopy;
  };
  security: {
    title: string;
    lead: string;
    ledger: LedgerCopy & { title: string; text: string };
    risks: { scenario: string; name: string; defense: string }[];
  };
  designs: {
    title: string;
    lead: string;
    open: string;
    rationale: string;
    items: DesignItem[];
    specimens: SpecimenCopy;
  };
  contact: {
    title: string;
    lead: string;
    direct: string;
    fields: Record<ContactField, string>;
    messageHint: string;
    errors: Record<ContactField, string>;
    submit: SubmitCopy;
    sent: { title: string; text: string; again: string };
    failed: string;
    limited: string;
  };
  footer: { rights: string; email: string };
  notFound: { title: string; text: string; back: string };
};
