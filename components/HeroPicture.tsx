import people from "@/themes/neo-swiss/people.webp";

/** People crossing a hall, with one of them marked. Hidden unless the theme shows it. */
export function HeroPicture() {
  return (
    <div className="hero-picture">
      <svg viewBox="0 0 1520 1420" preserveAspectRatio="xMinYMax slice" role="img" aria-label="People crossing a hall, one of them marked human">
        <image href={people.src} width="1520" height="1420" />
        <rect x="488" y="744" width="240" height="472" />
        <path d="M481 658h300v86H481z" />
        <text x="502" y="724">HUMAN</text>
      </svg>
    </div>
  );
}
