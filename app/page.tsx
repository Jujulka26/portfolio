import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Profile } from "@/components/Profile";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { certificates, education, profile, projects, skills, work } from "@/lib/content";
import { showDate } from "@/lib/dates";
import { publicFile, siteUrl } from "@/lib/site";

// A section with nothing in its content file is left out, together with its menu link.
const sections = [
  { id: "profile", label: "Profile", show: true },
  { id: "projects", label: "Projects", show: projects.length > 0 },
  { id: "skills", label: "Skills", show: skills.length > 0 },
  { id: "education", label: "Education", show: education.schools.length > 0 },
  { id: "work", label: "Work", show: work.length > 0 },
  { id: "certificates", label: "Certificates", show: certificates.length > 0 },
  { id: "contact", label: "Contact", show: true },
].filter((section) => section.show);
const shown = new Set(sections.map((section) => section.id));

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
      <a className="btn skip" href="#main">Skip to content</a>
      <Nav name={profile.name} email={profile.email} items={sections.map(({ id, label }) => ({ id, label }))} />
      <main id="main">
        <Hero profile={profile} />
        <Profile profile={profile} />
        {shown.has("projects") && <Projects projects={projects} />}
        {shown.has("skills") && <Skills groups={skills} />}
        {shown.has("education") && <Education education={education} />}
        {shown.has("work") && (
          <Timeline
            id="work"
            heading="Work"
            items={work.map((job) => ({
              when: `${showDate(job.start)} to\u00a0${job.end ? showDate(job.end) : "now"}`,
              title: job.role,
              from: job.company,
              text: job.text,
              tools: job.tools,
              link: job.link ? { label: "Visit website", url: job.link } : undefined,
            }))}
          />
        )}
        {shown.has("certificates") && (
          <Timeline
            id="certificates"
            heading="Certificates"
            items={certificates.map((c) => ({
              when: showDate(c.date),
              title: c.title,
              from: c.issuer,
              text: c.detail ? [c.detail] : [],
              tools: [],
              link: c.link ? { label: "View certificate", url: publicFile(c.link) } : undefined,
            }))}
          />
        )}
        <Contact profile={profile} />
      </main>
    </>
  );
}
