// Hero illustration, drawn by hand in SVG (no images).
// A Song dynasty round-fan painting set in an English manuscript roundel:
// ink mountains and tea terraces on the left, a junk with batten sails on the
// Maritime Silk Road, and on the far shore a Norman keep of the same centuries.
// A jasmine sprig crosses the frame; a vermilion seal signs it.

const INK = "#1f2426";
const CELADON = "#9dbcae";
const CELADON_DEEP = "#3d6b5c";
const WASH = "#dde8e0";
const GOLD = "#a8843f";
const TEA = "#6f5233";
const SEAL = "#a8382b";
const JASMINE = "#fffdf6";

const C = 210; // centre of the roundel
const R = 168; // radius of the painting

// Small batten sail: a quadrilateral with horizontal ribs.
function Sail({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const ribs = [0.2, 0.4, 0.6, 0.8];
  return (
    <g>
      <path d={`M${x},${y} Q${x + w * 0.65},${y - 4} ${x + w},${y + 3} L${x + w * 0.92},${y + h} L${x + 2},${y + h} Z`} fill={TEA} fillOpacity="0.78" />
      {ribs.map((r) => (
        <path key={r} d={`M${x + 1},${y + h * r} Q${x + w * 0.5},${y + h * r - 2} ${x + w * 0.97},${y + h * r + 1}`} stroke={JASMINE} strokeOpacity="0.55" strokeWidth="0.8" fill="none" />
      ))}
    </g>
  );
}

function Jasmine({ x, y, r, rot = 0 }: { x: number; y: number; r: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy={-r} rx={r * 0.48} ry={r * 0.95} fill={JASMINE} stroke="#cfc4ac" strokeWidth="0.6" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.28} fill={GOLD} fillOpacity="0.85" />
    </g>
  );
}

export function HeroVisual() {
  return (
    <figure>
      <svg viewBox="0 0 420 430" className="h-auto w-full" role="img" aria-label="A round painting: ink mountains and tea terraces, a sailing junk crossing the sea towards a Norman tower, framed in gold with a jasmine sprig and a red seal">
        <defs>
          <clipPath id="fan">
            <circle cx={C} cy={C} r={R} />
          </clipPath>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f7f2e7" />
            <stop offset="1" stopColor={WASH} />
          </linearGradient>
          <linearGradient id="peak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={INK} stopOpacity="0.78" />
            <stop offset="0.7" stopColor={INK} stopOpacity="0.12" />
            <stop offset="1" stopColor={INK} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="farpeak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={CELADON_DEEP} stopOpacity="0.45" />
            <stop offset="1" stopColor={CELADON_DEEP} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={WASH} />
            <stop offset="1" stopColor={CELADON} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* ---- the painting ---- */}
        <g clipPath="url(#fan)">
          <rect x="0" y="0" width="420" height="420" fill="url(#sky)" />

          {/* gold sun, as burnished leaf in a manuscript */}
          <circle cx="300" cy="118" r="17" fill={GOLD} fillOpacity="0.75" />
          <circle cx="300" cy="118" r="22" fill="none" stroke={GOLD} strokeOpacity="0.35" />

          {/* far peaks */}
          <path d="M40,250 L70,150 Q78,120 92,138 L110,96 Q122,70 134,100 L150,150 Q160,128 172,150 L196,250 Z" fill="url(#farpeak)" />
          {/* near peaks, ink wash with texture strokes */}
          <path d="M20,262 Q44,200 60,186 Q70,150 84,170 Q96,118 112,140 Q128,104 140,150 Q150,176 166,182 Q186,214 214,262 Z" fill="url(#peak)" />
          {[[84, 172, 92, 210], [112, 142, 118, 200], [140, 152, 146, 214], [62, 190, 70, 230]].map(([x1, y1, x2, y2]) => (
            <path key={`${x1}`} d={`M${x1},${y1} Q${x1 + 2},${(y1 + y2) / 2} ${x2},${y2}`} stroke={INK} strokeOpacity="0.35" strokeWidth="1.2" fill="none" strokeLinecap="round" />
          ))}

          {/* mist */}
          <ellipse className="mist" cx="120" cy="226" rx="110" ry="9" fill="#fbf8f1" fillOpacity="0.8" />

          {/* tea terraces on the foreground hill */}
          <path d="M30,300 Q60,236 120,240 Q170,246 196,300 Z" fill={CELADON_DEEP} fillOpacity="0.32" />
          {[250, 260, 270, 280, 290].map((y, i) => (
            <path key={y} d={`M${52 - i * 4},${y + 4} Q120,${y - 12} ${170 + i * 5},${y + 6}`} stroke={CELADON_DEEP} strokeOpacity="0.55" strokeWidth="1.4" strokeDasharray="2 3" fill="none" />
          ))}

          {/* far shore with a Norman keep */}
          <path d="M228,252 Q270,240 320,244 Q360,246 400,252 L400,262 L228,262 Z" fill={INK} fillOpacity="0.18" />
          <g fill={INK} fillOpacity="0.55">
            <rect x="300" y="214" width="34" height="34" />
            <rect x="297" y="206" width="8" height="42" />
            <rect x="329" y="206" width="8" height="42" />
            {[306, 313, 320].map((x) => (
              <rect key={x} x={x} y="209" width="4" height="5" />
            ))}
          </g>
          <g fill="#fbf8f1" fillOpacity="0.7">
            {[307, 317, 325].map((x) => (
              <path key={x} d={`M${x},232 v-5 a2,2 0 0 1 4,0 v5 Z`} />
            ))}
          </g>

          {/* sea */}
          <rect x="0" y="256" width="420" height="170" fill="url(#sea)" />
          {[276, 298, 322, 348].map((y, i) => (
            <path
              key={y}
              className="swell"
              d={`M0,${y} ${`q15,${i % 2 ? -7 : -6} 30,0 `.repeat(14).trim()}`}
              stroke={CELADON_DEEP}
              strokeOpacity={0.45 - i * 0.06}
              strokeWidth="1.1"
              fill="none"
              style={{ animationDelay: `${i * -1.2}s` }}
            />
          ))}

          {/* the junk, under sail towards the far shore */}
          <g className="sail">
            <Sail x={196} y={222} w={24} h={36} />
            <Sail x={224} y={232} w={18} h={26} />
            <path d="M184,262 Q186,272 206,274 L250,274 Q262,268 266,258 Z" fill={INK} fillOpacity="0.88" />
            <path d="M184,262 L178,256" stroke={INK} strokeWidth="2" />
            <line x1="208" y1="218" x2="208" y2="262" stroke={INK} strokeWidth="1.2" />
            <line x1="232" y1="228" x2="232" y2="262" stroke={INK} strokeWidth="1" />
          </g>
          <path d="M150,282 Q180,276 200,280" stroke={JASMINE} strokeWidth="1.2" strokeOpacity="0.8" fill="none" />
        </g>

        {/* ---- the manuscript roundel frame ---- */}
        <circle cx={C} cy={C} r={R + 1} fill="none" stroke={GOLD} strokeWidth="1" />
        <circle cx={C} cy={C} r={R + 7} fill="none" stroke={GOLD} strokeWidth="3.5" strokeDasharray="9 5" />
        <circle cx={C} cy={C} r={R + 7} fill="none" stroke={CELADON_DEEP} strokeWidth="1.2" strokeDasharray="9 5" strokeDashoffset="7" />
        <circle cx={C} cy={C} r={R + 13} fill="none" stroke={GOLD} strokeWidth="1" />
        <circle cx={C} cy={C} r={R + 17} fill="none" stroke={SEAL} strokeOpacity="0.55" strokeWidth="0.6" />
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a} ${C} ${C})`}>
            <rect x={C - 6} y={C - R - 23} width="12" height="12" fill={GOLD} transform={`rotate(45 ${C} ${C - R - 17})`} />
            <rect x={C - 3} y={C - R - 20} width="6" height="6" fill={SEAL} transform={`rotate(45 ${C} ${C - R - 17})`} />
          </g>
        ))}

        {/* jasmine sprig crossing the frame */}
        <g>
          <path d="M8,410 Q40,370 66,350 Q92,330 108,300" stroke={CELADON_DEEP} strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M66,350 Q48,330 44,312" stroke={CELADON_DEEP} strokeWidth="1.5" fill="none" strokeLinecap="round" />
          {[
            [38, 384, -30], [58, 366, 40], [88, 330, -45], [100, 316, 30], [52, 336, 70],
          ].map(([x, y, a]) => (
            <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="12" ry="5" fill={CELADON_DEEP} fillOpacity="0.8" transform={`rotate(${a} ${x} ${y})`} />
          ))}
          <Jasmine x={110} y={296} r={9} rot={10} />
          <Jasmine x={44} y={308} r={8} rot={-20} />
          <Jasmine x={78} y={352} r={6.5} rot={30} />
          <ellipse cx="122" cy="286" rx="3" ry="6" fill={JASMINE} stroke="#cfc4ac" strokeWidth="0.6" transform="rotate(35 122 286)" />
          <ellipse cx="34" cy="296" rx="2.6" ry="5.5" fill={JASMINE} stroke="#cfc4ac" strokeWidth="0.6" transform="rotate(-25 34 296)" />
        </g>

        {/* seal */}
        <g transform="rotate(-4 362 368)">
          <rect x="340" y="346" width="44" height="44" rx="3" fill={SEAL} />
          <rect x="344" y="350" width="36" height="36" rx="1.5" fill="none" stroke="#f3ede1" strokeWidth="1.2" />
          <text x="362" y="375" textAnchor="middle" fontSize="19" fill="#f3ede1" fontFamily="var(--font-uncial-antiqua), serif">TZ</text>
        </g>
      </svg>
      <figcaption className="mt-1 flex justify-between px-6 text-[11px] uppercase tracking-[0.25em] text-ink-faint">
        <span className="text-celadon-deep">Fujian</span>
        <span>Maritime Silk Road</span>
        <span className="text-tea">London</span>
      </figcaption>
    </figure>
  );
}
