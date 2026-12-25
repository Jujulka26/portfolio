import Image from "next/image";
import photo from "@/assets/jun.webp";
import type { Profile as ProfileData } from "@/lib/content";

export function Profile({ profile }: { profile: ProfileData }) {
  return (
    <section className="profile">
      <div className="wrap">
        <Image src={photo} alt={profile.name} sizes="150px" preload />
        <h1>{profile.headline}</h1>
        <p>{profile.about}</p>
      </div>
    </section>
  );
}
