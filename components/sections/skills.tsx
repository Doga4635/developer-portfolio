import { Section, SectionHeading } from "@/components/layout/structure";
import { Technologies } from "@/components/ui/technology";
import { levels, skills, learning } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading label="02 / Toolkit">Technical Skills</SectionHeading>
      <div className="grid gap-x-12 lg:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category} className="space-y-5 border-t py-7">
            <h3 className="text-xl">{group.category}</h3>
            <dl className="space-y-3">
              {levels.map(
                (level) =>
                  group[level].length > 0 && (
                    <div
                      key={level}
                      className="grid gap-2 sm:grid-cols-[6rem_1fr]"
                    >
                      <dt
                        className={`pt-2 font-mono text-xs ${level === "Core" ? "text-accent" : "text-muted"}`}
                      >
                        {level}
                      </dt>
                      <dd>
                        <Technologies names={group[level]} />
                      </dd>
                    </div>
                  ),
              )}
            </dl>
          </div>
        ))}
      </div>
      <div className="mt-4 rounded-panel border bg-surface p-6">
        <h3 className="mb-4 text-xl">Currently Learning</h3>
        <Technologies names={learning} />
      </div>
    </Section>
  );
}
