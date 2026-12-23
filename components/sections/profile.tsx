import Image from "next/image";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Section, SectionHeading } from "@/components/layout/structure";
import { SocialLinks } from "@/components/ui/controls";
import { Availability } from "@/components/ui/display";
import { profile, bio, contact } from "@/data/profile";

function Location() {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-muted">
      <MapPin size={16} aria-hidden />
      {contact.location}
    </span>
  );
}

export function Hero() {
  return (
    <Section id="home" className="lg:py-24">
      <div className="grid items-center gap-8 text-center md:grid-cols-[1.8fr_1fr] md:text-left">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:justify-start">
            <Availability>{contact.availability}</Availability>
            <Location />
          </div>
          <div className="space-y-4">
            <h1 className="text-[clamp(2.5rem,5.6vw,5rem)]">
              Hi, I’m <span className="text-accent">{profile.name}.</span>
            </h1>
            <p className="text-xl font-medium tracking-tight text-balance lg:text-3xl">
              {bio.title}
            </p>
          </div>
          <p className="mx-auto max-w-lg text-lg text-pretty text-muted md:mx-0">
            {bio.introduction}
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <a className="control primary" href="#projects">
              Explore Projects <ArrowDown size={17} aria-hidden />
            </a>
            <a className="control secondary" href={`mailto:${contact.email}`}>
              <Mail size={17} aria-hidden />
              Email me
            </a>
          </div>
          <div className="flex justify-center md:justify-start">
            <SocialLinks links={profile.socials} />
          </div>
        </div>
        <div className="relative row-start-1 mx-auto w-36 rounded-full border border-accent/60 p-2 md:col-start-2 md:w-full md:max-w-[344px] md:p-3">
          <Image
            src="/images/profile/portrait.webp"
            alt="Doğa Ünal"
            width={558}
            height={524}
            sizes="(min-width: 768px) 320px, 130px"
            preload
            fetchPriority="high"
            className="aspect-square w-full rounded-full object-cover"
          />
        </div>
      </div>
    </Section>
  );
}

export function About() {
  return (
    <Section id="about">
      <SectionHeading label="01 / Profile">About Me</SectionHeading>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {bio.about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
        <dl className="space-y-5">
          {bio.strengths.map(([name, description]) => (
            <div key={name} className="border-l-2 border-accent/50 pl-5">
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">
                {description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function Contact() {
  return (
    <Section id="contact" className="lg:py-24">
      <div className="grid items-center gap-8 md:grid-cols-2">
        <div>
          <SectionHeading label="06 / Contact">Get in touch</SectionHeading>
          <p className="max-w-lg text-lg text-muted">{contact.invitation}</p>
        </div>
        <div className="space-y-3 md:justify-self-end">
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex min-h-11 items-center gap-3 text-lg font-semibold tracking-tight text-accent hover:underline sm:text-2xl"
          >
            <Mail aria-hidden />
            {contact.email}
          </a>
          <div className="flex flex-wrap items-center gap-x-6">
            <SocialLinks links={profile.socials} />
            <Location />
          </div>
        </div>
      </div>
    </Section>
  );
}
