import type { SkillGroup } from "@/lib/content";

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <section id="skills">
      <div className="wrap">
        <h2>Skills</h2>
        <div className="skills">
          {groups.map(({ group, skills }) => (
            <div key={group}>
              <h3>{group}</h3>
              <ul>{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
