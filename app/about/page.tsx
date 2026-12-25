import type { Metadata } from "next";
import { Education } from "@/components/Education";
import { Languages } from "@/components/Languages";
import { Profile } from "@/components/Profile";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { certificates, education, profile, skills, work } from "@/lib/content";
import { showDate } from "@/lib/dates";
import { pageMetadata } from "@/lib/metadata";
import { publicFile } from "@/lib/site";

export const metadata: Metadata = pageMetadata("About", profile.about, "/about");

// A section with nothing in its content file is left out.
export default function About() {
  return (
    <>
      <div className="on-one-wall">
        <Profile profile={profile} />
        <Languages languages={profile.languages} />
        {education.schools.length > 0 && <Education education={education} />}
      </div>
      {skills.length > 0 && <Skills groups={skills} />}
      {work.length > 0 && (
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
      {certificates.length > 0 && (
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
    </>
  );
}
