import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { PageFade } from "@/components/Shared";
import { Sculpture } from "@/components/Sculpture";
import { profile, projects } from "@/lib/content";
import { siteUrl } from "@/lib/site";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <PageFade>
        <div>
          <Sculpture />
          <Hero profile={profile} />
          <Projects projects={projects} />
        </div>
      </PageFade>
    </>
  );
}
