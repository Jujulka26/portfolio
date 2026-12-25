import { HeroPicture } from "@/components/HeroPicture";
import type { Profile } from "@/lib/content";
import { publicFile } from "@/lib/site";

export function Hero({ profile }: { profile: Profile }) {
  return (
    <section id="home" className="hero">
      <div className="wrap">
        <h1>{profile.name}</h1>
        <p className="role">{profile.role}</p>
        <p className="intro">{profile.intro}</p>
        <div className="actions">
          <a className="btn" href="#projects">View projects</a>
          {profile.cv && <a className="btn quiet" href={publicFile(profile.cv)} download>Download CV</a>}
          <div className="contact-links">
            <a className="text-link" href={profile.linkedin}>LinkedIn</a>
            <a className="text-link" href={profile.github}>GitHub</a>
            <a className="text-link" href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
      </div>
      <HeroPicture />
    </section>
  );
}
