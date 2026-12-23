import { About, Contact, Hero } from "@/components/sections/profile";
import { Skills } from "@/components/sections/skills";
import { FeaturedProjects } from "@/components/projects/cards";
import { Education, Experience } from "@/components/sections/background";
import { bio } from "@/data/profile";
import { pageMetadata, siteName } from "@/lib/seo";

export const metadata = pageMetadata(
  "/",
  siteName,
  bio.title + ". " + bio.introduction,
);

export default function HomePage() {
  return (
    <div className="divide-y">
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Education />
      <Contact />
    </div>
  );
}
