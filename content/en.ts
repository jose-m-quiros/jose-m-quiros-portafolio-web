import { blackmonarchCalibration, blackmonarchOperations, projects } from '@/content/projects.en';
import type { Content } from '@/lib/types';

export const en: Content = {
  meta: {
    title: 'Jose Quiros | Backend development and cybersecurity',
    description:
      'Backend development with a cybersecurity focus: APIs, data and threat detection. Own projects: BlackMonarch, Parking System and other tools.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Open menu',
    close: 'Close',
    mainNav: 'Main navigation',
    home: 'Home',
    switchLanguage: 'Cambiar a español',
    newTab: 'opens in a new tab',
    previous: 'Previous',
    next: 'Next',
    zoomIn: 'View at full size',
    zoomOut: 'Fit to window',
  },
  nav: {
    specialties: 'Expertise',
    projects: 'Projects',
    security: 'Security',
    designs: 'Designs',
    contact: 'Contact',
    cta: 'Let’s talk',
  },
  hero: {
    headline: ['I build software', 'that defends itself.'],
    intro:
      'I’m Jose Quiros, a backend developer focused on cybersecurity. I create APIs, data models and threat detection, along with the interface that makes it all understandable.',
    primary: 'Explore projects',
    secondary: 'Let’s talk',
    pillars: [
      {
        name: 'Backend development',
        text: 'APIs, data and background jobs that stay up when something fails.',
      },
      {
        name: 'Cybersecurity',
        text: 'Detection, access control and evidence from the first line of code.',
      },
      {
        name: 'Clear interfaces',
        text: 'Screens that turn technical data into decisions.',
      },
    ],
  },
  specialties: {
    title: 'What I do',
    lead: 'Backend and security as the base, with interfaces to match. You can try every piece below.',
    api: {
      title: 'Backend and APIs',
      text: 'Services in Python and C# with clear contracts. A request only reaches the data if it clears every check.',
      demo: {
        label: 'Type of request',
        request: 'POST /orders',
        response: 'Response',
        caption: 'Simulated in the browser, with no server calls.',
        gates: [
          { name: 'Rate limit', check: 'How many requests has this client made?' },
          { name: 'Identity', check: 'Is the session valid and still active?' },
          { name: 'Permissions', check: 'Can this role create orders?' },
          { name: 'Validation', check: 'Does the data meet the contract?' },
          { name: 'Record', check: 'The order is saved and logged.' },
        ],
        states: {
          pending: 'Waiting',
          passed: 'Passed',
          blocked: 'Rejected here',
          skipped: 'Not run',
        },
        cases: [
          {
            id: 'ok',
            label: 'Correct',
            stopsAt: null,
            status: 201,
            title: 'Created',
            body: '{\n  "id": 42,\n  "status": "registered"\n}',
          },
          {
            id: 'session',
            label: 'No session',
            stopsAt: 1,
            status: 401,
            title: 'Unauthorized',
            body: '{\n  "detail": "Sign in first."\n}',
          },
          {
            id: 'role',
            label: 'No permission',
            stopsAt: 2,
            status: 403,
            title: 'Forbidden',
            body: '{\n  "detail": "Missing permission orders:create."\n}',
          },
          {
            id: 'data',
            label: 'Malformed',
            stopsAt: 3,
            status: 422,
            title: 'Invalid data',
            body: '{\n  "field": "quantity",\n  "detail": "Must be greater than 0."\n}',
          },
        ],
      },
    },
    detection: {
      title: 'Threat detection',
      text: 'A rule that is too sensitive fills the console with alerts nobody reads. One that is too loose lets the attack through. Find the setting that catches both attacks without bothering the person who just forgot their password.',
      demo: {
        threshold: 'Failures before alerting',
        window: 'Time window',
        caption:
          'Each bar is a failed sign-in and the circle is a successful one. Sample data and thresholds, based on MITRE ATT&CK technique T1110.',
        sources: {
          person: 'Forgot their password',
          burst: 'Fast attack',
          slow: 'Slow attack',
        },
        verdicts: {
          detected: 'Detected at second {s}',
          missed: 'Goes unnoticed',
          quiet: 'No alert, as it should be',
          falseAlarm: 'False alarm at second {s}',
        },
        outcomes: {
          solved: 'Rule calibrated: it catches both attacks and no alert is wasted.',
          sensitive: 'Too sensitive: it flags someone who just forgot their password.',
          blind: 'At least one attack slips through. Try more time or fewer failures.',
        },
      },
    },
    systems: {
      title: 'Business logic and data',
      text: 'Models and workflows that follow the real operation, with rules the system enforces.',
      demo: {
        record: 'Sample order',
        advance: 'Advance',
        restart: 'Restart',
        states: [
          { name: 'Registered', rule: 'Requires a client and a description.' },
          { name: 'Approved', rule: 'Only people with permission can approve.' },
          { name: 'In progress', rule: 'Needs a person in charge.' },
          { name: 'Closed', rule: 'Stays in the history and can no longer be edited.' },
        ],
      },
    },
    interfaces: {
      title: 'Interfaces and design systems',
      text: 'Next.js, React and TypeScript with accessible components, so technical work makes sense at first glance.',
      demo: {
        density: 'List density',
        comfortable: 'Comfortable',
        compact: 'Compact',
        grid: 'Show grid',
        rows: [
          { name: 'Color', detail: 'Five surfaces' },
          { name: 'Typography', detail: 'One variable family' },
          { name: 'Motion', detail: 'Two behaviors' },
          { name: 'Contrast', detail: 'Measured, AA level' },
        ],
      },
    },
    stack: {
      title: 'What I work with',
      text: 'I choose the tool based on the problem. I have used everything listed here in projects.',
      groups: [
        {
          name: 'Backend',
          items: [
            'Python',
            'FastAPI',
            'C#',
            'ASP.NET Core',
            'Celery',
            'WebSockets',
            'OpenAPI',
            'pytest',
          ],
        },
        {
          name: 'Security',
          items: [
            'WebAuthn',
            'TOTP',
            'JWT',
            'RBAC',
            'YARA',
            'Scapy',
            'Semgrep',
            'Bandit',
            'MITRE ATT&CK',
            'OWASP Top 10',
          ],
        },
        { name: 'Data', items: ['PostgreSQL', 'SQL Server', 'Redis', 'SQLite', 'Supabase'] },
        { name: 'Local AI', items: ['Ollama', 'scikit-learn'] },
        { name: 'Delivery', items: ['Docker Compose', 'GitHub Actions', 'Git'] },
        {
          name: 'Interface',
          items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion'],
        },
      ],
    },
  },
  projects: {
    title: 'My own work',
    lead: 'Systems I conceived, designed and programmed independently.',
    others: 'Other projects',
    open: 'View project',
    openPage: 'Open on its own page',
    views: 'Application views',
    problem: 'The problem',
    solution: 'The solution',
    capabilities: 'Key capabilities',
    flow: 'How information flows',
    stack: 'Technologies',
    facts: 'Verified scope',
    back: 'All projects',
    next: 'Next project',
    items: projects,
    parking: {
      title: 'Occupancy board',
      free: 'free of',
      plan: 'Parking lot plan',
      spot: 'Space',
      statusFree: 'free',
      statusTaken: 'taken',
      enter: 'Record entry',
      exit: 'Record exit',
      entered: 'Entered',
      left: 'Left',
      full: 'Lot full',
      empty: 'Lot empty',
      log: 'Latest movements',
      hint: 'Tap a space to take it or free it.',
    },
  },
  security: {
    title: 'Applied security',
    lead: 'Specific risks and how I solved them in BlackMonarch.',
    ledger: {
      title: 'A log that gives tampering away',
      text: 'Each audit entry stores the SHA-256 hash of the previous one. Alter any of them and see what happens to the rest.',
      entries: [
        { original: '08:02 An account signs in', altered: '09:47 An account signs in' },
        { original: '08:05 A monitor is turned off', altered: '08:05 A monitor is reviewed' },
        { original: '08:09 300 records are exported', altered: '08:09 3 records are exported' },
        { original: '08:12 The account signs out', altered: '08:06 The account signs out' },
      ],
      previous: 'Previous',
      hash: 'Hash',
      alter: 'Alter',
      restore: 'Restore',
      verified: 'Verified',
      mismatch: 'Hash does not match',
      untrusted: 'Not guaranteed',
      intact: 'Chain intact: all four entries check out.',
      broken:
        'Entry {n} no longer matches its hash. The chain breaks there and the change is in plain sight.',
    },
    risks: [
      {
        scenario: 'A monitor points at the internal network',
        name: 'SSRF and DNS switching',
        defense:
          'Every address is resolved and validated before the request, and the connection is pinned to that IP. Changing the DNS afterwards achieves nothing.',
      },
      {
        scenario: 'A log entry hides orders for the AI',
        name: 'Prompt injection',
        defense:
          'Text is scored before it reaches the model. If it looks like an attempt to manipulate it, it is not sent and the case is marked as suspicious.',
      },
      {
        scenario: 'A password is stolen',
        name: 'Account access',
        defense:
          'The password alone is not enough: there is a second factor with TOTP or WebAuthn keys, role-based permissions, lockout after failed attempts and sessions that can be revoked.',
      },
      {
        scenario: 'A scanner is compromised',
        name: 'Least privilege',
        defense:
          'It runs in a read-only container, without the application’s secrets and with a database user limited to the tables it needs.',
      },
      {
        scenario: 'Everything goes down mid-capture',
        name: 'Evidence continuity',
        defense:
          'The sensor writes each frame to disk before sending it, and the queue holds it until it is processed. When it comes back, it resumes what was pending.',
      },
    ],
  },
  designs: {
    title: 'Designs',
    lead: 'Screens, visual systems and components. Open them to look closely or try them out.',
    open: 'Inspect',
    rationale: 'Design rationale',
    items: [
      {
        id: 'operaciones',
        title: 'Operations center',
        kind: 'BlackMonarch screen',
        rationale:
          'The ring first answers how much is unresolved and how serious it is. Totals wait on the right and activity sits below. Gold only marks where you are; the other colors show severity.',
        view: { type: 'image', image: blackmonarchOperations },
      },
      {
        id: 'movimiento',
        title: 'Curve and spring',
        kind: 'Motion study',
        rationale:
          'A curve suits what enters the scene; a spring suits what responds to an action. With only two behaviors, the whole interface feels like one thing.',
        view: { type: 'specimen', specimen: 'motion' },
      },
      {
        id: 'sistema-visual',
        title: 'Obsidian and platinum',
        kind: 'This site’s visual system',
        rationale:
          'Depth comes from barely different surfaces and one-pixel borders, with no colored shadows. The contrast of every text is measured, not guessed.',
        view: { type: 'specimen', specimen: 'tokens' },
      },
      {
        id: 'panel-de-parcheo',
        title: 'Patch panel',
        kind: 'Interactive component',
        rationale:
          'Ninety-six ports fit in one glance because only the failing one changes color. The rest stay quiet while the failure is told step by step.',
        view: { type: 'specimen', specimen: 'patch' },
      },
      {
        id: 'estados-de-envio',
        title: 'Submit states',
        kind: 'Form component',
        rationale:
          'The button says what is happening in the same place it was pressed. It keeps its size across states, so nothing around it moves.',
        view: { type: 'specimen', specimen: 'states' },
      },
      {
        id: 'calibracion',
        title: 'AI calibration',
        kind: 'BlackMonarch screen',
        rationale:
          'Each tool explains what it changes before anyone touches it. The main action is gold; the one that erases what was learned is red and set apart.',
        view: { type: 'image', image: blackmonarchCalibration },
      },
    ],
    specimens: {
      tokens: {
        surface: 'Surface',
        contrast: 'Contrast with the main text',
        type: 'Mona Sans, width axis at 112%',
        hint: 'Choose a surface to measure its contrast.',
      },
      motion: {
        play: 'Play',
        curve: 'Editorial curve',
        spring: 'Spring',
        hint: 'Both travel the same distance.',
      },
      patch: {
        up: '96 of 96 ports with link',
        down: 'Port {n} has no link',
        simulate: 'Simulate a failure',
        running: 'Handling the failure',
        port: 'Port',
        steps: [
          { title: 'Detection', text: 'Monitoring flags the port that lost its link.' },
          { title: 'Diagnosis', text: 'Cable, configuration and device are checked.' },
          { title: 'Fix', text: 'The change is applied or the port is isolated.' },
          { title: 'Verification', text: 'Closed once the link is confirmed to be back.' },
        ],
      },
      states: {
        label: 'Button state',
        options: { idle: 'Idle', sending: 'Sending', success: 'Success', error: 'Error' },
        button: {
          idle: 'Send message',
          sending: 'Sending',
          success: 'Message sent',
          error: 'Try sending again',
        },
        hint: 'The same button the contact form uses.',
      },
    },
  },
  contact: {
    title: 'What do you need to build or protect?',
    lead: 'Tell me the problem and where it stands. I will reply by email.',
    direct: 'Also through',
    fields: { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' },
    messageHint: 'What you want to solve, for whom, and whether you have a date in mind.',
    errors: {
      name: 'Enter at least 2 characters.',
      email: 'Check the email: name@domain.com.',
      subject: 'Enter at least 3 characters.',
      message: 'Enter a message between 10 and 2000 characters.',
    },
    submit: {
      idle: 'Send message',
      sending: 'Sending',
      success: 'Message sent',
      error: 'Try sending again',
    },
    sent: {
      title: 'Message sent',
      text: 'Thank you for writing. I will reply to the email you gave.',
      again: 'Send another message',
    },
    failed: 'The message was not sent. Try again or write directly to',
    limited: 'There were several attempts in a row. Wait a minute and try again.',
  },
  footer: { rights: 'All rights reserved.', email: 'Email' },
  notFound: {
    title: 'This page does not exist',
    text: 'The link may have changed with the new structure of the site.',
    back: 'Go to the home page',
  },
};
