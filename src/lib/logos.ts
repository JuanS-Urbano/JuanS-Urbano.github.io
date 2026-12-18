// Logotipos de tecnologías desde Simple Icons (CC0), en gris para no competir con el cobre.
// Las que no están en Simple Icons (C#, SQL, gRPC, VS Code) llevan un ícono genérico de Lucide.
import * as si from 'simple-icons';

type Icono = { path: string };
export type Logo = { tipo: 'svg'; path: string } | { tipo: 'generico'; icono: 'database' | 'codigo' };

const ICONOS = si as unknown as Record<string, Icono | undefined>;

const SLUGS: Record<string, string> = {
  Java: 'siOpenjdk', TypeScript: 'siTypescript', Kotlin: 'siKotlin', Python: 'siPython', R: 'siR',
  PHP: 'siPhp', JavaScript: 'siJavascript', HTML5: 'siHtml5', CSS3: 'siCss',
  'Spring Boot': 'siSpringboot', 'Spring Security': 'siSpringsecurity', Angular: 'siAngular',
  'ASP.NET Core': 'siDotnet', 'Jetpack Compose': 'siJetpackcompose', Laravel: 'siLaravel',
  pandas: 'siPandas', Streamlit: 'siStreamlit', tidyverse: 'siTidyverse', Plotly: 'siPlotly',
  PostgreSQL: 'siPostgresql', SQLite: 'siSqlite', Firebase: 'siFirebase', RabbitMQ: 'siRabbitmq',
  Docker: 'siDocker', Kubernetes: 'siKubernetes', NGINX: 'siNginx', 'GitHub Actions': 'siGithubactions',
  JUnit5: 'siJunit5', Selenium: 'siSelenium', JMeter: 'siApachejmeter', SonarQube: 'siSonarqubeserver', Vitest: 'siVitest',
  Git: 'siGit', GitHub: 'siGithub', 'IntelliJ IDEA': 'siIntellijidea', 'Android Studio': 'siAndroidstudio', Postman: 'siPostman',
};


export function logoDe(nombre: string): Logo {
  const icono = SLUGS[nombre] ? ICONOS[SLUGS[nombre]] : undefined;
  if (icono) return { tipo: 'svg', path: icono.path };
  return { tipo: 'generico', icono: nombre === 'SQL' ? 'database' : 'codigo' };
}
