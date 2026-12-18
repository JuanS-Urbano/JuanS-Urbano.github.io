// Los cinco proyectos destacados (docs/01-descubrimiento.md), en orden.
// Descripciones tomadas de cada README. Lo que Juan hizo sale de la sección
// «Mi aporte» de sus README; donde no la hay, solo se dice que fue en equipo.

export type Proyecto = {
  titulo: string;
  repo: string;
  descripcion: string;
  stack: string[];
  url: string;
};

const enGithub = (repo: string) => `https://github.com/${repo}`;

export const proyectos: Proyecto[] = [
  {
    titulo: 'CondorApp',
    repo: 'Movil-Condorapp/Movil',
    descripcion:
      'App Android para descubrir destinos turísticos de Colombia, compartir reseñas y conectar con otros viajeros. Proyecto del curso de Computación Móvil, hecho en equipo de tres.',
    stack: ['Kotlin', 'Jetpack Compose', 'Firebase'],
    url: enGithub('Movil-Condorapp/Movil'),
  },
  {
    titulo: 'Editor de procesos: backend',
    repo: 'JuanS-Urbano/editor-procesos-backend',
    descripcion:
      'API REST multiempresa para modelar procesos de negocio con actividades, arcos y gateways. Proyecto académico en equipo; trabajé sobre todo en la capa de servicios y reglas de negocio, la configuración de seguridad y las pruebas unitarias.',
    stack: ['Java 21', 'Spring Boot', 'Spring Security', 'JWT', 'PostgreSQL', 'Docker', 'Kubernetes'],
    url: enGithub('JuanS-Urbano/editor-procesos-backend'),
  },
  {
    titulo: 'Editor de procesos: frontend',
    repo: 'JuanS-Urbano/editor-procesos-frontend',
    descripcion:
      'Aplicación web para diseñar procesos de negocio en un editor visual de diagramas. Proyecto académico en equipo; desarrollé el editor de diagramas y los módulos de procesos, roles y usuarios.',
    stack: ['Angular', 'TypeScript', 'RxJS', 'Angular CDK', 'Vitest'],
    url: enGithub('JuanS-Urbano/editor-procesos-frontend'),
  },
  {
    titulo: 'Brechas en Saber 11',
    repo: 'JuanS-Urbano/visualizacion-datos-icfes-saber11',
    descripcion:
      'Análisis de las diferencias en las pruebas Saber 11 entre colegios oficiales y no oficiales de Colombia: limpieza de datos, modelo dimensional, análisis en Python y R y un dashboard interactivo. Proyecto del curso de Visualización de Datos, en equipo.',
    stack: ['Python', 'R', 'Streamlit', 'Plotly'],
    url: enGithub('JuanS-Urbano/visualizacion-datos-icfes-saber11'),
  },
  {
    titulo: 'Plataforma de subastas',
    repo: 'JuanS-Urbano/sso-arquitectura-software',
    descripcion:
      'Sistema de subastas en línea con microservicios en Java y .NET que se comunican por REST y RabbitMQ, detrás de NGINX con TLS. Proyecto en equipo del curso de Arquitectura de Software; desarrollé el servicio central de negocio, el autenticador y la pasarela de pagos, entre otras piezas.',
    stack: ['Java', 'Spring Boot', 'C# y .NET', 'RabbitMQ', 'NGINX', 'Docker Compose'],
    url: enGithub('JuanS-Urbano/sso-arquitectura-software'),
  },
];
