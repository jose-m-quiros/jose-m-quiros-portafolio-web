import type { Project, ProjectImage } from '@/lib/types';

export const blackmonarchOperations: ProjectImage = {
  src: '/projects/bm-operaciones.webp',
  width: 1908,
  height: 954,
  label: 'Operations',
  alt: 'BlackMonarch operations center: a ring with unresolved alerts by severity, totals, events over the last 24 hours and distribution by type.',
  caption: 'Operations center. Real capture from a local environment. The interface is in Spanish.',
};

export const blackmonarchMonitors: ProjectImage = {
  src: '/projects/bm-monitores.webp',
  width: 1908,
  height: 1190,
  label: 'Monitors',
  alt: 'BlackMonarch monitors screen: target availability, global scanner control and one configured target with its findings.',
  caption:
    'Monitors. Real capture from a local environment, with the target hidden. The interface is in Spanish.',
};

export const blackmonarchCalibration: ProjectImage = {
  src: '/projects/bm-calibracion.webp',
  width: 1592,
  height: 762,
  label: 'Calibration',
  alt: 'BlackMonarch Ollama calibration screen: operator feedback, diagnostics, latency budget and false negative control.',
  caption:
    'Local model calibration. Real capture from a local environment. The interface is in Spanish.',
};

export const projects: Project[] = [
  {
    slug: 'blackmonarch',
    name: 'BlackMonarch',
    tier: 'flagship',
    tagline: 'One console to see, understand and respond to what happens on a network.',
    summary:
      'A cybersecurity platform that captures traffic and logs, correlates events, detects anomalies and raises alerts in real time.',
    problem:
      'Signs of an attack are usually scattered across logs, network traffic and applications. On their own they say little, and reviewing them by hand does not scale.',
    solution:
      'A single platform brings those sources together, flags what is unusual and keeps evidence for investigation. The backend separates identity, monitoring, forensics, analysis, response and threat intelligence into modules with their own boundaries.',
    capabilities: [
      {
        title: 'Layered detection',
        text: 'Rules, YARA and behavior models look at the same event from different angles.',
      },
      {
        title: 'Capture on Linux and Windows',
        text: 'Sensors with minimal permissions and PCAPNG export for external tools.',
      },
      {
        title: 'Real-time alerts',
        text: 'The console receives every finding over WebSocket, with no page reload.',
      },
      {
        title: 'AI that stays in-house',
        text: 'Models run locally with Ollama. No data leaves the installation.',
      },
    ],
    stages: [
      {
        title: 'Sources',
        nodes: [
          { name: 'Linux sensor', note: 'Scapy and libpcap' },
          { name: 'Windows sensor', note: 'Npcap' },
          { name: 'Logs and applications', note: 'Files, web monitors and API' },
        ],
      },
      {
        title: 'Ingestion',
        nodes: [
          { name: 'Redis Streams', note: 'Holds events until they are processed' },
          { name: 'FastAPI', note: 'Validates, normalizes and rate-limits' },
        ],
      },
      {
        title: 'Analysis',
        nodes: [
          { name: 'Rules and YARA', note: 'Patterns referenced to MITRE ATT&CK' },
          { name: 'ML and UEBA', note: 'Deviations from usual behavior' },
          { name: 'Threat intelligence', note: 'Reputation and geolocation' },
        ],
      },
      {
        title: 'Response',
        nodes: [
          { name: 'Alerts', note: 'In real time' },
          { name: 'Next.js console', note: 'Dashboards, investigation and map' },
          { name: 'Reports', note: 'Audit output in JSON and PDF' },
        ],
      },
    ],
    stack: [
      'Next.js',
      'Python',
      'FastAPI',
      'SQLAlchemy',
      'PostgreSQL',
      'Redis',
      'Celery',
      'WebSockets',
      'scikit-learn',
      'Ollama',
      'YARA',
      'Scapy',
      'Docker Compose',
      'pytest',
    ],
    scale: [
      { value: 'Over 3,000', label: 'automated tests' },
      { value: 'Over 300', label: 'API routes' },
      { value: '8 modules', label: 'by domain, with boundaries checked on every integration' },
      { value: '33 controls', label: 'for payment auditing based on PCI-DSS' },
    ],
    facts: [
      'More than 3,000 automated tests on Windows and Debian.',
      'Payment audit module with 33 controls based on PCI-DSS v4.0.1 and 97% code coverage.',
      'Critical findings from the audit of its own code, fixed.',
      'In active development. Validated in a local environment, not certified for production.',
    ],
    note: 'The captures are real and were taken in a local environment; sensitive data is hidden. The repository is private; I can show the platform on request.',
    preview: {
      type: 'images',
      images: [blackmonarchOperations, blackmonarchMonitors, blackmonarchCalibration],
    },
  },
  {
    slug: 'sistema-de-parqueos',
    name: 'Parking System',
    tier: 'featured',
    tagline: 'Who came in, where they are and which space is free, on a single screen.',
    summary:
      'A complete solution for running a parking lot: entry and exit control, space management and an interface built for the person at the gate.',
    problem:
      'In a parking lot the same question comes up all day: which spaces are left and which vehicle is in each one. Keeping track from memory or on paper fails exactly when traffic peaks.',
    solution:
      'Every entry takes a space and every exit frees it. The state of the lot reads at a glance, with no lists to search and no one to ask.',
    capabilities: [
      {
        title: 'Entries and exits',
        text: 'Every movement is recorded and updates the state of the lot.',
      },
      {
        title: 'Space management',
        text: 'Availability is derived from occupancy, not from a separate count.',
      },
      {
        title: 'Clear operation',
        text: 'Frequent actions are always in view and always have the same name.',
      },
    ],
    stages: [
      { title: 'Entry', nodes: [{ name: 'Vehicle', note: 'Recorded on arrival' }] },
      { title: 'Space', nodes: [{ name: 'Assignment', note: 'Goes from free to taken' }] },
      { title: 'Exit', nodes: [{ name: 'Release', note: 'The space is free again' }] },
      { title: 'Control', nodes: [{ name: 'Availability', note: 'Visible at all times' }] },
    ],
    stack: [],
    note: 'The board demonstrates the flow with made-up data and was built for this portfolio. It is not a screenshot of the system.',
    preview: { type: 'demo', demo: 'parking' },
  },
  {
    slug: 'matriculas-y-api-vehiculos',
    name: 'Enrollment and Vehicles API',
    tier: 'standard',
    tagline: 'Two C# solutions with rules, screens and data each in their place.',
    summary:
      'An enrollment system and a REST API in ASP.NET Core, with a three-layer architecture, SQL Server and an OpenAPI contract.',
    problem:
      'When screens, rules and data access are mixed together, every change becomes risky and other systems cannot tell how to integrate.',
    solution:
      'Presentation, business logic and data live in separate layers. The API publishes its contract, so its consumers know what to send and what to expect.',
    capabilities: [
      {
        title: 'Three layers',
        text: 'A change on screen touches neither the rules nor the database.',
      },
      {
        title: 'Public contract',
        text: 'Endpoints described with OpenAPI and explorable in Swagger.',
      },
      {
        title: 'Automated delivery',
        text: 'Continuous integration and delivery with GitHub Actions.',
      },
    ],
    stages: [
      {
        title: 'Presentation',
        nodes: [
          { name: 'ASP.NET Core MVC', note: 'Views and controllers' },
          { name: 'REST API', note: 'OpenAPI contract' },
        ],
      },
      { title: 'Business', nodes: [{ name: 'C# services', note: 'Rules and validation' }] },
      { title: 'Data', nodes: [{ name: 'SQL Server', note: 'Relational model' }] },
    ],
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'OpenAPI', 'GitHub Actions'],
  },
  {
    slug: 'control-de-horas',
    name: 'Time Tracker',
    tier: 'standard',
    tagline: 'Hour tracking with cloud backup and a weekly PDF report.',
    summary:
      'A web application to record each person’s entry and exit, calculate weekly totals and deliver the finished report.',
    problem:
      'Adding up hours by hand every week takes time and leaves errors that are hard to trace, especially with shifts that cross midnight.',
    solution:
      'Hours are calculated as they are typed, saved automatically and synced across devices. At the end of the week, the report takes one click.',
    capabilities: [
      {
        title: 'Automatic calculation',
        text: 'Daily and weekly totals, including shifts that end after midnight.',
      },
      {
        title: 'Real-time sync',
        text: 'Changes reach the other devices, and wait in a queue if the connection drops.',
      },
      {
        title: 'Backups and reports',
        text: 'Earlier versions can be restored, with a weekly report in PDF.',
      },
    ],
    stages: [
      { title: 'Entry', nodes: [{ name: 'Browser', note: 'Start and end time per day' }] },
      { title: 'Sync', nodes: [{ name: 'Supabase', note: 'Data and live changes' }] },
      { title: 'Delivery', nodes: [{ name: 'PDF', note: 'Report for the week' }] },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Supabase', 'jsPDF'],
  },
];
