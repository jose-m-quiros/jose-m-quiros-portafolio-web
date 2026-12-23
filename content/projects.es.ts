import type { Project, ProjectImage } from '@/lib/types';

export const blackmonarchOperations: ProjectImage = {
  src: '/projects/bm-operaciones.webp',
  width: 1908,
  height: 954,
  label: 'Operaciones',
  alt: 'Centro de Operaciones de BlackMonarch: un anillo con las alertas sin resolver por severidad, totales, eventos de las últimas 24 horas y distribución por tipo.',
  caption: 'Centro de Operaciones. Captura real en un entorno local.',
};

export const blackmonarchMonitors: ProjectImage = {
  src: '/projects/bm-monitores.webp',
  width: 1908,
  height: 1190,
  label: 'Monitores',
  alt: 'Pantalla Monitores de BlackMonarch: disponibilidad de los objetivos, control global de los escáneres y un objetivo configurado con sus hallazgos.',
  caption: 'Monitores. Captura real en un entorno local, con el objetivo oculto.',
};

export const blackmonarchCalibration: ProjectImage = {
  src: '/projects/bm-calibracion.webp',
  width: 1592,
  height: 762,
  label: 'Calibración',
  alt: 'Pantalla Calibración Ollama de BlackMonarch: registro de feedback del operador, diagnóstico, presupuesto de latencia y control de falsos negativos.',
  caption: 'Calibración del modelo local. Captura real en un entorno local.',
};

/**
 * Para añadir un proyecto basta con agregar un objeto aquí y su versión en projects.en.ts.
 * El orden de la lista es el orden en pantalla dentro de cada nivel (tier).
 */
export const projects: Project[] = [
  {
    slug: 'blackmonarch',
    name: 'BlackMonarch',
    tier: 'flagship',
    tagline: 'Una consola para ver, entender y responder a lo que ocurre en una red.',
    summary:
      'Plataforma de ciberseguridad que captura tráfico y registros, correlaciona eventos, detecta anomalías y alerta en tiempo real.',
    problem:
      'Los indicios de un ataque suelen quedar repartidos entre registros, tráfico de red y aplicaciones. Vistos por separado dicen poco, y revisarlos a mano no escala.',
    solution:
      'Una sola plataforma reúne esas fuentes, señala lo anómalo y conserva evidencia para investigar. El backend separa identidad, monitoreo, forense, análisis, respuesta e inteligencia de amenazas en módulos con límites propios.',
    capabilities: [
      {
        title: 'Detección en capas',
        text: 'Reglas, YARA y modelos de comportamiento analizan el mismo evento desde ángulos distintos.',
      },
      {
        title: 'Captura en Linux y Windows',
        text: 'Sensores con permisos mínimos y exportación a PCAPNG para herramientas externas.',
      },
      {
        title: 'Alertas en tiempo real',
        text: 'La consola recibe cada hallazgo por WebSocket, sin recargar la pantalla.',
      },
      {
        title: 'IA que se queda en casa',
        text: 'Los modelos corren en local con Ollama. Ningún dato sale de la instalación.',
      },
    ],
    stages: [
      {
        title: 'Fuentes',
        nodes: [
          { name: 'Sensor Linux', note: 'Scapy y libpcap' },
          { name: 'Sensor Windows', note: 'Npcap' },
          { name: 'Registros y aplicaciones', note: 'Archivos, monitores web y API' },
        ],
      },
      {
        title: 'Ingesta',
        nodes: [
          { name: 'Redis Streams', note: 'Retiene los eventos hasta procesarlos' },
          { name: 'API FastAPI', note: 'Valida, normaliza y limita el uso' },
        ],
      },
      {
        title: 'Análisis',
        nodes: [
          { name: 'Reglas y YARA', note: 'Patrones con referencia a MITRE ATT&CK' },
          { name: 'ML y UEBA', note: 'Desviaciones del comportamiento habitual' },
          { name: 'Inteligencia de amenazas', note: 'Reputación y geolocalización' },
        ],
      },
      {
        title: 'Respuesta',
        nodes: [
          { name: 'Alertas', note: 'En tiempo real' },
          { name: 'Consola Next.js', note: 'Tableros, investigación y mapa' },
          { name: 'Reportes', note: 'Auditoría en JSON y PDF' },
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
      { value: 'Más de 3000', label: 'pruebas automatizadas' },
      { value: 'Más de 300', label: 'rutas de API' },
      { value: '8 módulos', label: 'de dominio con límites verificados en cada integración' },
      { value: '33 controles', label: 'de auditoría de pagos basados en PCI-DSS' },
    ],
    facts: [
      'Más de 3000 pruebas automatizadas en Windows y Debian.',
      'Módulo de auditoría de pagos con 33 controles basados en PCI-DSS v4.0.1 y 97 % de cobertura de código.',
      'Hallazgos críticos de la auditoría del propio código, corregidos.',
      'En desarrollo activo. Validado en entorno local, sin certificación para producción.',
    ],
    note: 'Las capturas son reales y se tomaron en un entorno local; los datos sensibles están ocultos. El repositorio es privado; puedo mostrar la plataforma a quien lo solicite.',
    preview: {
      type: 'images',
      images: [blackmonarchOperations, blackmonarchMonitors, blackmonarchCalibration],
    },
  },
  {
    slug: 'sistema-de-parqueos',
    name: 'Sistema de Parqueos',
    tier: 'featured',
    tagline: 'Quién entró, dónde está y qué espacio queda libre, en una sola pantalla.',
    summary:
      'Solución completa para operar un parqueo: control de entradas y salidas, gestión de espacios y una interfaz pensada para quien atiende.',
    problem:
      'En un parqueo la misma pregunta se repite todo el día: qué espacios quedan y qué vehículo ocupa cada uno. Llevarlo de memoria o en papel falla justo cuando hay más movimiento.',
    solution:
      'Cada entrada ocupa un espacio y cada salida lo libera. El estado del parqueo se lee de un vistazo, sin buscar en listas ni preguntar a nadie.',
    capabilities: [
      {
        title: 'Entradas y salidas',
        text: 'Cada movimiento queda registrado y actualiza el estado del parqueo.',
      },
      {
        title: 'Gestión de espacios',
        text: 'La disponibilidad se calcula a partir de la ocupación, no de una cuenta aparte.',
      },
      {
        title: 'Operación clara',
        text: 'Las acciones frecuentes están siempre a la vista y con el mismo nombre.',
      },
    ],
    stages: [
      { title: 'Entrada', nodes: [{ name: 'Vehículo', note: 'Se registra al llegar' }] },
      { title: 'Espacio', nodes: [{ name: 'Asignación', note: 'Pasa de libre a ocupado' }] },
      { title: 'Salida', nodes: [{ name: 'Liberación', note: 'El espacio vuelve a estar libre' }] },
      { title: 'Control', nodes: [{ name: 'Disponibilidad', note: 'Visible en todo momento' }] },
    ],
    stack: [],
    note: 'El tablero es una demostración del flujo con datos ficticios, hecha para este portafolio. No es una captura del sistema.',
    preview: { type: 'demo', demo: 'parking' },
  },
  {
    slug: 'matriculas-y-api-vehiculos',
    name: 'Matrículas y API de Vehículos',
    tier: 'standard',
    tagline: 'Dos soluciones en C# con reglas, pantallas y datos en su lugar.',
    summary:
      'Sistema de matrículas y API REST en ASP.NET Core, con arquitectura de tres capas, SQL Server y contrato OpenAPI.',
    problem:
      'Cuando las pantallas, las reglas y el acceso a datos se mezclan, cualquier cambio se vuelve riesgoso y otros sistemas no saben cómo integrarse.',
    solution:
      'Presentación, negocio y datos viven en capas separadas. La API publica su contrato, así que quien la consume sabe qué enviar y qué esperar.',
    capabilities: [
      {
        title: 'Tres capas',
        text: 'Un cambio en la pantalla no toca las reglas ni la base de datos.',
      },
      {
        title: 'Contrato público',
        text: 'Endpoints descritos con OpenAPI y explorables en Swagger.',
      },
      {
        title: 'Entrega automatizada',
        text: 'Integración y entrega continuas con GitHub Actions.',
      },
    ],
    stages: [
      {
        title: 'Presentación',
        nodes: [
          { name: 'ASP.NET Core MVC', note: 'Vistas y controladores' },
          { name: 'API REST', note: 'Contrato OpenAPI' },
        ],
      },
      { title: 'Negocio', nodes: [{ name: 'Servicios en C#', note: 'Reglas y validaciones' }] },
      { title: 'Datos', nodes: [{ name: 'SQL Server', note: 'Modelo relacional' }] },
    ],
    stack: ['C#', 'ASP.NET Core', 'SQL Server', 'OpenAPI', 'GitHub Actions'],
  },
  {
    slug: 'control-de-horas',
    name: 'Control de Horas',
    tier: 'standard',
    tagline: 'Registro de horas con respaldo en la nube y reporte semanal en PDF.',
    summary:
      'Aplicación web para registrar entradas y salidas por persona, calcular los totales de la semana y entregar el reporte listo.',
    problem:
      'Sumar horas a mano cada semana consume tiempo y deja errores difíciles de rastrear, sobre todo con turnos que cruzan la medianoche.',
    solution:
      'Las horas se calculan al escribirlas, se guardan solas y se sincronizan entre dispositivos. Al cierre de la semana, el reporte se genera con un clic.',
    capabilities: [
      {
        title: 'Cálculo automático',
        text: 'Totales por día y por semana, incluidos los turnos que terminan después de medianoche.',
      },
      {
        title: 'Sincronización en tiempo real',
        text: 'Los cambios llegan a los demás dispositivos y quedan en cola si se pierde la conexión.',
      },
      {
        title: 'Respaldos y reportes',
        text: 'Versiones anteriores restaurables y reporte semanal en PDF.',
      },
    ],
    stages: [
      { title: 'Registro', nodes: [{ name: 'Navegador', note: 'Entrada y salida por día' }] },
      { title: 'Sincronización', nodes: [{ name: 'Supabase', note: 'Datos y cambios en vivo' }] },
      { title: 'Entrega', nodes: [{ name: 'PDF', note: 'Reporte de la semana' }] },
    ],
    stack: ['JavaScript', 'HTML', 'CSS', 'Supabase', 'jsPDF'],
  },
];
