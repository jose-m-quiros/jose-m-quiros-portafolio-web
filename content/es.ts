import type { Content } from '@/lib/types';

export const es: Content = {
  meta: {
    title: 'Jose Manuel Quiros | Redes y ciberseguridad',
    description:
      'Habilidades en redes y ciberseguridad demostradas con proyectos: BlackMonarch, plataforma SIEM-lite en Python, captura de tráfico, spikedtech.dev y documentación técnica.',
  },
  ui: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    close: 'Cerrar',
    mainNav: 'Navegación principal',
    home: 'Inicio',
    switchLanguage: 'Switch to English',
    switchTheme: 'Cambiar entre tema claro y oscuro',
    readCase: 'Ver el caso',
    allCases: 'Todos los proyectos',
    nextCase: 'Siguiente caso',
    verify: 'Verificar en Credly',
    newTab: 'se abre en otra pestaña',
    problem: 'Necesidad',
    objective: 'Objetivo',
    architecture: 'Arquitectura',
    method: 'Procedimiento',
    results: 'Resultados y aportes',
    evidence: 'Evidencia',
    tech: 'Tecnologías',
    role: 'Rol',
    org: 'Contexto',
    period: 'Período',
    skills: 'Competencias',
  },
  hero: {
    headline: 'Configuro y monitoreo redes. Construyo herramientas para defenderlas.',
    intro:
      'Estudio Ingeniería en Seguridad Informática. Aquí muestro mis habilidades en redes y ciberseguridad con proyectos que se pueden recorrer: BlackMonarch, una plataforma tipo SIEM-lite en Python, y el sitio spikedtech.dev.',
    ctaCase: 'Ver BlackMonarch',
    ctaContact: 'Contactarme',
  },
  rack: {
    label: 'Cuatro paneles de 24 puertos para simular una falla de enlace.',
    statusUp: '96 de 96 puertos con enlace',
    statusDown: 'Puerto {n} sin enlace',
    simulate: 'Simular una falla',
    running: 'Atendiendo la falla…',
    note: 'Simulación ilustrativa de cómo abordar una falla de enlace. No representa una red real.',
    steps: [
      {
        title: 'Detección',
        text: 'El monitoreo señala que el puerto perdió el enlace.',
      },
      {
        title: 'Diagnóstico',
        text: 'Se revisan cable, configuración del puerto y equipo conectado.',
      },
      {
        title: 'Corrección',
        text: 'Se aplica el cambio o se aísla el puerto afectado.',
      },
      {
        title: 'Verificación',
        text: 'Se cierra solo al confirmar que el enlace se recuperó.',
      },
    ],
  },
  profile: {
    title: 'Perfil',
    paragraphs: [
      'Mis dos áreas principales van juntas: hacer que una red funcione y darse cuenta cuando en ella pasa algo que no debería. Configuración, monitoreo y diagnóstico por un lado; detección, análisis y endurecimiento por el otro.',
      'Como complemento desarrollo en Python, automatizo tareas y documento lo que construyo. BlackMonarch reúne todo eso en un solo proyecto.',
    ],
    panelTitle: 'Qué respalda cada habilidad',
    panelHint: 'Elija un área para ver el proyecto que la demuestra.',
    proofs: [
      {
        label: 'Captura y análisis de red',
        href: '/proyectos/captura-de-red',
        why: {
          net: 'Sensores en Linux y Windows con filtros BPF',
          data: 'Análisis por sesión y exportación a PCAPNG',
        },
      },
      {
        label: 'BlackMonarch',
        href: '/proyectos/blackmonarch',
        why: {
          net: 'Servicios separados en redes Docker',
          sec: 'Correlación de eventos, UEBA y respuesta a alertas',
          ai: 'Detección con ML e inferencia en modelos locales',
          dev: 'Backend FastAPI con arquitectura modular DDD',
          data: 'Tableros y reportes de auditoría en JSON y PDF',
        },
      },
      {
        label: 'spikedtech.dev',
        href: '/proyectos/spikedtech-dev',
        why: {
          net: 'Dominio propio y respuestas HTTP controladas',
          sec: 'Cabeceras de seguridad: CSP, HSTS y más',
          dev: 'Sitio estático en Next.js y TypeScript',
        },
      },
      {
        label: 'com.Yuli.Shield',
        href: '/proyectos/yuli-shield',
        why: {
          sec: 'Pruebas de detección de malware en Android',
          ai: 'Casos de prueba automatizados en Python y Bash',
        },
      },
      {
        label: 'Matrículas y API de Vehículos',
        href: '/proyectos/matriculas-y-api-vehiculos',
        why: {
          dev: 'MVC de 3 capas, API REST documentada y CI/CD',
          data: 'Modelo relacional en SQL Server',
        },
      },
      {
        label: 'Documentación técnica',
        href: '/#documentacion',
        why: {
          net: 'Arquitectura y runbook de operación',
          sec: 'Runbooks de recuperación y respuesta',
          data: 'Informes de validación con evidencia',
        },
      },
    ],
  },
  specialties: {
    net: {
      area: 'net',
      id: 'redes',
      nav: 'Redes',
      title: 'Redes e infraestructura',
      lead: 'Saber qué pasa en la red y por qué: configurar, monitorear, capturar tráfico y diagnosticar.',
      skills: [
        {
          label: 'Tecnologías de red',
          items: 'Cisco Catalyst SD-WAN, LAN/WAN, TCP/IP, fundamentos CCNA',
        },
        {
          label: 'Monitoreo y diagnóstico',
          items: 'Dispositivos, enlaces y servicios; pruebas de conectividad y disponibilidad',
        },
        {
          label: 'Análisis de tráfico',
          items: 'Scapy, libpcap, Npcap, filtros BPF, exportación a PCAPNG',
        },
        {
          label: 'Infraestructura',
          items:
            'Redes en Docker Compose, Linux, Windows Server, mantenimiento preventivo y correctivo',
        },
      ],
    },
    sec: {
      area: 'sec',
      id: 'ciberseguridad',
      nav: 'Ciberseguridad',
      title: 'Ciberseguridad',
      lead: 'Enfoque defensivo, con fundamentos de operación SOC. Lo practico construyendo y auditando mis propios sistemas.',
      skills: [
        {
          label: 'Operaciones SOC',
          items:
            'Fundamentos SOC/SIEM, correlación de eventos, threat intelligence, detección de anomalías (UEBA)',
        },
        {
          label: 'Vulnerabilidades',
          items: 'Análisis y remediación en código: SQLi, SSRF, IDOR; OWASP Top 10',
        },
        { label: 'Control de acceso', items: 'JWT, MFA, RBAC, hardening' },
        { label: 'Cumplimiento', items: 'Controles basados en PCI-DSS v4.0.1' },
      ],
    },
    ai: {
      area: 'ai',
      id: 'ia-automatizacion',
      nav: 'IA',
      title: 'Inteligencia artificial y automatización',
      lead: 'Uso la automatización para quitar trabajo repetitivo y la IA para priorizar lo que una persona debe revisar primero.',
      skills: [
        { label: 'Automatización', items: 'Python, Bash, PowerShell, Celery' },
        {
          label: 'Aprendizaje automático',
          items: 'Detección de anomalías con scikit-learn, líneas base de comportamiento (UEBA)',
        },
        {
          label: 'IA generativa',
          items: 'Modelos locales con Ollama, recuperación de contexto (RAG)',
        },
      ],
    },
    dev: {
      area: 'dev',
      id: 'software',
      nav: 'Software',
      title: 'Desarrollo y arquitectura de software',
      lead: 'Backend ante todo: API con contratos claros, reglas de negocio separadas de la infraestructura y pruebas que se ejecutan solas.',
      skills: [
        { label: 'Backend', items: 'Python, FastAPI, SQLAlchemy, C#, ASP.NET Core' },
        {
          label: 'Diseño',
          items: 'API REST, OpenAPI/Swagger, arquitectura modular DDD, MVC de 3 capas',
        },
        { label: 'Calidad', items: 'pytest, GitHub Actions, CI/CD, Git' },
        { label: 'Frontend', items: 'TypeScript, React, Next.js' },
      ],
    },
    data: {
      area: 'data',
      id: 'datos-reportes',
      nav: 'Datos',
      title: 'Datos y generación de reportes',
      lead: 'Un dato sirve cuando alguien puede decidir con él. Modelo la información y la entrego en el formato que necesita quien la lee.',
      skills: [
        { label: 'Modelado y bases de datos', items: 'SQL, SQL Server, MySQL, PostgreSQL, SQLite' },
        {
          label: 'Análisis',
          items: 'Clasificación y validación de datos con Python, indicadores y tableros',
        },
        {
          label: 'Documentación',
          items: 'Informes técnicos de implementación y cierre, trazabilidad',
        },
      ],
    },
  },
  blackmonarch: {
    explorerTitle: 'Recorrido de un evento',
    explorerHint: 'Elija una etapa para ver qué componentes intervienen.',
  },
  complementary: {
    title: 'Competencias complementarias',
    lead: 'Lo que acompaña a las redes y la seguridad: automatizar, programar y convertir datos en reportes.',
    links: {
      ai: {
        label: 'Ver la IA dentro de BlackMonarch',
        href: '/proyectos/blackmonarch#arquitectura',
      },
      dev: {
        label: 'Ver el sistema de matrículas y la API',
        href: '/proyectos/matriculas-y-api-vehiculos',
      },
      data: {
        label: 'Ver la documentación técnica',
        href: '/#documentacion',
      },
    },
  },
  docs: {
    nav: 'Documentación',
    title: 'Documentación técnica',
    lead: 'Documentar es parte del trabajo. Esta es la documentación que mantengo en BlackMonarch.',
    items: [
      { name: 'Arquitectura vigente', text: 'Componentes, flujos de datos y límites conocidos.' },
      {
        name: 'Registros de decisiones (ADR)',
        text: 'Qué se decidió en la arquitectura, qué alternativas había y qué consecuencias tiene.',
      },
      {
        name: 'Runbooks de operación',
        text: 'Procedimientos de recuperación y respuesta ante incidentes.',
      },
      {
        name: 'Informes de validación',
        text: 'Pruebas fechadas, con su evidencia y lo que quedó sin verificar.',
      },
    ],
    note: 'El repositorio es privado. Puedo mostrar los documentos a quien los solicite.',
  },
  cases: [
    {
      slug: 'captura-de-red',
      area: 'net',
      title: 'Captura y análisis de tráfico de red',
      shortTitle: 'Captura y análisis de red',
      org: 'Componente de BlackMonarch',
      role: 'Desarrollador',
      period: '2026 – En desarrollo activo',
      summary:
        'Sensores en Linux y Windows que capturan tráfico autorizado y lo organizan en sesiones para analizarlo.',
      problem:
        'Para investigar un incidente hay que ver el tráfico real de la red y conservarlo como evidencia.',
      objective:
        'Capturar en Linux y Windows con los permisos mínimos, conservar la evidencia y analizarla en tiempo real.',
      architecture:
        'Los sensores se ejecutan separados de los servicios de la plataforma, con permisos limitados a la captura, y entregan el tráfico para su análisis.',
      stages: [
        {
          title: 'Interfaces',
          nodes: [
            { name: 'Linux', note: 'Scapy y libpcap' },
            { name: 'Windows', note: 'Npcap' },
          ],
        },
        {
          title: 'Sensor',
          nodes: [
            { name: 'Filtro BPF', note: 'Acota lo que se captura' },
            { name: 'Resguardo', note: 'Conserva la evidencia' },
          ],
        },
        { title: 'Análisis', nodes: [{ name: 'Sesiones', note: 'Riesgo y amenazas por sesión' }] },
        {
          title: 'Salida',
          nodes: [{ name: 'PCAPNG', note: 'Exportación para herramientas externas' }],
        },
      ],
      method: [
        'Dar al sensor únicamente los permisos que la captura necesita.',
        'Limitar la captura a redes y flujos autorizados.',
        'Conservar la evidencia sin borrar capturas anteriores.',
        'Validar la captura y la parada en ambas plataformas.',
      ],
      results: [
        'Captura en vivo en Linux y Windows.',
        'Evidencia exportable en un formato estándar.',
        'Ver el tráfico de otros equipos requiere un punto de observación, como TAP o SPAN.',
      ],
      tech: ['Python', 'Scapy', 'libpcap', 'Npcap', 'BPF', 'PCAPNG'],
      images: [
        {
          src: '/projects/blackmonarch-captura.webp',
          width: 1440,
          height: 900,
          alt: 'Recreación de la pantalla de captura de red de BlackMonarch con datos de demostración: tráfico, protocolos y una lista de paquetes con un posible escaneo de puertos.',
          caption: 'Captura de red. Pantalla recreada con datos de demostración.',
        },
      ],
    },
    {
      slug: 'blackmonarch',
      area: 'sec',
      title: 'BlackMonarch, plataforma de ciberseguridad tipo SIEM-lite',
      shortTitle: 'BlackMonarch',
      org: 'Proyecto propio',
      role: 'Desarrollador',
      period: '2026 – En desarrollo activo',
      summary:
        'Captura tráfico y registros, correlaciona eventos, detecta anomalías y alerta en tiempo real desde una sola plataforma.',
      problem:
        'Los indicios de un ataque suelen quedar repartidos entre registros, tráfico de red y aplicaciones. Vistos por separado dicen poco, y revisarlos a mano no escala.',
      objective:
        'Reunir esas fuentes en una plataforma que correlacione eventos, señale lo anómalo y conserve evidencia confiable para investigar.',
      architecture:
        'Servicios en contenedores con Docker Compose. Un backend FastAPI separa los contextos de identidad, monitoreo, forense, análisis, respuesta e inteligencia de amenazas mediante una arquitectura modular DDD.',
      stages: [
        {
          title: 'Fuentes',
          nodes: [
            { name: 'Sensor Linux', note: 'Captura con Scapy y libpcap' },
            { name: 'Sensor Windows', note: 'Captura nativa con Npcap' },
            { name: 'Registros y aplicaciones', note: 'Archivos, monitores web y API' },
          ],
        },
        {
          title: 'Ingesta',
          nodes: [
            { name: 'Redis Streams', note: 'Retiene los eventos de captura hasta procesarlos' },
            { name: 'API FastAPI', note: 'Valida, normaliza y aplica límites de uso' },
          ],
        },
        {
          title: 'Análisis',
          nodes: [
            { name: 'Reglas y YARA', note: 'Patrones conocidos, con referencia a MITRE ATT&CK' },
            { name: 'ML y UEBA', note: 'Desviaciones frente al comportamiento habitual' },
            { name: 'Threat intelligence', note: 'Reputación y geolocalización de indicadores' },
            { name: 'Modelo local', note: 'Apoyo al análisis con Ollama, sin enviar datos afuera' },
          ],
        },
        {
          title: 'Persistencia',
          nodes: [
            { name: 'Base de datos', note: 'Eventos, hallazgos e historial' },
            { name: 'Auditoría', note: 'Registros con integridad criptográfica' },
          ],
        },
        {
          title: 'Respuesta',
          nodes: [
            { name: 'Alertas', note: 'En tiempo real por WebSocket' },
            { name: 'Consola Next.js', note: 'Tableros, investigación y mapa de amenazas' },
            { name: 'Reportes', note: 'Auditoría en JSON y PDF' },
          ],
        },
      ],
      method: [
        'Separar el dominio de la infraestructura por contexto, con pruebas que vigilan esos límites.',
        'Proteger el acceso con JWT, MFA, RBAC, límite de peticiones y defensa contra fuerza bruta.',
        'Auditar el propio código en busca de SQLi, SSRF, IDOR, deserialización insegura y LFI/RCE.',
        'Priorizar los hallazgos por riesgo, corregir los críticos y añadir pruebas de regresión.',
        'Validar cada cambio con pruebas automatizadas en Windows y Debian.',
      ],
      results: [
        'Más de 3000 pruebas automatizadas en Windows y Debian.',
        'Módulo de auditoría de pagos con 33 controles basados en PCI-DSS v4.0.1.',
        '97 % de cobertura de código en ese módulo.',
        'Remediación de los hallazgos críticos detectados en la auditoría del propio código.',
        'Alcance actual: validado en entorno local, sin certificación para producción.',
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
          alt: 'Recreación del centro de operaciones de BlackMonarch con datos de demostración: indicadores, eventos por hora, distribución por tipo y alertas recientes.',
          caption: 'Centro de operaciones. Pantalla recreada con datos de demostración.',
        },
      ],
      evidenceNote:
        'Las pantallas son recreaciones con datos inventados, para no exponer información de la aplicación. El repositorio es privado y puedo mostrar la plataforma a quien lo solicite.',
    },
    {
      slug: 'spikedtech-dev',
      website: 'https://spikedtech.dev',
      area: 'sec',
      title: 'spikedtech.dev: un sitio con la seguridad resuelta desde la configuración',
      shortTitle: 'spikedtech.dev',
      org: 'SPIKEDTECH',
      role: 'Dirección de ciberseguridad y backend',
      period: '2025 – Actualidad',
      summary:
        'Sitio de SPIKEDTECH con política de seguridad de contenido, HSTS y un modo de mantenimiento que responde correctamente.',
      problem:
        'Un sitio público queda expuesto a inyección de contenido, a ser incrustado en otras páginas y a conexiones sin cifrar.',
      objective:
        'Publicar con la menor superficie de ataque posible y mantener el control aun durante un mantenimiento.',
      architecture:
        'Next.js genera las páginas de forma estática, sin rutas de API ni formularios, y se despliega en Vercel con dominio propio. Las cabeceras de seguridad se aplican a todas las rutas.',
      stages: [
        {
          title: 'Dominio',
          nodes: [{ name: 'spikedtech.dev', note: 'Conexión cifrada obligatoria con HSTS' }],
        },
        {
          title: 'Entrega',
          nodes: [{ name: 'Sitio estático', note: 'Sin API ni formularios que atacar' }],
        },
        {
          title: 'Protección',
          nodes: [
            { name: 'CSP', note: 'Bloquea orígenes externos y plugins' },
            { name: 'Cabeceras', note: 'Sin marcos, sin adivinar tipos, permisos restringidos' },
          ],
        },
        {
          title: 'Mantenimiento',
          nodes: [{ name: 'HTTP 503', note: 'Con Retry-After y sin indexación' }],
        },
      ],
      method: [
        'Definir la política de contenido según lo que el sitio realmente carga.',
        'Aplicar HSTS, X-Content-Type-Options, X-Frame-Options, Referrer-Policy y Permissions-Policy.',
        'Implementar el modo de mantenimiento como una respuesta autocontenida.',
      ],
      results: [
        'Cabeceras de seguridad en todas las rutas.',
        'Sin superficie de API ni de formularios.',
        'Mantenimiento que informa a navegadores y buscadores que es temporal.',
      ],
      tech: ['Next.js', 'TypeScript', 'CSP', 'HSTS', 'Vercel'],
    },
    {
      slug: 'yuli-shield',
      area: 'sec',
      title: 'com.Yuli.Shield, detección y protección para Android',
      shortTitle: 'com.Yuli.Shield',
      org: 'Colaboración',
      role: 'Testing de seguridad',
      period: 'Beta activa',
      summary:
        'Pruebas de detección de malware y tráfico sospechoso, con hallazgos documentados y casos automatizados.',
      problem:
        'Una aplicación de protección solo es útil si detecta lo que dice detectar. Hay que comprobarlo con aplicaciones maliciosas y tráfico sospechoso, y repetirlo en cada versión.',
      objective:
        'Evaluar la capacidad de detección de la aplicación y entregar hallazgos que el equipo pueda reproducir.',
      architecture:
        'Mi participación se concentra en el ciclo de pruebas, no en el desarrollo de la aplicación.',
      stages: [
        {
          title: 'Muestra',
          nodes: [
            { name: 'Apps maliciosas', note: 'Análisis de comportamiento' },
            { name: 'Tráfico sospechoso', note: 'Casos de detección' },
          ],
        },
        { title: 'Prueba', nodes: [{ name: 'Casos automatizados', note: 'Python y Bash' }] },
        {
          title: 'Contraste',
          nodes: [{ name: 'API de threat intelligence', note: 'Consulta de indicadores' }],
        },
        { title: 'Entrega', nodes: [{ name: 'Hallazgos', note: 'Documentados para el equipo' }] },
      ],
      method: [
        'Analizar aplicaciones maliciosas y preparar los casos de prueba.',
        'Ejecutar pruebas de detección de malware y de tráfico sospechoso.',
        'Automatizar los casos repetibles en Python y Bash.',
        'Contrastar resultados con API de threat intelligence y documentar los hallazgos.',
      ],
      results: [
        'Hallazgos de detección documentados.',
        'Casos de prueba automatizados y repetibles.',
        'Integración de las pruebas con API de threat intelligence.',
      ],
      tech: ['Python', 'Bash', 'Android', 'API de threat intelligence'],
    },
    {
      slug: 'matriculas-y-api-vehiculos',
      area: 'dev',
      title: 'Sistema de Matrículas y API REST de Vehículos',
      shortTitle: 'Matrículas y API de Vehículos',
      org: 'Proyectos de desarrollo',
      role: 'Desarrollador',
      period: '',
      summary:
        'Dos soluciones en C# y ASP.NET Core con arquitectura por capas, SQL Server y contrato OpenAPI.',
      problem:
        'Cuando las pantallas, las reglas y el acceso a datos se mezclan, cualquier cambio se vuelve riesgoso y otros sistemas no saben cómo integrarse.',
      objective:
        'Construir aplicaciones con responsabilidades separadas, una API documentada y una entrega automatizada.',
      architecture:
        'MVC con tres capas: presentación, lógica de negocio y acceso a datos. La API se describe con OpenAPI y se explora desde Swagger.',
      stages: [
        {
          title: 'Presentación',
          nodes: [
            { name: 'ASP.NET Core MVC', note: 'Vistas y controladores' },
            { name: 'API REST', note: 'Contrato Swagger/OpenAPI' },
          ],
        },
        { title: 'Negocio', nodes: [{ name: 'Servicios en C#', note: 'Reglas y validaciones' }] },
        { title: 'Datos', nodes: [{ name: 'SQL Server', note: 'Modelo relacional' }] },
        {
          title: 'Entrega',
          nodes: [{ name: 'GitHub Actions', note: 'Integración y entrega continuas' }],
        },
      ],
      method: [
        'Separar presentación, negocio y acceso a datos.',
        'Definir y documentar los endpoints con Swagger/OpenAPI.',
        'Automatizar la integración y la entrega con GitHub Actions.',
      ],
      results: [
        'Arquitectura MVC de 3 capas.',
        'API documentada para quien la consume.',
        'CI/CD con GitHub Actions.',
      ],
      tech: ['C#', 'ASP.NET Core', 'SQL Server', 'Swagger/OpenAPI', 'GitHub Actions'],
    },
  ],
  education: {
    title: 'Formación y certificaciones',
    lead: 'Carrera universitaria en curso y credenciales que se pueden comprobar una por una.',
    studies: [
      {
        title: 'Bachillerato en Ingeniería en Seguridad Informática',
        school: 'Universidad Fidélitas',
        period: '2025 – Actualidad',
        text: 'En curso, 33 % del plan de estudios completado.',
      },
      {
        title: 'Técnico Medio en Desarrollo Web',
        school: 'Colegio Técnico Profesional de Atenas',
        period: '2024',
        text: 'Graduado.',
      },
    ],
    coursesLabel: 'Cursos universitarios relevantes',
    courses:
      'Sistemas Operativos, Programación Avanzada, Bases de Datos, Documentación de Software.',
    certsTitle: 'Credenciales verificables',
    certsNote:
      'Cada una enlaza a su registro en Credly. Las de Cisco corresponden a cursos de Cisco Networking Academy, no a exámenes de certificación profesional.',
    filterLabel: 'Filtrar credenciales por especialidad',
    all: 'Todas',
    profiles: 'Perfiles completos en Credly',
  },
  stack: {
    title: 'Tecnologías y herramientas',
    lead: 'Separadas entre lo que aplico, lo que he usado en proyectos y lo que estudio.',
    columns: {
      area: 'Ámbito',
      practice: 'Habilidades prácticas',
      projects: 'En proyectos',
      training: 'En formación',
    },
    rows: [
      {
        area: 'net',
        name: 'Redes',
        practice: 'Cisco Catalyst SD-WAN, LAN/WAN, TCP/IP, monitoreo y diagnóstico',
        projects: 'Scapy, libpcap, Npcap, filtros BPF',
        training: 'Direccionamiento IPv4/IPv6, subredes, conmutación, redes VPC en Google Cloud',
      },
      {
        area: 'sec',
        name: 'Ciberseguridad',
        practice: 'Gestión de activos, diagnóstico y escalamiento de incidentes',
        projects: 'OWASP Top 10, YARA, MITRE ATT&CK, JWT, MFA, RBAC, controles PCI-DSS',
        training: 'QRadar, Wireshark, Nmap, threat hunting, pruebas de penetración',
      },
      {
        area: null,
        name: 'Sistemas y nube',
        practice: 'Windows, Windows Server, hardware y firmware',
        projects: 'Docker Compose, Debian, PowerShell, GitHub Actions, Vercel',
        training: 'Google Cloud, Terraform, administración de Linux',
      },
      {
        area: 'ai',
        name: 'IA y automatización',
        practice: 'Scripts en Python',
        projects: 'scikit-learn, Ollama, RAG, Celery, Bash',
        training: 'Preparación de datos para ML, IA generativa',
      },
      {
        area: 'dev',
        name: 'Software',
        practice: 'Python, JavaScript y Git',
        projects:
          'FastAPI, SQLAlchemy, ASP.NET Core, C#, WebSockets, OpenAPI, Next.js, React, TypeScript, pytest',
        training: 'Programación avanzada, documentación de software',
      },
      {
        area: 'data',
        name: 'Datos y reportes',
        practice: 'Informes técnicos y trazabilidad',
        projects: 'SQL Server, PostgreSQL, SQLite, Redis, Supabase, reportes en PDF y JSON',
        training: 'MySQL, análisis de datos, Excel, Tableau',
      },
    ],
  },
  contact: {
    title: 'Contacto',
    lead: '¿Quiere conversar sobre redes, seguridad o alguno de estos proyectos? Escríbame.',
    email: 'Correo',
    location: 'Ubicación',
    locationValue: 'Atenas, Costa Rica',
    name: 'Nombre',
    mail: 'Correo electrónico',
    subject: 'Asunto',
    message: 'Mensaje',
    messageHint: 'Su proyecto o consulta, y la mejor forma de responderle.',
    send: 'Enviar mensaje',
    sending: 'Enviando…',
    success: 'Mensaje enviado. Le responderé por correo.',
    error: 'No se pudo enviar el mensaje. Inténtelo de nuevo o escriba directamente a',
  },
  notFound: {
    title: 'Esta página no existe',
    text: 'Es posible que el enlace haya cambiado con la nueva estructura del sitio.',
    back: 'Ir al inicio',
  },
};
