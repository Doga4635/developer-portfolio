import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Container } from "@/components/layout/structure";
import { ProjectStatusBadge, SectionLabel } from "@/components/ui/display";
import { Technologies } from "@/components/ui/technology";
import { ProjectLinks } from "@/components/projects/cards";
import { Architecture } from "@/components/projects/architecture";
import { GalleryImage } from "@/components/projects/gallery";
import { projects, imagePath } from "@/data/projects";
import { profile } from "@/data/profile";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };
async function getProject({ params }: Props) {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const project = await getProject(props);
  return pageMetadata(
    `/projects/${project.slug}`,
    `${project.name} — ${project.subtitle} | ${profile.name}`,
    project.summary,
  );
}

export default async function ProjectPage(props: Props) {
  const project = await getProject(props);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const mobile = project.slug === "apartcom";
  return (
    <Container>
      <article className="divide-y">
        <header className="space-y-8 py-10 md:py-14">
          <Link href="/#projects" className="external text-muted">
            <ArrowLeft size={18} aria-hidden />
            Back to Projects
          </Link>
          <div className="flex flex-col gap-6 md:flex-row-reverse md:items-center md:justify-between">
            {project.logo && (
              <div
                className={`relative h-20 shrink-0 ${mobile || project.slug === "smartlead-ai" ? "w-24" : "w-56"}`}
              >
                <Image
                  fill
                  sizes="224px"
                  src={imagePath(project, "logo")}
                  alt={`${project.logo} logo`}
                  className="rounded-control object-contain object-left"
                />
              </div>
            )}
            <div className="space-y-4">
              <SectionLabel>{project.category}</SectionLabel>
              <h1>{project.name}</h1>
              <p className="text-xl font-medium tracking-tight sm:text-2xl">
                {project.subtitle}
              </p>
            </div>
          </div>
          <p className="max-w-2xl text-lg text-muted">{project.summary}</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <dl className="flex flex-wrap gap-x-8 gap-y-4 text-sm">
              <div>
                <dt className="text-muted">Development period</dt>
                <dd>{project.period}</dd>
              </div>
              <div>
                <dt className="text-muted">My Role</dt>
                <dd>{project.role}</dd>
              </div>
            </dl>
            <ProjectStatusBadge status="Completed" />
            <ProjectLinks project={project} />
          </div>
        </header>
        <section className="grid gap-8 py-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <h2>Project Overview</h2>
            <p className="text-muted">{project.overview}</p>
            <h3>Technology Stack</h3>
            <Technologies names={project.technologies} />
          </div>
          <div className="space-y-5">
            <h2>Key Features</h2>
            <ul className="space-y-3">
              {project.features.map((feature) => (
                <li className="flex gap-3 text-muted" key={feature}>
                  <Check
                    className="mt-1 shrink-0 text-accent"
                    size={18}
                    aria-hidden
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <section className="space-y-6 py-12">
          <h2>System Architecture</h2>
          <Architecture project={project} />
        </section>
        <section className="grid gap-8 py-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-5">
            <h2>My Contributions</h2>
            <p className="text-muted">{project.contribution}</p>
          </div>
          {project.challenge && (
            <div className="space-y-5">
              <h2>Technical Challenge</h2>
              <p>{project.challenge.problem}</p>
              <p className="text-muted">{project.challenge.solution}</p>
            </div>
          )}
        </section>
        {project.screenshots.length > 0 && (
          <section className="space-y-6 py-12">
            <h2>Screenshot Gallery</h2>
            <div
              className={`grid gap-6 ${mobile ? "mx-auto max-w-4xl sm:grid-cols-3" : "md:grid-cols-2"}`}
            >
              {project.screenshots.map((image) => (
                <GalleryImage
                  key={image.file}
                  image={image}
                  src={imagePath(project, image.file)}
                  mobile={mobile}
                />
              ))}
            </div>
          </section>
        )}
      </article>
      <nav
        aria-label="Project navigation"
        className="flex flex-wrap items-center justify-between gap-4 border-t py-10"
      >
        <Link className="external" href="/#projects">
          <ArrowLeft size={16} aria-hidden />
          All projects
        </Link>
        <Link className="control primary" href={`/projects/${next.slug}`}>
          Next · {next.name}
          <ArrowRight size={16} aria-hidden />
        </Link>
      </nav>
    </Container>
  );
}
