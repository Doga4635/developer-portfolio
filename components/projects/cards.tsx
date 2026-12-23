import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Package, ListFilter, ShoppingCart } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/structure";
import { ProjectStatusBadge, SectionLabel } from "@/components/ui/display";
import { ExternalLink } from "@/components/ui/controls";
import { Technologies } from "@/components/ui/technology";
import { projects, imagePath, type Project } from "@/data/projects";

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.repository && (
        <ExternalLink
          href={project.repository}
          aria-label={`${project.name} on GitHub`}
        >
          GitHub
        </ExternalLink>
      )}
      {project.demo && (
        <ExternalLink
          href={project.demo}
          aria-label={`${project.name} live demo`}
        >
          Live Demo
        </ExternalLink>
      )}
    </>
  );
}

function Cover({ project }: { project: Project }) {
  const mobile = project.slug === "apartcom";
  const images = mobile ? project.screenshots : project.screenshots.slice(0, 1);
  return (
    <div className="flex aspect-[2/1] w-full items-center justify-center gap-3 overflow-hidden rounded-control border bg-background sm:gap-5">
      {images.map(({ file, alt }) => (
        <div
          key={file}
          className={mobile ? "relative h-[90%] w-[22%]" : "relative size-full"}
        >
          <Image
            fill
            className="object-contain"
            src={imagePath(project, file)}
            alt={alt}
            sizes={
              mobile
                ? "auto, (min-width: 1024px) 118px, calc(22vw - 16px)"
                : "auto, (min-width: 1024px) 560px, calc(100vw - 76px)"
            }
          />
        </div>
      ))}
      {images.length === 0 && (
        <ol
          aria-label="Shopping workflow"
          className="flex items-center gap-2 sm:gap-4"
        >
          {[
            { label: "Catalog", icon: Package },
            { label: "Filter", icon: ListFilter },
            { label: "Cart", icon: ShoppingCart },
          ].map(({ label, icon: Icon }, index) => (
            <li key={label} className="flex items-center gap-2 sm:gap-4">
              {index > 0 && (
                <ArrowRight size={16} aria-hidden className="text-muted" />
              )}
              <span className="grid justify-items-center gap-2 font-mono text-xs">
                <span className="grid size-12 place-items-center rounded-panel border bg-surface text-accent sm:size-16">
                  <Icon aria-hidden />
                </span>
                {label}
              </span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export function FeaturedProjects() {
  return (
    <Section id="projects">
      <SectionHeading label="03 / Selected work">
        Featured Projects
      </SectionHeading>
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="grid content-start gap-6 rounded-panel border bg-surface p-5 shadow-panel sm:p-7 lg:grid-rows-[auto_1fr] lg:last:col-span-2 lg:last:grid-cols-2 lg:last:grid-rows-1 lg:last:items-center"
          >
            <Cover project={project} />
            <div className="flex h-full flex-col items-start gap-4">
              <div className="flex w-full flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-muted">
                  {project.period}
                </span>
                <ProjectStatusBadge status="Completed" />
              </div>
              <div>
                <SectionLabel>{project.category}</SectionLabel>
                <h3 className="mt-2 text-3xl">{project.name}</h3>
                <p className="mt-1 font-medium">{project.subtitle}</p>
              </div>
              <p className="text-muted">{project.summary}</p>
              <Technologies names={project.highlights} />
              <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-2">
                <Link
                  className="control primary"
                  aria-label={`View Project — ${project.name}`}
                  href={`/projects/${project.slug}`}
                >
                  View Project <ArrowRight size={16} aria-hidden />
                </Link>
                <ProjectLinks project={project} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
