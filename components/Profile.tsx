import Image from "next/image";
import photo from "@/assets/jun.webp";
import type { Profile as ProfileData } from "@/lib/content";
import { TextSize } from "./TextSize";

export function Profile({ profile }: { profile: ProfileData }) {
  return (
    <section id="profile">
      <div className="wrap profile">
        <div>
          <div className="who">
            <Image src={photo} alt={profile.name} sizes="170px" />
            <h2>{profile.headline}</h2>
          </div>
          <p className="about">{profile.about}</p>
          <dl className="facts">
            {profile.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="strengths">
          {profile.strengths.map(({ name, text, tools }) => (
            <li key={name}>
              <h3>{name}</h3>
              <p>{text}</p>
              <p className="tools">{tools.join(", ")}</p>
            </li>
          ))}
        </ul>
        <TextSize />
      </div>
    </section>
  );
}
