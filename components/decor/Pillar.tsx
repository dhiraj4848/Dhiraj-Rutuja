// Carved wooden temple pillar (static SVG; animated by its parent).
export default function Pillar({ height = 460 }: { height?: number }) {
  return (
    <svg width={height * 0.32} height={height} viewBox="0 0 120 460">
      <defs>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0" stopColor="#7a3e16" />
          <stop offset=".45" stopColor="#c0712f" />
          <stop offset="1" stopColor="#6b3413" />
        </linearGradient>
      </defs>
      {/* capital + brackets */}
      <rect x="0" y="0" width="120" height="22" fill="url(#wood)" />
      <path d="M10 22 h100 l-14 30 h-72z" fill="url(#wood)" />
      <rect x="26" y="52" width="68" height="14" rx="3" fill="#8f4a1b" />
      {/* shaft */}
      <rect x="34" y="66" width="52" height="330" fill="url(#wood)" />
      {[110, 180, 250, 320].map((y) => (
        <g key={y}>
          <rect x="30" y={y} width="60" height="10" rx="3" fill="#8f4a1b" />
          <circle cx="60" cy={y + 30} r="6" fill="#d9a441" opacity=".8" />
        </g>
      ))}
      {[46, 60, 74].map((x) => (
        <line key={x} x1={x} y1="70" x2={x} y2="392" stroke="#5c2c0f" strokeOpacity=".35" />
      ))}
      {/* base */}
      <rect x="24" y="396" width="72" height="18" rx="3" fill="#8f4a1b" />
      <rect x="12" y="414" width="96" height="46" fill="url(#wood)" />
    </svg>
  );
}
