export function Languages({ languages }: { languages: string[] }) {
  return (
    <section id="languages" className="records">
      <div className="wrap">
        <h2>Languages</h2>
        <ul className="languages">{languages.map((language) => <li key={language}>{language}</li>)}</ul>
      </div>
    </section>
  );
}
