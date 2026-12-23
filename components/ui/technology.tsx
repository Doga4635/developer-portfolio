import {
  type SimpleIcon,
  siAndroid,
  siC,
  siCplusplus,
  siCss,
  siDart,
  siDocker,
  siDotnet,
  siFigma,
  siFirebase,
  siFlask,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGithubcopilot,
  siGo,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siJira,
  siMysql,
  siNextdotjs,
  siNginx,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siSpringboot,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
} from "simple-icons";
import { TechnologyBadge } from "./display";

const marks: Partial<Record<string, SimpleIcon>> = {
  "Android Development": siAndroid,
  C: siC,
  "C++": siCplusplus,
  CSS: siCss,
  Dart: siDart,
  Docker: siDocker,
  ".NET": siDotnet,
  ".NET 6": siDotnet,
  ".NET 10": siDotnet,
  Figma: siFigma,
  Firebase: siFirebase,
  Flask: siFlask,
  Flutter: siFlutter,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Actions": siGithubactions,
  "GitHub Copilot": siGithubcopilot,
  Go: siGo,
  "Google Gemini": siGooglegemini,
  HTML: siHtml5,
  JavaScript: siJavascript,
  Jira: siJira,
  MySQL: siMysql,
  "Next.js": siNextdotjs,
  Nginx: siNginx,
  "Node.js": siNodedotjs,
  PostgreSQL: siPostgresql,
  Postman: siPostman,
  Python: siPython,
  React: siReact,
  "Spring Boot": siSpringboot,
  SQLite: siSqlite,
  "Tailwind CSS": siTailwindcss,
  TypeScript: siTypescript,
  Vercel: siVercel,
  Vite: siVite,
};

export function Technologies({ names }: { names: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {names.map((name) => {
        const mark = marks[name];
        return (
          <li key={name}>
            <TechnologyBadge
              name={name}
              logo={
                mark && (
                  <svg
                    viewBox="0 0 24 24"
                    className="size-4 fill-current text-muted"
                  >
                    <path d={mark.path} />
                  </svg>
                )
              }
            />
          </li>
        );
      })}
    </ul>
  );
}
