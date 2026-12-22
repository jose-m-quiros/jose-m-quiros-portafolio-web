import { blackmonarchCapture, blackmonarchOperations, projects } from '@/content/projects.en';
import type { Content } from '@/lib/types';

export const en: Content = {
  meta: {
    title: 'Jose Quiros | Custom software, web and interfaces',
    description:
      'Full-stack development, custom management systems and interface design. Own projects: BlackMonarch, Parking System and other tools.',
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
    designs: 'Designs',
    contact: 'Contact',
    cta: 'Let’s talk',
  },
  hero: {
    headline: ['I design and build', 'custom software.'],
    intro:
      'I’m Jose Quiros, a full-stack developer. I create management systems, web applications and complete interfaces, from the data model to the last state of a button.',
    primary: 'Explore projects',
    secondary: 'Let’s talk',
    pillars: [
      {
        name: 'Full-stack development',
        text: 'Interface, API and database solved as a single product.',
      },
      {
        name: 'Custom systems',
        text: 'Platforms that follow the real operation, with its rules and exceptions.',
      },
      {
        name: 'UI/UX design',
        text: 'Screens that are clear, accessible and consistent from start to finish.',
      },
    ],
  },
  specialties: {
    title: 'What I do',
    lead: 'Three areas I work on together, so a product is as well resolved inside as it is outside.',
    web: {
      title: 'Web architecture and development',
      text: 'Fast, scalable applications, typed end to end with Next.js, React and TypeScript.',
      demo: {
        caption: 'Excerpt from this site’s code',
        label: 'Where the contract is used',
        uses: [
          { id: 'form', label: 'Form', text: 'Points out the error in the field before sending.' },
          {
            id: 'route',
            label: 'API route',
            text: 'Rejects on the server whatever does not comply.',
          },
          {
            id: 'types',
            label: 'Types',
            text: 'If the contract changes, the compiler shows what to adjust.',
          },
        ],
      },
    },
    systems: {
      title: 'Management systems and business logic',
      text: 'Complete platforms from scratch: operational control, complex flows, APIs and data handling.',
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
      title: 'Interface design and design systems',
      text: 'Accessible components with Radix and shadcn/ui, micro-interactions and product-grade aesthetics.',
      demo: {
        density: 'List density',
        comfortable: 'Comfortable',
        compact: 'Compact',
        grid: 'Show grid',
        rows: [
          { name: 'Color', detail: 'Five surfaces' },
          { name: 'Typography', detail: 'One variable family' },
          { name: 'Motion', detail: 'Two behaviors' },
        ],
      },
    },
    stack: {
      title: 'What I work with',
      text: 'I choose the tool based on the problem. I have used everything listed here in projects.',
      groups: [
        {
          name: 'Interface',
          items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion'],
        },
        {
          name: 'Server',
          items: ['Python', 'FastAPI', 'C#', 'ASP.NET Core', 'WebSockets', 'OpenAPI'],
        },
        { name: 'Data', items: ['PostgreSQL', 'SQL Server', 'SQLite', 'Redis', 'Supabase'] },
        { name: 'Security', items: ['JWT', 'MFA', 'RBAC', 'CSP', 'OWASP Top 10'] },
        { name: 'Delivery', items: ['Git', 'GitHub Actions', 'Docker Compose', 'pytest'] },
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
          'What is urgent reads first: four indicators on top, the trend in the middle and the alerts below, with the detail needed to act. Red is reserved for what demands attention.',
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
        id: 'captura',
        title: 'Network capture',
        kind: 'BlackMonarch screen',
        rationale:
          'The technical table keeps fixed columns and aligned figures for effortless comparison. Color identifies the protocol, and the possible scan appears next to the title instead of buried in rows.',
        view: { type: 'image', image: blackmonarchCapture },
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
    title: 'What do you need to build?',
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
