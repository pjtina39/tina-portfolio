// A jasmine flower and bud, drawn to look fresh: five pointed white petals in a
// slight pinwheel twist, shaded from pure white to a cool cream at the edges,
// a pale green throat, and a bud blushed pink at the tip.
// Put <JasmineDefs /> once inside the <svg> before using <JasmineFlower /> or <JasmineBud />.

export function JasmineDefs() {
  return (
    <>
      <radialGradient id="jas-petal" cx="50%" cy="100%" r="100%" fx="50%" fy="100%">
        <stop offset="0" stopColor="#f1f5e4" />
        <stop offset="0.18" stopColor="#ffffff" />
        <stop offset="0.75" stopColor="#fdfcf8" />
        <stop offset="1" stopColor="#ece9dd" />
      </radialGradient>
      <linearGradient id="jas-shine" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <radialGradient id="jas-eye" cx="50%" cy="50%" r="50%">
        <stop offset="0" stopColor="#d8c25a" />
        <stop offset="0.45" stopColor="#cfdca0" />
        <stop offset="1" stopColor="#eef3dd" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="jas-bud" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset="0.65" stopColor="#fbf3f1" />
        <stop offset="1" stopColor="#ecbcc4" />
      </linearGradient>
    </>
  );
}

// One petal pointing up, base at (0,0), length 1.
const PETAL = "M0,0 C-0.16,-0.15 -0.31,-0.5 -0.27,-0.76 C-0.23,-0.96 -0.07,-1.06 0.03,-1.12 C0.13,-1.01 0.29,-0.84 0.29,-0.6 C0.29,-0.32 0.14,-0.12 0,0 Z";

export function JasmineFlower({ x, y, size, rotate = 0, className, style }: { x: number; y: number; size: number; rotate?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <g className={className} style={style}>
        <g transform={`scale(${size})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <g key={a} transform={`rotate(${a}) translate(0.06 0)`}>
              <path d={PETAL} fill="url(#jas-petal)" stroke="#d9d4c4" strokeWidth={0.6 / size} strokeOpacity="0.7" />
              <path d="M0.01,-0.12 Q0.03,-0.55 0.03,-0.9" stroke="url(#jas-shine)" strokeWidth={1.1 / size} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <circle r="0.2" fill="url(#jas-eye)" />
          <circle r="0.05" fill="#c9ad45" />
        </g>
      </g>
    </g>
  );
}

export function JasmineBud({ x, y, size, rotate = 0 }: { x: number; y: number; size: number; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      <path d="M0,0 C-0.22,-0.3 -0.2,-0.8 0,-1.1 C0.2,-0.8 0.22,-0.3 0,0 Z" fill="url(#jas-bud)" stroke="#e2c9c9" strokeWidth={0.5 / size} />
      <path d="M-0.12,0.05 Q0,-0.18 0.12,0.05 Q0,0.12 -0.12,0.05 Z" fill="#7fa58f" />
      <path d="M0,0.08 L0,0.34" stroke="#7fa58f" strokeWidth={1 / size} strokeLinecap="round" />
    </g>
  );
}
