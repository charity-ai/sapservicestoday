// Small inline flags for the EN/ES toggle (no emoji, no image requests).
export function FlagUS() {
  const stripes = [0, 1.538, 3.077, 4.615, 6.154, 7.692, 9.231];
  return (
    <svg viewBox="0 0 19 10" width="22" height="12" aria-hidden="true">
      <rect width="19" height="10" fill="#fff" />
      <g fill="#B22234">{stripes.map((y) => <rect key={y} y={y} width="19" height="0.769" />)}</g>
      <rect width="7.6" height="5.385" fill="#3C3B6E" />
    </svg>
  );
}

export function FlagSpain() {
  return (
    <svg viewBox="0 0 750 500" width="22" height="12" aria-hidden="true">
      <rect width="750" height="500" fill="#AA151B" />
      <rect y="125" width="750" height="250" fill="#F1BF00" />
    </svg>
  );
}

export function FlagMexico() {
  return (
    <svg viewBox="0 0 21 12" width="22" height="12" aria-hidden="true">
      <rect width="7" height="12" fill="#006847" />
      <rect x="7" width="7" height="12" fill="#fff" />
      <rect x="14" width="7" height="12" fill="#CE1126" />
      <circle cx="10.5" cy="6" r="1.9" fill="#8C5A2B" />
      <path d="M8.9 7.1 Q10.5 8.9 12.1 7.1" stroke="#006847" strokeWidth="0.6" fill="none" />
    </svg>
  );
}
