export function Logo() {
  return (
    <svg className="logo-mark" viewBox="0 0 32 32" aria-hidden>
      <rect width="32" height="32" rx="8" className="logo-bg" />
      <g className="logo-strings">
        <line x1="9" y1="7" x2="9" y2="25" />
        <line x1="14" y1="7" x2="14" y2="25" />
        <line x1="19" y1="7" x2="19" y2="25" />
        <line x1="24" y1="7" x2="24" y2="25" />
      </g>
      <circle cx="14" cy="13" r="3" className="logo-dot" />
    </svg>
  )
}
