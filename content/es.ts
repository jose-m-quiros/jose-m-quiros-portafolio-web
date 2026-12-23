import { blackmonarchCalibration, blackmonarchOperations, projects } from '@/content/projects.es';
import type { Content } from '@/lib/types';

export const es: Content = {
  meta: {
    title: 'Jose Quiros | Desarrollo backend y ciberseguridad',
    description:
      'Desarrollo backend con enfoque en ciberseguridad: API, datos y detección de amenazas. Proyectos propios: BlackMonarch, Sistema de Parqueos y otras herramientas.',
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
    security: 'Seguridad',
    designs: 'Diseños',
    contact: 'Contacto',
    cta: 'Hablemos',
  },
  hero: {
    headline: ['Construyo sistemas', 'que se defienden.'],
    intro:
      'Soy Jose Quiros, desarrollador backend con enfoque en ciberseguridad. Creo API, modelos de datos y detección de amenazas, y también la interfaz donde todo eso se entiende.',
    primary: 'Explorar desarrollos',
    secondary: 'Hablemos',
    pillars: [
      {
        name: 'Desarrollo backend',
        text: 'API, datos y tareas en segundo plano que siguen en pie cuando algo falla.',
      },
      {
        name: 'Ciberseguridad',
        text: 'Detección, control de acceso y evidencia desde la primera línea de código.',
      },
      {
        name: 'Interfaces claras',
        text: 'Pantallas que convierten datos técnicos en decisiones.',
      },
    ],
  },
  specialties: {
    title: 'Qué sé hacer',
    lead: 'Backend y seguridad como base, con interfaces a la altura. Cada pieza de abajo se puede probar.',
    api: {
      title: 'Backend y API',
      text: 'Servicios en Python y C# con contratos claros. Una petición solo llega a los datos si supera todos los controles.',
      demo: {
        label: 'Tipo de petición',
        request: 'POST /ordenes',
        response: 'Respuesta',
        caption: 'Simulación en el navegador, sin llamadas a un servidor.',
        gates: [
          { name: 'Límite de uso', check: '¿Cuántas peticiones lleva este cliente?' },
          { name: 'Identidad', check: '¿La sesión es válida y sigue vigente?' },
          { name: 'Permisos', check: '¿Su rol puede crear órdenes?' },
          { name: 'Validación', check: '¿Los datos cumplen el contrato?' },
          { name: 'Registro', check: 'Se guarda la orden y queda en la bitácora.' },
        ],
        states: {
          pending: 'En espera',
          passed: 'Superado',
          blocked: 'Rechazado aquí',
          skipped: 'No se ejecuta',
        },
        cases: [
          {
            id: 'ok',
            label: 'Correcta',
            stopsAt: null,
            status: 201,
            title: 'Creada',
            body: '{\n  "id": 42,\n  "estado": "registrada"\n}',
          },
          {
            id: 'session',
            label: 'Sin sesión',
            stopsAt: 1,
            status: 401,
            title: 'No autenticado',
            body: '{\n  "detalle": "Inicie sesión."\n}',
          },
          {
            id: 'role',
            label: 'Sin permiso',
            stopsAt: 2,
            status: 403,
            title: 'Prohibido',
            body: '{\n  "detalle": "Falta el permiso ordenes:crear."\n}',
          },
          {
            id: 'data',
            label: 'Mal formada',
            stopsAt: 3,
            status: 422,
            title: 'Datos no válidos',
            body: '{\n  "campo": "cantidad",\n  "detalle": "Debe ser mayor que 0."\n}',
          },
        ],
      },
    },
    detection: {
      title: 'Detección de amenazas',
      text: 'Una regla muy sensible llena la consola de avisos que nadie lee. Una muy floja deja pasar el ataque. Busque el ajuste que detecta los dos ataques sin molestar a quien solo olvidó su clave.',
      demo: {
        threshold: 'Fallos para avisar',
        window: 'Ventana de tiempo',
        caption:
          'Cada barra es un acceso fallido y el círculo, uno correcto. Datos y umbrales de ejemplo, basados en la técnica T1110 de MITRE ATT&CK.',
        sources: {
          person: 'Olvidó su clave',
          burst: 'Ataque rápido',
          slow: 'Ataque lento',
        },
        verdicts: {
          detected: 'Detectado en el segundo {s}',
          missed: 'Pasa sin alerta',
          quiet: 'Sin alerta, como debe ser',
          falseAlarm: 'Falsa alarma en el segundo {s}',
        },
        outcomes: {
          solved: 'Regla calibrada: detecta los dos ataques y ninguna alerta sobra.',
          sensitive: 'Demasiado sensible: avisa por alguien que solo olvidó su clave.',
          blind: 'Se escapa al menos un ataque. Pruebe con más tiempo o con menos fallos.',
        },
      },
    },
    systems: {
      title: 'Lógica de negocio y datos',
      text: 'Modelos y flujos que siguen la operación real, con reglas que el sistema hace cumplir.',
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
      title: 'Interfaces y design systems',
      text: 'Next.js, React y TypeScript con componentes accesibles, para que lo técnico se entienda a la primera.',
      demo: {
        density: 'Densidad de la lista',
        comfortable: 'Cómoda',
        compact: 'Compacta',
        grid: 'Mostrar retícula',
        rows: [
          { name: 'Color', detail: 'Cinco superficies' },
          { name: 'Tipografía', detail: 'Una familia variable' },
          { name: 'Movimiento', detail: 'Dos comportamientos' },
          { name: 'Contraste', detail: 'Medido, nivel AA' },
        ],
      },
    },
    stack: {
      title: 'Con qué trabajo',
      text: 'Elijo la herramienta según el problema. Todo lo que aparece aquí lo he usado en proyectos.',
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
          name: 'Seguridad',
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
        { name: 'Datos', items: ['PostgreSQL', 'SQL Server', 'Redis', 'SQLite', 'Supabase'] },
        { name: 'IA local', items: ['Ollama', 'scikit-learn'] },
        { name: 'Entrega', items: ['Docker Compose', 'GitHub Actions', 'Git'] },
        {
          name: 'Interfaz',
          items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Radix UI', 'Framer Motion'],
        },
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
  security: {
    title: 'Seguridad aplicada',
    lead: 'Riesgos concretos y cómo los resolví en BlackMonarch.',
    ledger: {
      title: 'Una bitácora que delata los cambios',
      text: 'Cada entrada de auditoría guarda el hash SHA-256 de la anterior. Altere cualquiera y mire qué pasa con las que siguen.',
      entries: [
        { original: '08:02 Una cuenta inicia sesión', altered: '09:47 Una cuenta inicia sesión' },
        { original: '08:05 Se apaga un monitor', altered: '08:05 Se revisa un monitor' },
        { original: '08:09 Se exportan 300 registros', altered: '08:09 Se exportan 3 registros' },
        { original: '08:12 La cuenta cierra sesión', altered: '08:06 La cuenta cierra sesión' },
      ],
      previous: 'Anterior',
      hash: 'Hash',
      alter: 'Alterar',
      restore: 'Restaurar',
      verified: 'Verificada',
      mismatch: 'El hash no coincide',
      untrusted: 'Sin garantía',
      intact: 'Cadena íntegra: las cuatro entradas se verifican.',
      broken:
        'La entrada {n} ya no coincide con su hash. La cadena se rompe ahí y el cambio queda a la vista.',
    },
    risks: [
      {
        scenario: 'Un monitor apunta a la red interna',
        name: 'SSRF y cambio de DNS',
        defense:
          'Cada dirección se resuelve y se valida antes de la petición, y la conexión queda fijada a esa IP. Cambiar el DNS después no sirve de nada.',
      },
      {
        scenario: 'Un registro trae órdenes ocultas para la IA',
        name: 'Inyección de prompts',
        defense:
          'El texto se puntúa antes de llegar al modelo. Si parece un intento de manipularlo, no se envía y el caso se marca como sospechoso.',
      },
      {
        scenario: 'Roban una contraseña',
        name: 'Acceso a cuentas',
        defense:
          'La clave sola no alcanza: hay segundo factor con TOTP o llaves WebAuthn, permisos por rol, bloqueo por intentos fallidos y sesiones que se pueden revocar.',
      },
      {
        scenario: 'Un escáner queda comprometido',
        name: 'Mínimo privilegio',
        defense:
          'Trabaja en un contenedor de solo lectura, sin los secretos de la aplicación y con un usuario de base de datos limitado a las tablas que necesita.',
      },
      {
        scenario: 'Todo se cae en plena captura',
        name: 'Continuidad de la evidencia',
        defense:
          'El sensor guarda cada trama en disco antes de enviarla y la cola la retiene hasta procesarla. Al volver, continúa con lo pendiente.',
      },
    ],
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
          'El anillo responde primero cuánto falta por resolver y de qué gravedad. Los totales esperan a la derecha y la actividad, debajo. El dorado solo marca dónde está usted; los demás colores indican severidad.',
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
        id: 'calibracion',
        title: 'Calibración de la IA',
        kind: 'Pantalla de BlackMonarch',
        rationale:
          'Cada herramienta explica qué cambia antes de que alguien la toque. La acción principal va en dorado; la que borra lo aprendido, en rojo y aparte.',
        view: { type: 'image', image: blackmonarchCalibration },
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
    title: '¿Qué necesita construir o proteger?',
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
