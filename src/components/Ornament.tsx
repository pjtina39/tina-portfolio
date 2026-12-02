// Section divider: a Song cloud scroll on the left, a jasmine flower in the
// middle and a Romanesque interlace knot on the right, joined by a gold rule.

export function Ornament({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`flex items-center gap-3 ${className}`}>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/60" />
      <svg viewBox="0 0 120 28" className="h-7 w-[120px] shrink-0">
        {/* cloud scroll */}
        <path d="M6,18 q0,-8 8,-8 q7,0 7,6 q0,4 -4,4 q-3,0 -3,-3 M21,16 q2,-6 9,-5 q5,1 5,6" fill="none" stroke="#3d6b5c" strokeWidth="1.3" strokeLinecap="round" />
        {/* jasmine */}
        <g transform="translate(60 14)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-5.5" rx="2.8" ry="5.2" fill="#fffdf6" stroke="#a8843f" strokeWidth="0.7" transform={`rotate(${a})`} />
          ))}
          <circle r="1.7" fill="#a8382b" />
        </g>
        {/* interlace knot: two linked rings */}
        <g fill="none" strokeWidth="1.4">
          <circle cx="92" cy="14" r="6.5" stroke="#a8843f" />
          <circle cx="102" cy="14" r="6.5" stroke="#a8843f" />
          <path d="M97.3,9.6 a6.5,6.5 0 0 1 0,8.8" stroke="#f3ede1" strokeWidth="3" />
          <path d="M97.3,9.6 a6.5,6.5 0 0 1 0,8.8" stroke="#a8843f" />
        </g>
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
