import type { Content } from '@/lib/types';

export const en: Content = {
  meta: {
    title: 'Jose Manuel Quiros | Networks and cybersecurity',
    description:
      'Networking and cybersecurity skills shown through projects: BlackMonarch, a SIEM-lite platform in Python, traffic capture, spikedtech.dev and technical documentation.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    mainNav: 'Main navigation',
    home: 'Home',
    switchLanguage: 'Cambiar a español',
    switchTheme: 'Switch between light and dark theme',
    readCase: 'Read the case',
    allCases: 'All projects',
    nextCase: 'Next case',
    verify: 'Verify on Credly',
    newTab: 'opens in a new tab',
    problem: 'Need',
    objective: 'Goal',
    architecture: 'Architecture',
    method: 'Procedure',
    results: 'Results and contributions',
    evidence: 'Evidence',
    tech: 'Technologies',
    role: 'Role',
    org: 'Context',
    period: 'Period',
    skills: 'Skills',
  },
  hero: {
    headline: 'I configure and monitor networks. I build tools to defend them.',
    intro:
      'I study Information Security Engineering. Here I show my networking and cybersecurity skills through projects you can explore: BlackMonarch, a SIEM-lite platform in Python, and the spikedtech.dev website.',
    ctaCase: 'See BlackMonarch',
    ctaContact: 'Contact me',
  },
  rack: {
    label: 'Four 24-port panels to simulate a link failure.',
    statusUp: '96 of 96 ports with link',
    statusDown: 'Port {n} has no link',
    simulate: 'Simulate a failure',
    running: 'Handling the failure…',
    note: 'Illustrative simulation of how to handle a link failure. It does not represent a real network.',
    steps: [
      {
        title: 'Detection',
        text: 'Monitoring flags that the port lost its link.',
      },
      {
        title: 'Diagnosis',
        text: 'Cable, port configuration and connected device are checked.',
      },
      {
        title: 'Fix',
        text: 'The change is applied or the affected port is isolated.',
      },
      {
        title: 'Verification',
        text: 'It closes only once the link is confirmed as restored.',
      },
    ],
  },
  profile: {
    title: 'Profile',
    paragraphs: [
      'My two main areas go together: making a network work and noticing when something happens on it that should not. Configuration, monitoring and diagnosis on one side; detection, analysis and hardening on the other.',
      'Alongside them I develop in Python, automate tasks and document what I build. BlackMonarch brings all of that into one project.',
    ],
    panelTitle: 'What backs each skill',
    panelHint: 'Pick an area to see the project that shows it.',
    proofs: [
      {
        label: 'Network capture and analysis',
        href: '/proyectos/captura-de-red',
        why: {
          net: 'Linux and Windows sensors with BPF filters',
          data: 'Per-session analysis and PCAPNG export',
        },
      },
      {
        label: 'BlackMonarch',
        href: '/proyectos/blackmonarch',
        why: {
          net: 'Services separated into Docker networks',
          sec: 'Event correlation, UEBA and alert response',
          ai: 'ML detection and inference on local models',
          dev: 'FastAPI backend with a modular DDD architecture',
          data: 'Dashboards and audit reports in JSON and PDF',
        },
      },
      {
        label: 'spikedtech.dev',
        href: '/proyectos/spikedtech-dev',
        why: {
          net: 'Own domain and controlled HTTP responses',
          sec: 'Security headers: CSP, HSTS and more',
          dev: 'Static site in Next.js and TypeScript',
        },
      },
      {
        label: 'com.Yuli.Shield',
        href: '/proyectos/yuli-shield',
        why: {
          sec: 'Malware detection testing on Android',
          ai: 'Automated test cases in Python and Bash',
        },
      },
      {
        label: 'Enrollment system and Vehicles API',
        href: '/proyectos/matriculas-y-api-vehiculos',
        why: {
          dev: '3-tier MVC, documented REST API and CI/CD',
          data: 'Relational model in SQL Server',
        },
      },
      {
        label: 'Technical documentation',
        href: '/#documentacion',
        why: {
          net: 'Architecture and operations runbook',
          sec: 'Recovery and response runbooks',
          data: 'Validation reports with evidence',
        },
      },
    ],
  },
  specialties: {
    net: {
      area: 'net',
      id: 'redes',
      nav: 'Networks',
      title: 'Networks and infrastructure',
      lead: 'Knowing what happens on the network and why: configure, monitor, capture traffic and diagnose.',
      skills: [
        {
          label: 'Network technologies',
          items: 'Cisco Catalyst SD-WAN, LAN/WAN, TCP/IP, CCNA fundamentals',
        },
        {
          label: 'Monitoring and diagnosis',
          items: 'Devices, links and services; connectivity and availability testing',
        },
        { label: 'Traffic analysis', items: 'Scapy, libpcap, Npcap, BPF filters, PCAPNG export' },
        {
          label: 'Infrastructure',
          items:
            'Docker Compose networks, Linux, Windows Server, preventive and corrective maintenance',
        },
      ],
    },
    sec: {
      area: 'sec',
      id: 'ciberseguridad',
      nav: 'Cybersecurity',
      title: 'Cybersecurity',
      lead: 'A defensive focus with SOC fundamentals. I practice it by building and auditing my own systems.',
      skills: [
        {
          label: 'SOC operations',
          items:
            'SOC/SIEM fundamentals, event correlation, threat intelligence, anomaly detection (UEBA)',
        },
        {
          label: 'Vulnerabilities',
          items: 'Code analysis and remediation: SQLi, SSRF, IDOR; OWASP Top 10',
        },
        { label: 'Access control', items: 'JWT, MFA, RBAC, hardening' },
        { label: 'Compliance', items: 'Controls based on PCI-DSS v4.0.1' },
      ],
    },
    ai: {
      area: 'ai',
      id: 'ia-automatizacion',
      nav: 'AI',
      title: 'Artificial intelligence and automation',
      lead: 'I use automation to remove repetitive work, and AI to prioritize what a person should review first.',
      skills: [
        { label: 'Automation', items: 'Python, Bash, PowerShell, Celery' },
        {
          label: 'Machine learning',
          items: 'Anomaly detection with scikit-learn, behavior baselines (UEBA)',
        },
        {
          label: 'Generative AI',
          items: 'Local models with Ollama, retrieval-augmented generation (RAG)',
        },
      ],
    },
    dev: {
      area: 'dev',
      id: 'software',
      nav: 'Software',
      title: 'Software development and architecture',
      lead: 'Backend first: APIs with clear contracts, business rules kept apart from infrastructure, and tests that run on their own.',
      skills: [
        { label: 'Backend', items: 'Python, FastAPI, SQLAlchemy, C#, ASP.NET Core' },
        {
          label: 'Design',
          items: 'REST APIs, OpenAPI/Swagger, modular DDD architecture, 3-tier MVC',
        },
        { label: 'Quality', items: 'pytest, GitHub Actions, CI/CD, Git' },
        { label: 'Frontend', items: 'TypeScript, React, Next.js' },
      ],
    },
    data: {
      area: 'data',
      id: 'datos-reportes',
      nav: 'Data',
      title: 'Data and reporting',
      lead: 'Data is useful when someone can decide with it. I model the information and deliver it in the format its reader needs.',
      skills: [
        { label: 'Modeling and databases', items: 'SQL, SQL Server, MySQL, PostgreSQL, SQLite' },
        {
          label: 'Analysis',
          items: 'Data classification and validation with Python, indicators and dashboards',
        },
        {
          label: 'Documentation',
          items: 'Technical implementation and closing reports, traceability',
        },
      ],
    },
  },
  blackmonarch: {
    explorerTitle: 'The path of an event',
    explorerHint: 'Pick a stage to see which components take part.',
  },
  complementary: {
    title: 'Complementary skills',
    lead: 'What goes alongside networks and security: automating, programming and turning data into reports.',
    links: {
      ai: {
        label: 'See the AI inside BlackMonarch',
        href: '/proyectos/blackmonarch#arquitectura',
      },
      dev: {
        label: 'See the enrollment system and API',
        href: '/proyectos/matriculas-y-api-vehiculos',
      },
      data: {
        label: 'See the technical documentation',
        href: '/#documentacion',
      },
    },
  },
  docs: {
    nav: 'Documentation',
    title: 'Technical documentation',
    lead: 'Documenting is part of the job. This is the documentation I maintain for BlackMonarch.',
    items: [
      { name: 'Current architecture', text: 'Components, data flows and known limits.' },
      {
        name: 'Architecture decision records (ADR)',
        text: 'What was decided, which alternatives existed and what follows from it.',
      },
      { name: 'Operations runbooks', text: 'Recovery and incident response procedures.' },
      {
        name: 'Validation reports',
        text: 'Dated tests, with their evidence and what was left unverified.',
      },
    ],
    note: 'The repository is private. I can show the documents on request.',
  },
  cases: [
    {
      slug: 'captura-de-red',
      area: 'net',
      title: 'Network traffic capture and analysis',
      shortTitle: 'Network capture and analysis',
      org: 'BlackMonarch component',
      role: 'Developer',
      period: '2026 – In active development',
      summary:
        'Linux and Windows sensors that capture authorized traffic and organize it into sessions for analysis.',
      problem:
        'Investigating an incident means seeing the real network traffic and keeping it as evidence.',
      objective:
        'Capture on Linux and Windows with minimal permissions, keep the evidence and analyze it in real time.',
      architecture:
        'Sensors run apart from the platform services, with permissions limited to capture, and hand the traffic over for analysis.',
      stages: [
        {
          title: 'Interfaces',
          nodes: [
            { name: 'Linux', note: 'Scapy and libpcap' },
            { name: 'Windows', note: 'Npcap' },
          ],
        },
        {
          title: 'Sensor',
          nodes: [
            { name: 'BPF filter', note: 'Narrows what is captured' },
            { name: 'Safekeeping', note: 'Preserves the evidence' },
          ],
        },
        { title: 'Analysis', nodes: [{ name: 'Sessions', note: 'Risk and threats per session' }] },
        { title: 'Output', nodes: [{ name: 'PCAPNG', note: 'Export for external tools' }] },
      ],
      method: [
        'Give the sensor only the permissions capture needs.',
        'Limit capture to authorized networks and flows.',
        'Keep the evidence without deleting earlier captures.',
        'Validate capture and stopping on both platforms.',
      ],
      results: [
        'Live capture on Linux and Windows.',
        'Evidence exportable in a standard format.',
        'Seeing traffic from other machines requires an observation point, such as TAP or SPAN.',
      ],
      tech: ['Python', 'Scapy', 'libpcap', 'Npcap', 'BPF', 'PCAPNG'],
      images: [
        {
          src: '/projects/blackmonarch-captura.webp',
          width: 1440,
          height: 900,
          alt: 'Recreation of the BlackMonarch network capture screen with demo data: traffic, protocols and a packet list with a possible port scan.',
          caption: 'Network capture. Screen recreated with demo data. The interface is in Spanish.',
        },
      ],
    },
    {
      slug: 'blackmonarch',
      area: 'sec',
      title: 'BlackMonarch, a SIEM-lite cybersecurity platform',
      shortTitle: 'BlackMonarch',
      org: 'Own project',
      role: 'Developer',
      period: '2026 – In active development',
      summary:
        'Captures traffic and logs, correlates events, detects anomalies and raises real-time alerts from a single platform.',
      problem:
        'Signs of an attack are usually scattered across logs, network traffic and applications. On their own they say little, and reviewing them by hand does not scale.',
      objective:
        'Bring those sources into one platform that correlates events, flags anomalies and keeps reliable evidence for investigation.',
      architecture:
        'Containerized services with Docker Compose. A FastAPI backend separates the identity, monitoring, forensics, analysis, response and threat intelligence contexts through a modular DDD architecture.',
      stages: [
        {
          title: 'Sources',
          nodes: [
            { name: 'Linux sensor', note: 'Capture with Scapy and libpcap' },
            { name: 'Windows sensor', note: 'Native capture with Npcap' },
            { name: 'Logs and applications', note: 'Files, web monitors and API' },
          ],
        },
        {
          title: 'Ingestion',
          nodes: [
            { name: 'Redis Streams', note: 'Holds capture events until they are processed' },
            { name: 'FastAPI', note: 'Validates, normalizes and applies rate limits' },
          ],
        },
        {
          title: 'Analysis',
          nodes: [
            { name: 'Rules and YARA', note: 'Known patterns, referenced to MITRE ATT&CK' },
            { name: 'ML and UEBA', note: 'Deviations from usual behavior' },
            { name: 'Threat intelligence', note: 'Indicator reputation and geolocation' },
            { name: 'Local model', note: 'Analysis support with Ollama, without sending data out' },
          ],
        },
        {
          title: 'Persistence',
          nodes: [
            { name: 'Database', note: 'Events, findings and history' },
            { name: 'Audit trail', note: 'Records with cryptographic integrity' },
          ],
        },
        {
          title: 'Response',
          nodes: [
            { name: 'Alerts', note: 'In real time over WebSocket' },
            { name: 'Next.js console', note: 'Dashboards, investigation and threat map' },
            { name: 'Reports', note: 'Audit output in JSON and PDF' },
          ],
        },
      ],
      method: [
        'Separate domain from infrastructure in each context, with tests that guard those boundaries.',
        'Protect access with JWT, MFA, RBAC, rate limiting and brute-force defense.',
        'Audit the code itself for SQLi, SSRF, IDOR, insecure deserialization and LFI/RCE.',
        'Prioritize findings by risk, fix the critical ones and add regression tests.',
        'Validate every change with automated tests on Windows and Debian.',
      ],
      results: [
        'More than 3,000 automated tests on Windows and Debian.',
        'Payment audit module with 33 controls based on PCI-DSS v4.0.1.',
        '97% code coverage in that module.',
        'Remediation of the critical findings from the audit of its own code.',
        'Current scope: validated in a local environment, not certified for production.',
      ],
      tech: [
        'Python',
        'FastAPI',
        'SQLAlchemy',
        'Celery',
        'Redis',
        'WebSockets',
        'PostgreSQL',
        'Scapy',
        'YARA',
        'scikit-learn',
        'Ollama',
        'Next.js',
        'Docker Compose',
        'pytest',
      ],
      images: [
        {
          src: '/projects/blackmonarch-operaciones.webp',
          width: 1440,
          height: 900,
          alt: 'Recreation of the BlackMonarch operations center with demo data: indicators, events per hour, distribution by type and recent alerts.',
          caption:
            'Operations center. Screen recreated with demo data. The interface is in Spanish.',
        },
      ],
      evidenceNote:
        'The screens are recreations with made-up data, so no information from the application is exposed. The repository is private and I can show the platform on request.',
    },
    {
      slug: 'spikedtech-dev',
      website: 'https://spikedtech.dev',
      area: 'sec',
      title: 'spikedtech.dev: a site with security handled in its configuration',
      shortTitle: 'spikedtech.dev',
      org: 'SPIKEDTECH',
      role: 'Cybersecurity and backend lead',
      period: '2025 – Present',
      summary:
        'The SPIKEDTECH website, with a content security policy, HSTS and a maintenance mode that responds correctly.',
      problem:
        'A public site is exposed to content injection, to being framed by other pages and to unencrypted connections.',
      objective:
        'Publish with the smallest possible attack surface and stay in control even during maintenance.',
      architecture:
        'Next.js builds the pages statically, with no API routes or forms, and they are deployed on Vercel with their own domain. Security headers apply to every route.',
      stages: [
        {
          title: 'Domain',
          nodes: [{ name: 'spikedtech.dev', note: 'Encrypted connections enforced with HSTS' }],
        },
        { title: 'Delivery', nodes: [{ name: 'Static site', note: 'No API or forms to attack' }] },
        {
          title: 'Protection',
          nodes: [
            { name: 'CSP', note: 'Blocks external origins and plugins' },
            { name: 'Headers', note: 'No framing, no type sniffing, restricted permissions' },
          ],
        },
        {
          title: 'Maintenance',
          nodes: [{ name: 'HTTP 503', note: 'With Retry-After and no indexing' }],
        },
      ],
      method: [
        'Define the content policy from what the site actually loads.',
        'Apply HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy and Permissions-Policy.',
        'Build the maintenance mode as a self-contained response.',
      ],
      results: [
        'Security headers on every route.',
        'No API or form surface.',
        'Maintenance that tells browsers and search engines it is temporary.',
      ],
      tech: ['Next.js', 'TypeScript', 'CSP', 'HSTS', 'Vercel'],
    },
    {
      slug: 'yuli-shield',
      area: 'sec',
      title: 'com.Yuli.Shield, detection and protection for Android',
      shortTitle: 'com.Yuli.Shield',
      org: 'Collaboration',
      role: 'Security testing',
      period: 'Active beta',
      summary:
        'Malware and suspicious traffic detection testing, with documented findings and automated cases.',
      problem:
        'A protection app is only useful if it detects what it claims to detect. That has to be checked against malicious apps and suspicious traffic, and repeated for every version.',
      objective:
        'Evaluate the detection capability of the app and deliver findings the team can reproduce.',
      architecture: 'My part is the testing cycle, not the development of the app.',
      stages: [
        {
          title: 'Sample',
          nodes: [
            { name: 'Malicious apps', note: 'Behavior analysis' },
            { name: 'Suspicious traffic', note: 'Detection cases' },
          ],
        },
        { title: 'Test', nodes: [{ name: 'Automated cases', note: 'Python and Bash' }] },
        {
          title: 'Cross-check',
          nodes: [{ name: 'Threat intelligence APIs', note: 'Indicator lookups' }],
        },
        { title: 'Delivery', nodes: [{ name: 'Findings', note: 'Documented for the team' }] },
      ],
      method: [
        'Analyze malicious apps and prepare the test cases.',
        'Run malware and suspicious traffic detection tests.',
        'Automate repeatable cases in Python and Bash.',
        'Cross-check results with threat intelligence APIs and document the findings.',
      ],
      results: [
        'Documented detection findings.',
        'Automated, repeatable test cases.',
        'Tests integrated with threat intelligence APIs.',
      ],
      tech: ['Python', 'Bash', 'Android', 'Threat intelligence APIs'],
    },
    {
      slug: 'matriculas-y-api-vehiculos',
      area: 'dev',
      title: 'Enrollment System and Vehicles REST API',
      shortTitle: 'Enrollment system and Vehicles API',
      org: 'Development projects',
      role: 'Developer',
      period: '',
      summary:
        'Two C# and ASP.NET Core solutions with a layered architecture, SQL Server and an OpenAPI contract.',
      problem:
        'When screens, rules and data access are mixed together, every change becomes risky and other systems cannot tell how to integrate.',
      objective:
        'Build applications with separate responsibilities, a documented API and automated delivery.',
      architecture:
        'MVC with three layers: presentation, business logic and data access. The API is described with OpenAPI and can be explored in Swagger.',
      stages: [
        {
          title: 'Presentation',
          nodes: [
            { name: 'ASP.NET Core MVC', note: 'Views and controllers' },
            { name: 'REST API', note: 'Swagger/OpenAPI contract' },
          ],
        },
        { title: 'Business', nodes: [{ name: 'C# services', note: 'Rules and validation' }] },
        { title: 'Data', nodes: [{ name: 'SQL Server', note: 'Relational model' }] },
        {
          title: 'Delivery',
          nodes: [{ name: 'GitHub Actions', note: 'Continuous integration and delivery' }],
        },
      ],
      method: [
        'Separate presentation, business logic and data access.',
        'Define and document the endpoints with Swagger/OpenAPI.',
        'Automate integration and delivery with GitHub Actions.',
      ],
      results: [
        '3-tier MVC architecture.',
        'An API documented for its consumers.',
        'CI/CD with GitHub Actions.',
      ],
      tech: ['C#', 'ASP.NET Core', 'SQL Server', 'Swagger/OpenAPI', 'GitHub Actions'],
    },
  ],
  education: {
    title: 'Education and certifications',
    lead: 'A degree in progress and credentials that can be checked one by one.',
    studies: [
      {
        title: "Bachelor's Degree in Information Security Engineering",
        school: 'Universidad Fidélitas',
        period: '2025 – Present',
        text: 'In progress, 33% of the curriculum completed.',
      },
      {
        title: 'Technical Diploma in Web Development',
        school: 'Colegio Técnico Profesional de Atenas',
        period: '2024',
        text: 'Graduated.',
      },
    ],
    coursesLabel: 'Relevant university courses',
    courses: 'Operating Systems, Advanced Programming, Databases, Software Documentation.',
    certsTitle: 'Verifiable credentials',
    certsNote:
      'Each one links to its record on Credly. The Cisco ones are Cisco Networking Academy courses, not professional certification exams.',
    filterLabel: 'Filter credentials by specialty',
    all: 'All',
    profiles: 'Full profiles on Credly',
  },
  stack: {
    title: 'Technologies and tools',
    lead: 'Split into what I apply, what I have used in projects and what I am studying.',
    columns: {
      area: 'Field',
      practice: 'Hands-on skills',
      projects: 'In projects',
      training: 'In training',
    },
    rows: [
      {
        area: 'net',
        name: 'Networks',
        practice: 'Cisco Catalyst SD-WAN, LAN/WAN, TCP/IP, monitoring and diagnosis',
        projects: 'Scapy, libpcap, Npcap, BPF filters',
        training: 'IPv4/IPv6 addressing, subnetting, switching, VPC networks on Google Cloud',
      },
      {
        area: 'sec',
        name: 'Cybersecurity',
        practice: 'Asset management, incident diagnosis and escalation',
        projects: 'OWASP Top 10, YARA, MITRE ATT&CK, JWT, MFA, RBAC, PCI-DSS controls',
        training: 'QRadar, Wireshark, Nmap, threat hunting, penetration testing',
      },
      {
        area: null,
        name: 'Systems and cloud',
        practice: 'Windows, Windows Server, hardware and firmware',
        projects: 'Docker Compose, Debian, PowerShell, GitHub Actions, Vercel',
        training: 'Google Cloud, Terraform, Linux administration',
      },
      {
        area: 'ai',
        name: 'AI and automation',
        practice: 'Python scripts',
        projects: 'scikit-learn, Ollama, RAG, Celery, Bash',
        training: 'Data preparation for ML, generative AI',
      },
      {
        area: 'dev',
        name: 'Software',
        practice: 'Python, JavaScript and Git',
        projects:
          'FastAPI, SQLAlchemy, ASP.NET Core, C#, WebSockets, OpenAPI, Next.js, React, TypeScript, pytest',
        training: 'Advanced programming, software documentation',
      },
      {
        area: 'data',
        name: 'Data and reporting',
        practice: 'Technical reports and traceability',
        projects: 'SQL Server, PostgreSQL, SQLite, Redis, Supabase, PDF and JSON reports',
        training: 'MySQL, data analysis, Excel, Tableau',
      },
    ],
  },
  contact: {
    title: 'Contact',
    lead: 'Want to talk about networks, security or any of these projects? Write to me.',
    email: 'Email',
    location: 'Location',
    locationValue: 'Atenas, Costa Rica',
    name: 'Name',
    mail: 'Email address',
    subject: 'Subject',
    message: 'Message',
    messageHint: 'Your project or question, and the best way to reply to you.',
    send: 'Send message',
    sending: 'Sending…',
    success: 'Message sent. I will reply by email.',
    error: 'The message could not be sent. Try again or write directly to',
  },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may have changed with the new site structure.',
    back: 'Go to the home page',
  },
};
