/** Symbole SOLÉRA : une fleur abstraite à six pétales autour d'une pierre taillée. */
export function BrandMark({ className, petals = "currentColor", stone = "currentColor" }: { className?: string; petals?: string; stone?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {Array.from({ length: 6 }, (_, i) => (
        <ellipse key={i} cx="50" cy="24" rx="13" ry="22" fill={petals} transform={`rotate(${i * 60} 50 50)`} />
      ))}
      <path d="M50 36 L62 50 L50 64 L38 50 Z" fill={stone} stroke="#1a1412" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}

/** Pastille ronde qui tourne, avec la signature de la marque. */
export function SignatureBadge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <path id="badge-ring" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" />
      </defs>
      <circle cx="100" cy="100" r="96" fill="#f4c842" />
      <text fontFamily="Anton, sans-serif" fontSize="17" fill="#1a1412">
        <textPath href="#badge-ring" textLength="458" lengthAdjust="spacingAndGlyphs">JEWELRY MADE TO BE SEEN ✺ JEWELRY MADE TO BE SEEN ✺ </textPath>
      </text>
      <svg x="64" y="64" width="72" height="72" viewBox="0 0 100 100">
        <BrandMark petals="#f04438" stone="#253dcc" />
      </svg>
    </svg>
  );
}
