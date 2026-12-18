import { describe, expect, it } from 'vitest';
import { es } from '../../src/contenido/es';
import { proyectos } from '../../src/contenido/proyectos';

const normalizar = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

function textos(valor: unknown): string[] {
  if (typeof valor === 'string') return [valor];
  if (Array.isArray(valor)) return valor.flatMap(textos);
  if (valor && typeof valor === 'object') return Object.values(valor).flatMap(textos);
  return [];
}

const todos = [...textos(es), ...textos(proyectos)];

describe('reglas de redacción', () => {
  it.each(['lidere', 'lider', 'arquitecto', 'hecho con ia', 'generado con', 'made with'])(
    'ningún texto contiene «%s»',
    (prohibido) => {
      const culpables = todos.filter((t) => normalizar(t).includes(prohibido));
      expect(culpables).toEqual([]);
    },
  );

  it('ningún texto nombra el diseño gráfico (se refleja, no se comenta)', () => {
    expect(todos.filter((t) => /\bdiseno\b/.test(normalizar(t)))).toEqual([]);
  });

  it('ningún texto tiene forma de número de teléfono', () => {
    expect(todos.filter((t) => /\+?\d[\d\s-]{7,}\d/.test(t))).toEqual([]);
  });

  it('el nombre es exactamente «Juan Sebastian Urbano»', () => {
    expect(es.portada.nombre).toBe('Juan Sebastian Urbano');
  });
});

describe('experiencia aprobada', () => {
  it('conserva las cuatro viñetas aprobadas, sin cambios', () => {
    expect(es.experiencia.vinetas).toEqual([
      'Participé en la auditoría y reconstrucción del sistema de gestión de alianzas, del diagnóstico a la entrega: levantamiento de requisitos con el equipo y rediseño del modelo de datos.',
      'Participé en el control de accesos y en la calidad del sistema con pruebas automatizadas e integración continua en GitHub Actions.',
      'Participé en un flujo de desarrollo asistido por agentes de IA, con revisión humana en QA y documentación.',
      'Elaboré los manuales de usuario y técnicos para que el personal pueda operar y mantener el sistema.',
    ]);
  });

  it('conserva cargo, empresa, fechas y lugar', () => {
    expect(es.experiencia.cargo).toBe('Practicante de Consultoría Técnica · Desarrollo de Software');
    expect(es.experiencia.empresa).toBe('Fundación Mutua');
    expect(es.experiencia.fechas).toBe('ago.–dic. 2026');
    expect(es.experiencia.lugar).toBe('Bogotá, híbrido');
  });
});

describe('proyectos', () => {
  it('son los cinco del descubrimiento, en orden', () => {
    expect(proyectos.map((p) => p.repo)).toEqual([
      'Movil-Condorapp/Movil',
      'JuanS-Urbano/editor-procesos-backend',
      'JuanS-Urbano/editor-procesos-frontend',
      'JuanS-Urbano/visualizacion-datos-icfes-saber11',
      'JuanS-Urbano/sso-arquitectura-software',
    ]);
  });

  it('cada enlace apunta a su repositorio en GitHub', () => {
    for (const p of proyectos) expect(p.url).toBe(`https://github.com/${p.repo}`);
  });

  it('ningún enlace apunta a Fundación Mutua', () => {
    expect(proyectos.filter((p) => normalizar(p.url).includes('mutua'))).toEqual([]);
  });
});
