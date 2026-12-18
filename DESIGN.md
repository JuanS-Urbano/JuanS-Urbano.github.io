# DESIGN.md — Portafolio de Juan Sebastian Urbano (v2, oscuro cobre)

**Estado:** prototipo elegido por Juan el 2026-12-17 en Superdesign (dirección A, «Panel oscuro cobre», con identidad propia); construcción en la rama `rediseno-oscuro-cobre`. Reemplaza la v1 («pliego que cambia de color»), archivada en `docs/archivo/DESIGN-v1-pliego.md`, que Juan descartó por sobria y poco llamativa.

## Por qué cambió
Juan quería algo «más llamativo, organizado y trabajado», con referencias como brittanychiang.com v4, devportfolio y vCard. Lo que tenían en común y la v1 no: estructura a la vista (barra fija, secciones numeradas), contenido en bloques con forma (tarjetas, etiquetas), un acento que se repite, íconos y densidad. La v2 toma ese orden sin copiar ninguna: la tarjeta «Recorrido» (cocina → ingeniería) en el inicio y el cobre son propios.

## Color (src/lib/paleta.ts, fuente única)
| Rol | Valor | Uso |
|---|---|---|
| Página | `#14161A` | fondo de todo el sitio |
| Elevada | `#1C1F25` | tarjeta del recorrido, fichas de habilidades |
| Tarjeta | `#22262D` | proyectos, experiencia, paneles |
| Borde | `#2E333B` | bordes y líneas |
| Texto | `#ECE7E1` | texto principal (12.4–14.7:1) |
| Secundario | `#A8A29A` | párrafos y metadatos (6.0–7.2:1) |
| Acento cobre | `#D9925B` | enlaces, números, botón sólido (5.9–7.1:1) |
| Etiqueta | `#E2A877` sobre tinte cobre 12 % | chips de tecnología (≈6:1) |
| Sobre acento | `#14161A` | texto del botón sólido (7.1:1) |
| Apagado | `#7D776F` | solo decorativo, nunca texto |

Todo texto pasa WCAG AA; lo comprueban `tests/unit/paleta.test.ts` y el barrido de `tests/e2e/contraste.spec.ts`.

## Tipografía (Fontsource, autohospedadas)
- **Bricolage Grotesque**: nombre (800), línea de rol y títulos (700).
- **Atkinson Hyperlegible Next**: texto.
- **Atkinson Hyperlegible Mono**: navegación, números de sección, rutas de repositorio, etiquetas.

## Estructura
1. Barra fija: monograma «JSU», enlaces numerados 01–05, botón «Escríbeme». En móvil, menú con botón (sin JS los enlaces se ven siempre).
2. Inicio en dos columnas: nombre, «Construyo backend con Java y Spring Boot.», entrada, «Ver proyectos» / GitHub, LinkedIn y correo; a la derecha la tarjeta **Recorrido** (Cocina → Ingeniería de Sistemas, y la práctica actual) con un brillo cobre suave.
3. 01. Sobre mí: dos párrafos, etiquetas de tecnologías y la foto (en espera) con marco cobre desplazado.
4. 02. Experiencia: tarjeta con cargo, empresa, fechas y viñetas.
5. 03. Proyectos: los dos editores de procesos destacados (tarjeta ancha con panel visual), el resto en rejilla.
6. 04. Habilidades: cinco grupos; cada habilidad con su **logotipo** (Simple Icons, CC0) en su color de marca si pasa 3:1 sobre la ficha, o en el color del texto. C#, AWS y Mockito no tienen logotipo libre: llevan una ficha con su sigla.
7. 05. Contacto: frase grande, correo ofuscado, «Escríbeme» / «Copiar correo», redes; pie.

## Forma y movimiento
Radio 10 px en tarjetas, 8 px en botones, 999 px en etiquetas. Sin sombras. Hover: tarjetas suben 4 px, enlaces y botones cambian de color en 160 ms `cubic-bezier(0.2, 0, 0, 1)`. Sin animaciones de entrada. Con movimiento reducido, todo a 0 s.

## Íconos
Lucide (ISC) para íconos de línea; GitHub de Simple Icons; LinkedIn dibujado como marca simple. Siempre `aria-hidden`; el nombre lo da el enlace.

## Pendiente
- Foto de Juan (rectángulo gris mientras tanto).
- Imágenes reales para los paneles de los proyectos destacados (hoy, ícono sobre retícula de puntos).

## Ajustes de Juan (2026-12-17, segunda ronda)
- Barra con seis secciones; se recoge en menú por debajo de 1100 px.
- «Proyectos» pasa a **Proyectos destacados** (en la barra sigue «Proyectos»).
- **Habilidades**: áreas con barra cobre. La barra no es una autoevaluación: mide en cuántos proyectos del sitio y en la práctica se aplicó cada área (`src/lib/habilidades.ts`). Sin porcentajes.
- **Tecnologías**: la lista completa de Juan en siete grupos; logotipos en gris (`--secundario`) para no competir con el cobre. C#, SQL, gRPC y VS Code, sin logotipo libre, llevan un ícono genérico de Lucide.
- **Contacto**: mapa de Bogotá (OpenStreetMap, sin cookies, oscurecido con filtro, inerte; enlace para abrirlo) y formulario (nombre, correo, mensaje). Con `PUBLIC_FORMULARIO_URL` (p. ej. Formspree) el mensaje llega al correo; sin él, el formulario abre el programa de correo del visitante con el mensaje listo. Debajo, el correo directo y «Copiar correo».
- **Recorrido**: sin brillo detrás; la cocina muestra los dos títulos del INCAP.

## Ajustes de Juan (2026-12-17, tercera ronda)
- **Habilidades** con porcentajes aproximados (pedido de Juan), ninguno al 100 %, sin nota de método en la página. Estimados a partir de los 31 repositorios a los que Juan tiene acceso en GitHub (lenguajes, commits suyos y archivos de pruebas, Docker y CI) y la práctica:
  - Backend 80: editor-procesos-backend (81 commits, Java/Spring), servicios Java del proyecto de arquitectura (sso, autenticador, ofac, sen, sin), parciales y red social en Spring, Laravel en la práctica.
  - Pruebas 75: decenas de pruebas en el backend, specs del frontend, pruebas unitarias y de integración en CondorApp, pruebas en la práctica.
  - Bases de datos 70: PostgreSQL, Firebase/Firestore, modelo dimensional de Saber 11, rediseño del modelo de datos en la práctica.
  - Móvil 65: CondorApp (58 commits, Kotlin/Compose) y parcial en Kotlin.
  - Frontend 65: editor-procesos-frontend (32 commits, Angular), parcial y SPA en Angular, Shikaku en JavaScript.
  - Contenedores e integración continua 60: Dockerfiles, docker-compose, despliegue con Kubernetes y GitHub Actions.
  - Datos 55: Saber 11 (Python, R, Streamlit) y redes bayesianas con pgmpy.
- **Contacto**: solo formulario y redes; se quitaron el correo visible y «Copiar correo». El correo ya no aparece en la página.
- **Formulario**: Formspree. La dirección va en `FORMULARIO_URL` (`src/lib/formulario.ts`); vacía, el formulario abre el programa de correo del visitante.
- Los enlaces externos (GitHub, LinkedIn, repositorios) abren en una pestaña nueva.

- **Mapa**: Google Maps (pedido de Juan, 2026-12-17), interactivo, oscurecido con filtro; debajo, «Bogotá, Colombia» (el enlace para abrirlo lo da el propio mapa). Google carga sus cookies al mostrar el mapa.

- **Foto** (2026-12-17): retrato de Juan a color (`src/assets/foto-juan.jpg`, recortado 4:5 desde arriba con `scripts/foto.mjs`). En reposo, en grises bajo un tinte cobre que multiplica; al pasar el mouse, a color. El original queda en `fotos-originales/`, fuera de git.
