// The English rose, drawn flat and heraldic: red outer petals, white inner
// petals, a navy outline and a gold centre.

const NAVY = "#12213f";
const RED = "#c22a2e";
const GREEN = "#2c6454";

// Heraldic rose petal pointing up, base at (0,0), length 1.
const ROSE_PETAL = "M0,-0.1 C-0.5,-0.22 -0.74,-0.72 -0.44,-0.98 C-0.27,-1.12 -0.08,-1.06 0,-0.94 C0.08,-1.06 0.27,-1.12 0.44,-0.98 C0.74,-0.72 0.5,-0.22 0,-0.1 Z";
const five = [0, 72, 144, 216, 288];

export function Rose({ x, y, size, rotate = 0 }: { x: number; y: number; size: number; rotate?: number }) {
  const w = 1.6 / size;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      {/* sepals between the petals */}
      {five.map((a) => (
        <path key={`s${a}`} d="M0,-0.5 L-0.11,-0.95 L0,-1.2 L0.11,-0.95 Z" fill={GREEN} transform={`rotate(${a + 36})`} />
      ))}
      {five.map((a) => (
        <path key={`o${a}`} d={ROSE_PETAL} fill={RED} stroke={NAVY} strokeWidth={w} strokeLinejoin="round" transform={`rotate(${a})`} />
      ))}
      {five.map((a) => (
        <path key={`i${a}`} d={ROSE_PETAL} fill="#ffffff" stroke={NAVY} strokeWidth={w / 0.52} strokeLinejoin="round" transform={`rotate(${a + 36}) scale(0.52)`} />
      ))}
      <circle r="0.15" fill="#b08a3c" stroke={NAVY} strokeWidth={w} />
    </g>
  );
}
