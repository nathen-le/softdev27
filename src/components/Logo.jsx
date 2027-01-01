export default function Logo({ size = 30 }) {
  return (
    <span className="logo">
      <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
        <rect x="6" y="6" width="52" height="52" rx="12" fill="#111" />
        <rect x="18" y="18" width="28" height="28" rx="4" fill="#C6FF3D" />
        <path d="M34 22l-8 12h6l-2 8 8-12h-6z" fill="#111" />
        <g stroke="#C6FF3D" strokeWidth="3" strokeLinecap="round">
          <path d="M24 6v6M32 6v6M40 6v6M24 52v6M32 52v6M40 52v6M6 24h6M6 32h6M6 40h6M52 24h6M52 32h6M52 40h6" />
        </g>
      </svg>
      <span className="logo-word">Circuit<span>Craft</span></span>
    </span>
  );
}
