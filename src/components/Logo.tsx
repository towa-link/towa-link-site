type LogoProps = {
  compact?: boolean;
  light?: boolean;
};

export default function Logo({ compact = false, light = false }: LogoProps) {
  const accent = light ? "#8ec5ff" : "#1565c0";
  const node = light ? "#ffffff" : "#1976d2";
  const text = light ? "#ffffff" : "#1565c0";

  return (
    <span className="logo" aria-label="TOWALINK">
      <svg
        className="logo-mark"
        viewBox="0 0 48 48"
        role="img"
        aria-hidden="true"
        focusable="false"
      >
        <line x1="24" y1="24" x2="7" y2="7" stroke={accent} strokeWidth="2" />
        <line x1="24" y1="24" x2="41" y2="7" stroke={accent} strokeWidth="2" />
        <line x1="24" y1="24" x2="7" y2="41" stroke={accent} strokeWidth="2" />
        <line x1="24" y1="24" x2="41" y2="41" stroke={accent} strokeWidth="2" />
        <circle cx="7" cy="7" r="4" fill={node} />
        <circle cx="41" cy="7" r="4" fill={node} />
        <circle cx="7" cy="41" r="4" fill={node} />
        <circle cx="41" cy="41" r="4" fill={node} />
        <circle cx="24" cy="24" r="7" fill={accent} />
      </svg>
      <span className="logo-text" style={{ color: text }}>
        <span className="logo-word">TOWALINK</span>
        {!compact && <span className="logo-sub">合同会社 · TOKYO</span>}
      </span>
    </span>
  );
}
