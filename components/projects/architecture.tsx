import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Card } from "@/components/ui/display";

export function Architecture({ project }: { project: Project }) {
  return (
    <figure>
      <Card className="space-y-6">
        {project.flows.map((flow) => (
          <ol
            key={flow.join("-")}
            className="flex flex-col items-center justify-center gap-2 lg:flex-row"
          >
            {flow.map((node, index) => (
              <li
                key={node}
                className="flex flex-col items-center gap-2 lg:flex-row"
              >
                {index > 0 && (
                  <ArrowRight
                    size={18}
                    aria-hidden
                    className="shrink-0 rotate-90 text-accent lg:rotate-0"
                  />
                )}
                <span className="rounded-control border bg-background px-4 py-3 text-center font-mono text-sm">
                  {node}
                </span>
              </li>
            ))}
          </ol>
        ))}
      </Card>
      <figcaption className="mt-5 max-w-3xl text-muted">
        {project.architecture}
      </figcaption>
    </figure>
  );
}
