import { z } from "zod";
import certificatesJson from "@/content/certificates.json";
import educationJson from "@/content/education.json";
import profileJson from "@/content/profile.json";
import projectsJson from "@/content/projects.json";
import skillsJson from "@/content/skills.json";
import workJson from "@/content/work.json";

// Every file in /content is checked here. A mistake stops the build with a
// message naming the file and the field, so the live site keeps working.

const text = z.string().trim().min(1, "Must not be empty");
const link = z.url({ protocol: /^https$/, error: "Must be a full link starting with https://" });
const file = z.string().startsWith("/", "Must start with /, like /certificates/my-file.pdf");
const year = z.number("Must be a year without quotes, like 2027").int().min(1990).max(2100);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Must be year-month, like 2026-09");
const yearOrMonth = z.string().regex(/^\d{4}(-(0[1-9]|1[0-2]))?$/, "Must be a year or year-month in quotes, like 2026 or 2026-09");

export const profileSchema = z.strictObject({
  name: text,
  title: text,
  role: text,
  intro: text,
  headline: text,
  about: text,
  languages: z.array(text).min(1),
  contact: text,
  email: z.email(),
  github: link,
  linkedin: link,
  cv: file.optional(),
});

const picture = z.strictObject({ src: file, alt: text, width: z.number().int(), height: z.number().int() });

/** One thing to remember about a project, named by the skill behind it: a real screen, a few facts in large letters, or both. */
export const highlightSchema = z
  .strictObject({
    skill: text,
    heading: text,
    text,
    picture: picture.optional(),
    facts: z.array(z.strictObject({ value: text, label: text })).min(1).optional(),
  })
  .refine((h) => h.picture || h.facts, "Needs a picture, facts or both");

/** A result worth more room, only where a project has one: a few words, then a table, bars or a few outcomes. `strong` is the table row to notice, counted from 0. */
export const sectionSchema = z
  .strictObject({
    heading: text,
    text,
    note: text.optional(),
    outcomes: z.array(z.strictObject({ name: text, text })).min(2).max(4).optional(),
    columns: z.array(text).min(2).optional(),
    rows: z.array(z.array(text)).min(1).optional(),
    strong: z.number().int().min(0).optional(),
    bars: z.array(z.strictObject({ label: text, value: z.number().min(0).max(100) })).min(2).optional(),
  })
  .refine((s) => [s.rows, s.bars, s.outcomes].filter(Boolean).length === 1, "Needs one of: rows, bars or outcomes")
  .refine((s) => Boolean(s.columns) === Boolean(s.rows), "columns and rows go together")
  .refine((s) => !s.rows || s.rows.every((row) => row.length === s.columns?.length), "Every row needs one value for each column")
  .refine((s) => s.strong === undefined || s.strong < (s.rows?.length ?? 0), "strong must be the number of a row, counted from 0");

export const projectSchema = z
  .strictObject({
    id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use small letters, numbers and dashes, like my-project"),
    name: text,
    kind: text,
    summary: text,
    stack: z.array(text).min(1),
    demo: z.enum(["swipe", "matching", "pipeline", "shapes", "monitor", "website"]).optional(),
    code: link.optional(),
    live: z.strictObject({ label: text, url: link }).optional(),
    image: z.strictObject({ src: file, alt: text }).optional(),
    highlights: z.array(highlightSchema).min(1),
    steps: z.array(z.strictObject({ name: text, text })).min(2).max(5),
    sections: z.array(sectionSchema).default([]),
    next: text.optional(),
  })
  .refine((p) => p.demo !== "website" || (p.live && p.image), "The website demo needs both live and image");

export const skillGroupSchema = z.strictObject({ group: text, skills: z.array(text).min(1) });

export const schoolSchema = z
  .strictObject({
    school: text,
    course: text,
    start: year,
    end: year.nullable(),
    cgpa: text.optional(),
    notes: z.array(text).default([]),
  })
  .refine((s) => s.end === null || s.end >= s.start, "end must not be before start");

export const educationSchema = z.strictObject({
  schools: z.array(schoolSchema),
});

export const jobSchema = z
  .strictObject({
    role: text,
    company: text,
    start: month,
    end: month.nullable(),
    text: z.array(text).min(1),
    tools: z.array(text).default([]),
    link: link.optional(),
  })
  .refine((j) => j.end === null || j.end >= j.start, "end must not be before start");

export const certificateSchema = z.strictObject({
  title: text,
  issuer: text,
  date: yearOrMonth,
  detail: text.optional(),
  link: z.union([link, file], "Must start with https:// or with /, like /certificates/my-file.pdf").optional(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Section = z.infer<typeof sectionSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Job = z.infer<typeof jobSchema>;
export type Certificate = z.infer<typeof certificateSchema>;

export function check<T extends z.ZodType>(name: string, schema: T, data: unknown): z.infer<T> {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  throw new Error(`Please fix content/${name}\n${z.prettifyError(result.error)}`);
}

export function checkIds(list: Project[]) {
  const ids = list.map((p) => p.id);
  const twice = ids.find((id, i) => ids.indexOf(id) !== i);
  if (twice) throw new Error(`Please fix content/projects.json\nTwo projects use the id "${twice}"`);
  return list;
}

/** Current jobs first, then the most recent. */
export const newestJobs = (jobs: Job[]) =>
  jobs.toSorted((a, b) => (b.end ?? "9999").localeCompare(a.end ?? "9999") || b.start.localeCompare(a.start));

export const newestCertificates = (list: Certificate[]) => list.toSorted((a, b) => b.date.localeCompare(a.date));

export const profile = check("profile.json", profileSchema, profileJson);
export const projects = checkIds(check("projects.json", z.array(projectSchema), projectsJson));
export const skills = check("skills.json", z.array(skillGroupSchema), skillsJson);
export const education = check("education.json", educationSchema, educationJson);
export const work = newestJobs(check("work.json", z.array(jobSchema), workJson));
export const certificates = newestCertificates(check("certificates.json", z.array(certificateSchema), certificatesJson));
