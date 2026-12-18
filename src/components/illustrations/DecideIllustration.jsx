// ─── Illustration for "What Should AI Decide?" ───
// Atmospheric Muth-register scene, seen from the viewer's own position:
// a hand enters from the lower right (your hand, in a sleeve that fades
// out through the edge of the frame) and has just drawn a long line
// across misty ground. The finger is lifted a little past the line's
// fresh end, so the line reads as drawn, a decision made, not as
// something the hand is touching. The line is the lone saturated
// narrative anchor: a red line, drawn by a person. Beyond it the air is
// paler; on the near side the ground is darker, so the line divides two
// places. Far off on the right, across the line from the viewer, a small
// figure stands watching: someone else who will live with where the
// line was drawn. A column of darker weather rises behind them.
//
// The topic's organizing idea is the red line, and its argument is that
// people draw red lines, so the scene shows the act of drawing rather
// than an object stopped by a line. The first-person hand puts whoever
// is looking at the page in the role of the one deciding (compare
// Activity 1's personal "rule of thumb"); the figure carries the
// question of who is affected (Activity 3's stakeholders). The figure
// and hand share the topic's dark, as Trust's walker and Disinfo's
// listener use their topics' tones, so the line stays the only
// saturated element.
//
// Off-palette note: the line uses literal sienna values (#A55B36 with
// #D4A48C highlight), Trust's main and mid, rather than `c.mid`. The
// topic's mid (#A79ED8) is a lavender that reads as a pale stroke, not
// a red line, and every Trust & Truth illustration carries a
// sienna-family anchor. This is the third illustration with an
// off-palette value, after Benefits and Bias; Remi Kalir approved it on
// December 18, 2026. See docs/ILLUSTRATIONS.md, §9.
//
// Developed December 18, 2026 through four preview rounds (compositions,
// then ways of showing a hand that belongs to someone, then hand
// fidelity, then the figure and the lifted finger). Replaces the
// placeholder that held the 340px slot during the topic's first build.
//
// Filter, gradient, and mask IDs are prefixed with `decide-` to avoid
// collisions when multiple illustrations render on the same page.

const lineColor = "#A55B36"; // Trust main, see off-palette note above
const lineHighlight = "#D4A48C"; // Trust mid

export default function DecideIllustration({ size = 72, colors }) {
  const c = colors;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <filter id="decide-wash-heavy" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
        <filter id="decide-weather" x="-150%" y="-80%" width="400%" height="260%">
          <feGaussianBlur stdDeviation="7"/>
        </filter>
        <filter id="decide-wash-medium" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3"/>
        </filter>
        <filter id="decide-mist" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="1.6"/>
        </filter>
        <filter id="decide-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.25"/>
        </filter>
        <filter id="decide-cuff" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.5"/>
        </filter>
      </defs>
      <ellipse cx="46" cy="24" rx="66" ry="30" fill={c.light} opacity="0.85" filter="url(#decide-wash-heavy)"/>
      <ellipse cx="80" cy="34" rx="8" ry="26" fill={c.dark} opacity="0.12" filter="url(#decide-weather)" transform="rotate(-8 80 34)"/>
      <ellipse cx="72" cy="46" rx="10" ry="16" fill={c.dark} opacity="0.08" filter="url(#decide-weather)"/>
      <ellipse cx="72" cy="50" rx="18" ry="8" fill={c.main} opacity="0.15" filter="url(#decide-weather)"/>
      <ellipse cx="52" cy="82" rx="72" ry="22" fill={c.main} opacity="0.15" filter="url(#decide-wash-heavy)"/>
      <ellipse cx="46" cy="53.6" rx="64" ry="2.6" fill={c.main} opacity="0.12" filter="url(#decide-wash-medium)"/>
      <circle cx="14" cy="18" r="0.45" fill={c.dark} opacity="0.16"/>
      <circle cx="62" cy="10" r="0.3" fill={c.dark} opacity="0.12"/>
      <circle cx="74" cy="24" r="0.3" fill={c.dark} opacity="0.13"/>
      <circle cx="9" cy="38" r="0.35" fill={c.dark} opacity="0.15"/>
      <circle cx="40" cy="32" r="0.25" fill={c.dark} opacity="0.10"/>
      <g opacity="0.8">
        <ellipse cx="83.4" cy="57.6" rx="3.4" ry="0.55" fill={c.dark} opacity="0.3" filter="url(#decide-wash-medium)"/>
        <path d="M79.6 57.4 Q83 57.2 86.6 57.5" stroke={c.dark} strokeWidth="0.22" opacity="0.32" fill="none" strokeLinecap="round"/>
        <path d="M82.5 49.1 Q82.7 48 83.6 48 Q84.5 48.1 84.6 49.1 Q84.5 49.9 83.6 50 Q82.7 49.9 82.5 49.1 Z" fill={c.dark}/>
        <path d="M82.2 50.5 Q81.9 53.6 82.2 56.4 Q82.2 57.5 83.2 57.5 L84.2 57.5 Q84.9 56.8 84.9 55.4 Q85.1 53 84.9 50.5 Q84.2 50.8 83.5 50.8 Q82.8 50.8 82.2 50.5 Z" fill={c.dark}/>
      </g>
      <g transform="translate(0 -7)">
        <g transform="rotate(13 32 69)">
          <ellipse cx="30" cy="64.6" rx="36" ry="4.2" fill={c.light} opacity="1" filter="url(#decide-mist)"/>
          <ellipse cx="28" cy="64.2" rx="26" ry="2.6" fill={c.light} opacity="1" filter="url(#decide-mist)"/>
          <ellipse cx="34" cy="74.2" rx="34" ry="4" fill={c.main} opacity="0.2" filter="url(#decide-mist)"/>
        </g>
        <defs>
          <linearGradient id="decide-line-fade" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="white" stopOpacity="0.35"/>
            <stop offset="0.28" stopColor="white" stopOpacity="1"/>
          </linearGradient>
          <mask id="decide-line-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100">
            <rect x="0" y="0" width="100" height="100" fill="url(#decide-line-fade)"/>
          </mask>
        </defs>
        <g mask="url(#decide-line-mask)">
          <path d="M1.9 62.3 L3.2 62.7 L4.4 63.0 L5.6 63.3 L5.7 62.7 L4.5 62.5 L3.3 62.2 L2.1 61.9 Z" fill={lineColor}/>
          <path d="M8.1 63.8 L9.3 63.9 L10.5 64.1 L11.7 64.3 L12.9 64.5 L14.2 64.7 L15.4 65.0 L16.6 65.2 L17.8 65.5 L19.0 65.8 L20.3 66.0 L21.5 66.2 L22.7 66.5 L23.9 66.7 L25.2 66.9 L26.4 67.2 L27.6 67.4 L28.8 67.7 L30.0 68.0 L31.2 68.3 L32.4 68.6 L33.6 69.0 L34.8 69.4 L36.0 69.8 L37.3 70.2 L38.5 70.5 L39.7 70.9 L40.9 71.2 L42.1 71.5 L43.4 71.8 L44.6 72.1 L45.8 72.5 L47.0 72.9 L48.2 73.3 L49.4 73.8 L50.6 74.3 L51.9 74.7 L53.1 75.1 L54.3 75.5 L55.5 75.9 L56.8 76.2 L58.0 76.5 L59.2 76.8 L60.4 77.2 L60.8 75.6 L59.6 75.4 L58.3 75.1 L57.1 74.9 L55.9 74.6 L54.7 74.3 L53.5 73.9 L52.3 73.5 L51.0 73.2 L49.8 72.8 L48.6 72.4 L47.3 72.0 L46.1 71.6 L44.9 71.2 L43.6 70.8 L42.4 70.5 L41.2 70.1 L40.0 69.8 L38.8 69.5 L37.6 69.1 L36.3 68.8 L35.1 68.4 L33.9 68.1 L32.6 67.7 L31.4 67.4 L30.2 67.1 L28.9 66.9 L27.7 66.7 L26.5 66.5 L25.2 66.4 L24.0 66.3 L22.8 66.1 L21.6 65.9 L20.4 65.6 L19.1 65.3 L17.9 65.1 L16.7 64.8 L15.5 64.5 L14.3 64.3 L13.0 64.1 L11.8 63.9 L10.6 63.7 L9.4 63.5 L8.1 63.2 Z" fill={lineColor}/>
        </g>
        <circle cx="60.25" cy="76.44" r="0.78" fill={lineColor}/>
        <path d="M25.44 66.52 L26.91 66.75 L28.37 67.00 L29.84 67.30 L31.30 67.65 L32.77 68.05 L34.23 68.49 L35.70 68.95 L37.16 69.40 L38.62 69.82 L40.09 70.23 L41.56 70.61 L43.02 71.00 L44.48 71.40 L45.95 71.85 L47.41 72.33 L48.88 72.84 L50.34 73.36 L51.81 73.87 L53.27 74.35 L54.74 74.78" stroke={lineHighlight} strokeWidth="0.28" opacity="0.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="62.80" cy="77.29" rx="1.6" ry="0.42" fill={c.dark} opacity="0.22" filter="url(#decide-cuff)"/>
        <circle cx="9.6" cy="64.3" r="0.16" fill={lineColor} opacity="0.7"/>
        <circle cx="15.1" cy="65.4" r="0.12" fill={lineColor} opacity="0.6"/>
        <g transform="translate(1.9 -1.3) translate(60.60 76.39) scale(1.22) translate(-60.60 -76.39)">
          <path d="M70.2 92.6 Q74.4 91.4 78.6 92.4 Q83.6 96.6 89.6 103.6 Q93 108 97 114 L77 114 Q74.6 106 72.6 100.4 Q71.2 96.2 70.2 92.6 Z" fill={c.main} opacity="0.54" filter="url(#decide-cuff)"/>
          <path d="M70 92.4 Q74.4 91.2 78.8 92.2" stroke={c.main} strokeWidth="0.5" opacity="0.6" fill="none" strokeLinecap="round" filter="url(#decide-cuff)"/>
          <path d="M60.4 76.6 Q60.6 75.6 61.6 75.9 Q63.4 77.6 64.6 79 Q65.6 80.1 66.6 80.8 Q68.4 80.6 70.2 81.2 Q72.2 81.4 73.8 82.4 Q75.4 83 76.2 84.4 Q77.2 86.6 77.4 89.2 Q77.6 91.4 77.8 92.8 L70.4 93.4 Q69.6 91 68.4 89.8 Q66.6 89.2 65 88 Q63.6 87 63.2 85.8 Q63.4 85 64.4 85.2 Q65.4 84.4 65.2 83.2 Q64.6 82.2 63.8 81.4 Q62.6 79.8 61.4 78.2 Q60.6 77.4 60.4 76.6 Z" fill={c.dark} opacity="0.76" filter="url(#decide-soft)"/>
          <path d="M64.4 85.5 Q65.9 85.7 67.2 86.8" stroke={c.light} strokeWidth="0.24" opacity="0.32" fill="none" strokeLinecap="round"/>
          <path d="M65.6 83.4 Q66.6 84 67.2 85" stroke={c.light} strokeWidth="0.2" opacity="0.24" fill="none" strokeLinecap="round"/>
          <path d="M69.7 81.8 Q70 82.9 69.6 83.9 M73.1 82.8 Q73.4 83.8 73 84.8" stroke={c.light} strokeWidth="0.18" opacity="0.2" fill="none" strokeLinecap="round"/>
          <path d="M62.4 78.4 Q63.2 78.2 63.6 78.8" stroke={c.light} strokeWidth="0.18" opacity="0.2" fill="none" strokeLinecap="round"/>
          <path d="M67.8 82.4 Q71.2 82.6 74.6 84.2 Q75.6 85.4 75.8 87" stroke={c.light} strokeWidth="0.28" opacity="0.2" fill="none" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  );
}
