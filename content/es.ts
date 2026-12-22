import { blackmonarchCapture, blackmonarchOperations, projects } from '@/content/projects.es';
import type { Content } from '@/lib/types';

export const es: Content = {
  meta: {
    title: 'Jose Quiros | Software a medida, web e interfaces',
    description:
      'Desarrollo full-stack, sistemas de gestión a medida y diseño de interfaces. Proyectos propios: BlackMonarch, Sistema de Parqueos y otras herramientas.',
  },
  ui: {
    skip: 'Saltar al contenido',
    menu: 'Abrir menú',
    close: 'Cerrar',
    mainNav: 'Navegación principal',
    home: 'Inicio',
    switchLanguage: 'Switch to English',
    newTab: 'se abre en otra pestaña',
    previous: 'Anterior',
    next: 'Siguiente',
    zoomIn: 'Ver a tamaño real',
    zoomOut: 'Ajustar a la ventana',
  },
  nav: {
    specialties: 'Especialidades',
    projects: 'Proyectos',
    designs: 'Diseños',
    contact: 'Contacto',
    cta: 'Hablemos',
  },
  hero: {
    headline: ['Diseño y construyo', 'software a medida.'],
    intro:
      'Soy Jose Quiros, desarrollador full-stack. Creo sistemas de gestión, aplicaciones web e interfaces completas, del modelo de datos al último estado de un botón.',
    primary: 'Explorar desarrollos',
    secondary: 'Hablemos',
    pillars: [
      {
        name: 'Desarrollo full-stack',
        text: 'Interfaz, API y base de datos resueltas como un solo producto.',
      },
      {
        name: 'Sistemas a medida',
        text: 'Plataformas que siguen la operación real, con sus reglas y excepciones.',
      },
      {
        name: 'Diseño UI/UX',
        text: 'Pantallas claras, accesibles y coherentes de principio a fin.',
      },
    ],
  },
  specialties: {
    title: 'Qué sé hacer',
    lead: 'Tres áreas que trabajo juntas, para que un producto esté tan bien resuelto por dentro como por fuera.',
    web: {
      title: 'Arquitectura y desarrollo web',
      text: 'Aplicaciones rápidas, escalables y tipadas de extremo a extremo con Next.js, React y TypeScript.',
      demo: {
        caption: 'Fragmento del código de este sitio',
        label: 'Dónde se usa el contrato',
        uses: [
          {
            id: 'form',
            label: 'Formulario',
            text: 'Avisa del error en el campo antes de enviar.',
          },
          {
            id: 'route',
            label: 'Ruta API',
            text: 'Rechaza en el servidor lo que no cumple.',
          },
          {
            id: 'types',
            label: 'Tipos',
            text: 'Si el contrato cambia, el compilador señala qué ajustar.',
          },
        ],
      },
    },
    systems: {
      title: 'Sistemas de gestión y lógica de negocio',
      text: 'Plataformas completas desde cero: control operativo, flujos complejos, API y manejo de datos.',
      demo: {
        record: 'Orden de ejemplo',
        advance: 'Avanzar',
        restart: 'Reiniciar',
        states: [
          { name: 'Registrada', rule: 'Exige cliente y descripción.' },
          { name: 'Aprobada', rule: 'Solo aprueba quien tiene el permiso.' },
          { name: 'En curso', rule: 'Necesita una persona responsable.' },
          { name: 'Cerrada', rule: 'Queda en el historial y ya no se edita.' },
        ],
      },
    },
    interfaces: {
      title: 'Diseño de interfaces y design systems',
      text: 'Componentes accesibles con Radix y shadcn/ui, microinteracciones y estética de producto.',
      demo: {
        density: 'Densidad de la lista',
        comfortable: 'Cómoda',
        compact: 'Compacta',
        grid: 'Mostrar retícula',
        rows: [
          { name: 'Color', detail: 'Cinco superficies' },
          { name: 'Tipografía', detail: 'Una familia variable' },
          { name: 'Movimiento', detail: 'Dos comportamientos' },
        ],
      },
    },
    stack: {
      title: 'Con qué trabajo',
      text: 'Elijo la herramienta según el problema. Todo lo que aparece aquí lo he usado en proyectos.',
      groups: [
        {
          name: 'Interfaz',
          items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion'],
        },
        {
          name: 'Servidor',
          items: ['Python', 'FastAPI', 'C#', 'ASP.NET Core', 'WebSockets', 'OpenAPI'],
        },
        { name: 'Datos', items: ['PostgreSQL', 'SQL Server', 'SQLite', 'Redis', 'Supabase'] },
        { name: 'Seguridad', items: ['JWT', 'MFA', 'RBAC', 'CSP', 'OWASP Top 10'] },
        { name: 'Entrega', items: ['Git', 'GitHub Actions', 'Docker Compose', 'pytest'] },
      ],
    },
  },
  projects: {
    title: 'Desarrollos propios',
    lead: 'Sistemas que ideé, diseñé y programé de forma independiente.',
    others: 'Otros desarrollos',
    open: 'Ver el proyecto',
    openPage: 'Abrir en su propia página',
    views: 'Vistas de la aplicación',
    problem: 'El problema',
    solution: 'La solución',
    capabilities: 'Capacidades clave',
    flow: 'Cómo fluye la información',
    stack: 'Tecnologías',
    facts: 'Alcance comprobado',
    back: 'Todos los proyectos',
    next: 'Siguiente proyecto',
    items: projects,
    parking: {
      title: 'Tablero de ocupación',
      free: 'libres de',
      plan: 'Plano del parqueo',
      spot: 'Espacio',
      statusFree: 'libre',
      statusTaken: 'ocupado',
      enter: 'Registrar entrada',
      exit: 'Registrar salida',
      entered: 'Entró a',
      left: 'Salió de',
      full: 'Parqueo lleno',
      empty: 'Parqueo vacío',
      log: 'Últimos movimientos',
      hint: 'Toque un espacio para ocuparlo o liberarlo.',
    },
  },
  designs: {
    title: 'Diseños',
    lead: 'Pantallas, sistemas visuales y componentes. Ábralos para verlos de cerca o probarlos.',
    open: 'Inspeccionar',
    rationale: 'Criterio de diseño',
    items: [
      {
        id: 'operaciones',
        title: 'Centro de operaciones',
        kind: 'Pantalla de BlackMonarch',
        rationale:
          'Lo urgente se lee primero: cuatro indicadores arriba, la tendencia al centro y las alertas al final, con el detalle para actuar. El rojo se reserva para lo que exige atención.',
        view: { type: 'image', image: blackmonarchOperations },
      },
      {
        id: 'movimiento',
        title: 'Curva y resorte',
        kind: 'Estudio de movimiento',
        rationale:
          'Una curva sirve para lo que entra en escena; un resorte, para lo que responde a una acción. Con solo dos comportamientos, toda la interfaz se siente parte de lo mismo.',
        view: { type: 'specimen', specimen: 'motion' },
      },
      {
        id: 'sistema-visual',
        title: 'Obsidiana y platino',
        kind: 'Sistema visual de este sitio',
        rationale:
          'La profundidad se construye con superficies apenas distintas y bordes de un píxel, sin sombras de color. El contraste de cada texto está medido, no estimado.',
        view: { type: 'specimen', specimen: 'tokens' },
      },
      {
        id: 'panel-de-parcheo',
        title: 'Panel de parcheo',
        kind: 'Componente interactivo',
        rationale:
          'Noventa y seis puertos caben en un vistazo porque solo el que falla cambia de color. El resto calla y el recorrido de la falla se cuenta paso a paso.',
        view: { type: 'specimen', specimen: 'patch' },
      },
      {
        id: 'estados-de-envio',
        title: 'Estados de envío',
        kind: 'Componente del formulario',
        rationale:
          'El botón cuenta lo que pasa en el mismo lugar donde se tocó. No cambia de tamaño entre estados, así que nada a su alrededor se mueve.',
        view: { type: 'specimen', specimen: 'states' },
      },
      {
        id: 'captura',
        title: 'Captura de red',
        kind: 'Pantalla de BlackMonarch',
        rationale:
          'La tabla técnica mantiene columnas fijas y cifras alineadas para comparar sin esfuerzo. El color identifica el protocolo y el posible escaneo aparece junto al título, no escondido entre filas.',
        view: { type: 'image', image: blackmonarchCapture },
      },
    ],
    specimens: {
      tokens: {
        surface: 'Superficie',
        contrast: 'Contraste con el texto principal',
        type: 'Mona Sans, eje de ancho al 112 %',
        hint: 'Elija una superficie para medir su contraste.',
      },
      motion: {
        play: 'Reproducir',
        curve: 'Curva editorial',
        spring: 'Resorte',
        hint: 'Las dos recorren la misma distancia.',
      },
      patch: {
        up: '96 de 96 puertos con enlace',
        down: 'Puerto {n} sin enlace',
        simulate: 'Simular una falla',
        running: 'Atendiendo la falla',
        port: 'Puerto',
        steps: [
          { title: 'Detección', text: 'El monitoreo señala el puerto que perdió el enlace.' },
          { title: 'Diagnóstico', text: 'Se revisan cable, configuración y equipo.' },
          { title: 'Corrección', text: 'Se aplica el cambio o se aísla el puerto.' },
          { title: 'Verificación', text: 'Se cierra al confirmar que el enlace volvió.' },
        ],
      },
      states: {
        label: 'Estado del botón',
        options: { idle: 'Reposo', sending: 'Enviando', success: 'Éxito', error: 'Error' },
        button: {
          idle: 'Enviar mensaje',
          sending: 'Enviando',
          success: 'Mensaje enviado',
          error: 'Reintentar envío',
        },
        hint: 'El mismo botón que usa el formulario de contacto.',
      },
    },
  },
  contact: {
    title: '¿Qué necesita construir?',
    lead: 'Cuénteme el problema y en qué punto está. Le responderé por correo.',
    direct: 'También por',
    fields: {
      name: 'Nombre',
      email: 'Correo electrónico',
      subject: 'Asunto',
      message: 'Mensaje',
    },
    messageHint: 'Qué quiere resolver, para quién y si tiene una fecha en mente.',
    errors: {
      name: 'Escriba al menos 2 caracteres.',
      email: 'Revise el correo: nombre@dominio.com.',
      subject: 'Escriba al menos 3 caracteres.',
      message: 'Escriba un mensaje de entre 10 y 2000 caracteres.',
    },
    submit: {
      idle: 'Enviar mensaje',
      sending: 'Enviando',
      success: 'Mensaje enviado',
      error: 'Reintentar envío',
    },
    sent: {
      title: 'Mensaje enviado',
      text: 'Gracias por escribir. Le responderé al correo que indicó.',
      again: 'Enviar otro mensaje',
    },
    failed: 'El mensaje no se envió. Inténtelo de nuevo o escriba directamente a',
    limited: 'Hubo varios envíos seguidos. Espere un minuto y vuelva a intentarlo.',
  },
  footer: { rights: 'Todos los derechos reservados.', email: 'Correo' },
  notFound: {
    title: 'Esta página no existe',
    text: 'Es posible que el enlace haya cambiado con la nueva estructura del sitio.',
    back: 'Ir al inicio',
  },
};
