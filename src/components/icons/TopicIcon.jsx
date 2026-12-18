// ─── TopicIcon ───
// One component renders the right SVG icon for any topic, given its id.
// The first eleven icons were designed in Sprint 3 (visual identity), and
// the twelfth (decide) in December 2026, all in the Muth-inspired
// register: filled silhouettes (with the lone exception of the Thinking
// spiral, which is a single stroked gesture) on a 100×100 viewBox so they
// hold their character from 14px through 64px+.
//
// Icons consume `currentColor` for both fill and stroke, so the consumer
// controls color via the `color` prop. Default fill on the <svg> means
// child paths inherit fill="currentColor" automatically; paths that need
// stroke instead (only the spiral) override with fill="none".
//
// API:
//   <TopicIcon id="bias" size={22} color="white" opacity={0.7} />
//
// All props are optional except `id`. If `id` doesn't match a registered
// topic, the component renders nothing.

import React from "react";

const ICON_PATHS = {
  // Self & Society — closed bud became fork-in-path; rotated 180° so
  // the single trunk descends from above and divides into two branches
  // below — a decision tree from the top.
  need: (
    <g transform="rotate(180 50 50)">
      <path d="M44 80 L44 56 L22 28 Q18 23 23 20 Q28 17 32 21 L50 44 L68 21 Q72 17 77 20 Q82 23 78 28 L56 56 L56 80 Z" />
    </g>
  ),

  // Trust & Truth — arch bridge with three water-ripple marks below
  // disambiguating it from a tunnel or doorway.
  trust: (
    <>
      <path fillRule="evenodd" d="M14 38 L86 38 L86 58 L14 58 Z M22 58 Q22 42 50 42 Q78 42 78 58 Z" />
      <rect x="16" y="70" width="22" height="3" rx="1.5" />
      <rect x="42" y="70" width="16" height="3" rx="1.5" />
      <rect x="62" y="70" width="22" height="3" rx="1.5" />
    </>
  ),

  // Trust & Truth — asymmetric balance scale with the heavier left pan.
  bias: (
    <>
      <path d="M13 37 Q35 33 50 35 Q70 37 87 42 Q88 44 87 47 Q70 42 50 41 Q35 40 14 44 Q12 42 13 37 Z" />
      <path d="M46 19 Q50 19 54 20 L53 39 Q50 41 47 39 Z" />
      <rect x="17" y="42" width="6" height="14" rx="1" />
      <rect x="77" y="44" width="6" height="11" rx="1" />
      <path d="M9 58 Q15 64 26 61 Q32 59 30 55 Q22 51 14 54 Q9 56 9 58 Z" />
      <path d="M72 56 Q77 60 86 57 Q90 55 87 51 Q81 48 75 50 Q71 53 72 56 Z" />
      <path d="M40 40 Q50 39 60 40 Q56 49 50 58 Q43 49 40 40 Z" />
    </>
  ),

  // Self & Society — single inward spiral, the lone stroke-based icon
  // in the set; gestural by nature, captures the recursive turn of
  // thought turning on itself.
  thinking: (
    <path
      d="M50 14 Q72 14 80 36 Q84 56 70 70 Q56 82 40 78 Q24 72 22 56 Q22 44 32 38 Q44 34 52 42 Q60 50 56 60 Q50 68 42 64 Q36 60 38 54"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="round"
      fill="none"
    />
  ),

  // Power & Access — single leaf with a vertical stem; the simplest of
  // natural objects, what grows and what costs.
  sustainable: (
    <>
      <path d="M48 60 Q50 70 50 84 L52 84 Q52 70 51 60 Z" />
      <path d="M50 62 Q35 55 24 40 Q20 24 35 20 Q52 20 64 32 Q72 46 65 58 Q58 64 50 62 Z" />
    </>
  ),

  // Power & Access — three stacked blocks; the most geometric icon,
  // chosen as the deliberate counterpoint to the more organic forms.
  builds: (
    <>
      <rect x="20" y="64" width="60" height="18" rx="2" />
      <rect x="28" y="42" width="46" height="18" rx="2" />
      <rect x="22" y="20" width="36" height="18" rx="2" />
    </>
  ),

  // Power & Access — key with refined organic bow. The bow is slightly
  // egg-shaped (not a perfect ellipse) and the bit has three teeth of
  // varying lengths; reads as hand-cast rather than machined.
  benefits: (
    <path
      fillRule="evenodd"
      d="M16 48 Q16 32 30 30 Q46 30 48 46 Q50 50 56 50 L86 50 L86 58 L80 58 L80 64 L74 64 L74 58 L68 58 L68 64 L62 64 L62 58 L56 58 Q50 58 48 62 Q46 76 30 76 Q16 74 16 58 Q15 53 16 48 Z M28 42 Q26 50 28 58 Q34 60 36 53 Q38 46 36 42 Q32 40 28 42 Z"
    />
  ),

  // Trust & Truth — directional megaphone with three sound dots radiating
  // outward; broadcasting from a single source.
  disinfo: (
    <>
      <path d="M16 38 Q12 50 16 62 L46 68 L74 78 L74 22 L46 32 Z" />
      <circle cx="82" cy="38" r="3" />
      <circle cx="86" cy="50" r="3.5" />
      <circle cx="82" cy="62" r="3" />
    </>
  ),

  // Power & Access — open book (V-shaped, spine dipping toward the
  // middle) with three pages floating up and away. "Pages being taken
  // from training data."
  theft: (
    <>
      <path d="M22 48 L48 58 L52 58 L78 48 L78 70 L52 78 L48 78 L22 70 Z" />
      <g transform="rotate(-25 30 28)">
        <rect x="22" y="18" width="14" height="20" rx="1" />
      </g>
      <g transform="rotate(12 56 14)">
        <rect x="48" y="6" width="14" height="18" rx="1" />
      </g>
      <g transform="rotate(-8 76 30)">
        <rect x="68" y="22" width="12" height="14" rx="1" />
      </g>
    </>
  ),

  // Self & Society — open eye with a clear pupil; the watching iris.
  // The negative-space ring around the pupil is carved using fill-rule
  // evenodd so the icon works on any background.
  spy: (
    <>
      <path
        fillRule="evenodd"
        d="M14 50 Q30 28 50 28 Q70 28 86 50 Q70 72 50 72 Q30 72 14 50 Z M28 50 Q40 38 50 38 Q60 38 72 50 Q60 62 50 62 Q40 62 30 50 Z"
      />
      <circle cx="50" cy="50" r="5" />
    </>
  ),

  // Self & Society — bird in profile on no perch; head bump on the left
  // with triangular beak, body with a folded-wing detail carved as
  // negative space (fill-rule evenodd), tail flare on the right.
  friend: (
    <>
      <path
        fillRule="evenodd"
        d="M28 44 Q28 32 40 28 Q56 24 68 34 Q76 44 70 54 Q60 60 44 60 Q30 58 28 44 Z M42 38 Q54 35 62 42 Q60 50 52 51 Q44 49 40 44 Q39 40 42 38 Z"
      />
      <path d="M28 42 L14 44 L28 48 Z" />
      <path d="M68 48 L86 40 L84 54 L70 56 Z" />
    </>
  ),

  // Trust & Truth — raised open palm above a hand-drawn baseline: the
  // human hand that says "stop," the line it will not let pass. Fingers
  // splay slightly and separate only near their tips; the index finger
  // meets the thumb in a single acute V; the underside curves with no
  // wrist. The palm crease is carved as negative space (fill-rule
  // evenodd), which also shows that the palm faces the viewer. The hand
  // sits in a translated group so the baseline stays centered.
  decide: (
    <>
      <path d="M10 84.6 Q30 83.6 50 84.4 Q70 85.2 90 83.8 Q91.2 84 90.8 87 Q70 88.2 50 87.6 Q30 87 10.4 88.4 Q9 87.6 10 84.6 Z" />
      <g transform="translate(3 2)">
        <path d="M46.4 40 L46.6 20 Q46.8 14.8 50.2 14.8 Q53.6 15 53.6 20 L53.4 40 Z" />
        <path transform="rotate(6 58 40)" d="M54.8 40 L55 23 Q55.2 18.2 58.2 18.4 Q61.3 18.6 61.1 23 L61 40 Z" />
        <path transform="rotate(13 65 42)" d="M62.4 42 L62.4 30 Q62.6 25.6 65.2 25.8 Q68 26 67.8 30.5 L67.8 44 Z" />
        <path d="M35.95 25.64 Q36.3 19.7 39.2 19.5 Q42.3 19.5 42.9 24.7 L45.2 42 L44 52 L39.9 54.2 Z" />
        <path
          fillRule="evenodd"
          d="M42 37.8 Q53 34.5 67.8 38 Q69 52 67.6 63 Q64.5 75.5 52.5 77 Q41.5 77.2 38 66 Q38.8 60 41.6 54.6 Z M42.6 61.5 Q50.5 54.6 60.4 55.8 Q51.4 57.4 44.2 63.2 Z"
        />
        <path d="M38.4 67 Q31 61 26.2 53.2 Q22.8 47.6 25.6 44.8 Q28.8 42.4 32.2 46.2 Q36 51 39.9 54.2 L41.6 58 Z" />
      </g>
    </>
  ),
};

export function TopicIcon({ id, size = 24, color = "currentColor", opacity = 1, style, ...rest }) {
  const paths = ICON_PATHS[id];
  if (!paths) return null;
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden="true"
      style={{ color, opacity, display: "block", flexShrink: 0, ...style }}
      {...rest}
    >
      {paths}
    </svg>
  );
}

export default TopicIcon;
