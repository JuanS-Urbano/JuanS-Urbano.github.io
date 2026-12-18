// Todos los textos del sitio en español.
// Aprobados: nombre y experiencia (docs/01-descubrimiento.md).
// Rediseño (2026-12-17): estructura del prototipo aprobado en Superdesign (dirección A).
// El diseño gráfico no se nombra: se refleja en la composición (Juan, 2026-12-17).

export const es = {
  meta: {
    titulo: 'Juan Sebastian Urbano',
    descripcion:
      'Estudiante de Ingeniería de Sistemas en la Pontificia Universidad Javeriana. Antes, la cocina. Proyectos, experiencia y contacto.',
  },
  nav: {
    inicio: 'JSU',
    inicioEtiqueta: 'JSU, inicio',
    principal: 'Principal',
    menu: 'Menú',
    escribeme: 'Escríbeme',
    saltar: 'Saltar al contenido',
  },
  secciones: [
    { id: 'sobre-mi', titulo: 'Sobre mí' },
    { id: 'experiencia', titulo: 'Experiencia' },
    { id: 'proyectos', titulo: 'Proyectos destacados', corto: 'Proyectos' },
    { id: 'habilidades', titulo: 'Habilidades' },
    { id: 'tecnologias', titulo: 'Tecnologías' },
    { id: 'contacto', titulo: 'Contacto' },
  ],
  portada: {
    nombre: 'Juan Sebastian Urbano',
    rol: 'Construyo backend con Java y Spring Boot.',
    entrada: 'Estudiante de Ingeniería de Sistemas en la Javeriana. Antes, la cocina.',
    verProyectos: 'Ver proyectos',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    correo: 'Correo',
  },
  recorrido: {
    titulo: 'Recorrido',
    pasos: [
      {
        titulo: 'Cocina',
        textos: [
          'Técnico laboral en cocina nacional e internacional (INCAP)',
          'Técnico laboral en cocina y administración de restaurantes (INCAP)',
        ],
      },
      { titulo: 'Ingeniería de Sistemas', textos: ['Pontificia Universidad Javeriana · octavo semestre'] },
    ],
    ahora: 'Practicante en Fundación Mutua · ago.–dic. 2026',
  },
  sobreMi: {
    texto: [
      'Soy técnico laboral en cocina y administración de restaurantes (INCAP). De la cocina me quedó una forma de trabajar: todo en su sitio antes de empezar.',
      'Estudio octavo semestre de Ingeniería de Sistemas en la Pontificia Universidad Javeriana, en Bogotá. Me interesan el desarrollo backend con Java y Spring Boot, los datos y la nube.',
    ],
    tecnologiasTitulo: 'Algunas tecnologías con las que trabajo:',
    tecnologias: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker'],
    fotoAlt: 'Retrato de Juan Sebastian Urbano',
  },
  proyectos: {
    titulo: 'Proyectos destacados',
    enlace: 'Ver repositorio de',
  },
  experiencia: {
    titulo: 'Experiencia',
    cargo: 'Practicante de Consultoría Técnica · Desarrollo de Software',
    empresa: 'Fundación Mutua',
    fechas: 'ago.–dic. 2026',
    lugar: 'Bogotá, híbrido',
    vinetas: [
      'Participé en la auditoría y reconstrucción del sistema de gestión de alianzas, del diagnóstico a la entrega: levantamiento de requisitos con el equipo y rediseño del modelo de datos.',
      'Participé en el control de accesos y en la calidad del sistema con pruebas automatizadas e integración continua en GitHub Actions.',
      'Participé en un flujo de desarrollo asistido por agentes de IA, con revisión humana en QA y documentación.',
      'Elaboré los manuales de usuario y técnicos para que el personal pueda operar y mantener el sistema.',
    ],
  },
  // Porcentajes aproximados, estimados por Juan y Claude a partir de todos sus repositorios
  // de GitHub y la práctica (2026-12-17); el detalle está en DESIGN.md. Ninguno llega a 100.
  habilidades: {
    titulo: 'Habilidades',
    areas: [
      { nombre: 'Desarrollo backend', porcentaje: 80 },
      { nombre: 'Pruebas y calidad', porcentaje: 75 },
      { nombre: 'Bases de datos y modelado', porcentaje: 70 },
      { nombre: 'Desarrollo móvil', porcentaje: 65 },
      { nombre: 'Frontend web', porcentaje: 65 },
      { nombre: 'Contenedores e integración continua', porcentaje: 60 },
      { nombre: 'Análisis y visualización de datos', porcentaje: 55 },
    ],
  },
  tecnologias: {
    titulo: 'Tecnologías',
    grupos: [
      { nombre: 'Lenguajes', items: ['Java', 'TypeScript', 'Kotlin', 'Python', 'R', 'C#', 'SQL', 'PHP', 'JavaScript', 'HTML5', 'CSS3'] },
      {
        nombre: 'Frameworks y librerías',
        items: ['Spring Boot', 'Spring Security', 'Angular', 'ASP.NET Core', 'Jetpack Compose', 'Laravel', 'gRPC'],
      },
      { nombre: 'Datos', items: ['pandas', 'Streamlit', 'tidyverse', 'Plotly'] },
      { nombre: 'Bases de datos y mensajería', items: ['PostgreSQL', 'SQLite', 'Firebase', 'RabbitMQ'] },
      { nombre: 'Nube y DevOps', items: ['Docker', 'Kubernetes', 'NGINX', 'GitHub Actions'] },
      { nombre: 'Calidad y pruebas', items: ['JUnit5', 'Selenium', 'JMeter', 'SonarQube', 'Vitest'] },
      { nombre: 'Herramientas', items: ['Git', 'GitHub', 'IntelliJ IDEA', 'Android Studio', 'VS Code', 'Postman'] },
    ],
  },
  cierre: {
    ubicacion: 'Bogotá, Colombia',
    mapaTitulo: 'Mapa de Bogotá, Colombia',
    formularioTitulo: 'Escríbeme un mensaje',
    nombre: 'Nombre',
    correo: 'Correo',
    mensaje: 'Mensaje',
    enviar: 'Enviar mensaje',
    enviando: 'Enviando…',
    enviado: 'Mensaje enviado. Te respondo pronto.',
    error: 'No se pudo enviar. Inténtalo de nuevo en un momento.',
    abriendoCorreo: 'Se abrió tu programa de correo con el mensaje listo.',
    escribeme: 'Escríbeme',
    github: 'GitHub',
    linkedin: 'LinkedIn',
  },
  pie: 'Juan Sebastian Urbano, 2026',
} as const;
