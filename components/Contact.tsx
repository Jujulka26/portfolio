import type { Profile } from "@/lib/content";

export function Contact({ profile }: { profile: Profile }) {
  return (
    <section id="contact" className="contact">
      <div className="backdrop" aria-hidden="true" />
      <div className="wrap">
        <h2>{profile.contact}</h2>
        <div className="actions">
          <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
          <a className="btn quiet" href={profile.linkedin}>LinkedIn</a>
          <a className="btn quiet" href={profile.github}>GitHub</a>
        </div>
      </div>
    </section>
  );
}
