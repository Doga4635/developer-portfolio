import Link from "next/link";
import { Section, SectionHeading } from "@/components/layout/structure";
import { experience } from "@/data/experience";
import { education } from "@/data/education";

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading label="04 / Timeline">Experience</SectionHeading>
      <ol className="ml-2 border-l">
        {experience.map((job) => (
          <li
            key={job.organization}
            className="relative grid gap-3 pb-10 pl-7 last:pb-0 md:grid-cols-[1fr_2fr]"
          >
            <span className="absolute top-1.5 -left-1.5 size-3 rounded-full bg-accent ring-4 ring-background" />
            <p className="font-mono text-sm text-muted">{job.period}</p>
            <div className="space-y-2">
              <h3>{job.role}</h3>
              <p className="font-medium text-accent">{job.organization}</p>
              <p className="max-w-2xl text-muted">{job.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education">
      <SectionHeading label="05 / Background">
        Education &amp; Certifications
      </SectionHeading>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-[1fr_1fr_0.6fr]">
        <div className="space-y-2">
          <h3 className="text-xl">{education.degree}</h3>
          <p>{education.university}</p>
          <p className="font-mono text-sm text-muted">{education.period}</p>
          <p className="text-muted">
            Graduation project ·{" "}
            <Link
              className="text-accent underline underline-offset-4"
              href="/projects/apartcom"
            >
              ApartCom
            </Link>
          </p>
        </div>
        <div>
          <h3 className="mb-3 text-xl">Certifications</h3>
          <ul className="space-y-2">
            {education.certificates.map(([title, issuer]) => (
              <li key={title}>
                {title} <span className="text-muted">· {issuer}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-xl">Languages</h3>
          <dl className="max-w-56 space-y-2">
            {education.languages.map(([language, level]) => (
              <div key={language} className="flex justify-between">
                <dt>{language}</dt>
                <dd className="font-mono text-sm text-muted">{level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
