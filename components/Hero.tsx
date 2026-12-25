import type { Profile } from "@/lib/content";
import { publicFile } from "@/lib/site";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="home" className="hero">
      <div className="backdrop" aria-hidden="true" />
      <div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn" href="#projects">View projects</a>
          {profile.cv ? (
            <a className="btn quiet" href={publicFile(profile.cv)} download>Download CV</a>
          ) : (
            <a className="btn quiet" href={`mailto:${profile.email}`}>Email me</a>
          )}
        </div>
      </div>
    </section>
  );
}
