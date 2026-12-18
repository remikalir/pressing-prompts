// ─── Illustration for "What Should AI Decide?" — PLACEHOLDER ───
// Not the final illustration. Holds the 340px hero slot while the
// illustration intake happens, so the topic page can be reviewed in
// layout. Only layer 1 of the formula in docs/ILLUSTRATIONS.md (the
// atmospheric ground) is drawn: two soft washes in the topic's palette,
// no structural forms, no narrative anchor. Replace this file entirely
// when the illustration is locked, and add a docs/ILLUSTRATIONS.md
// change-log entry then.
//
// Filter IDs are prefixed with `decide-` to avoid collisions when
// multiple illustrations render on the same page.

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
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <ellipse cx="50" cy="28" rx="66" ry="30" fill={c.light} opacity="0.85" filter="url(#decide-wash-heavy)" />
      <ellipse cx="52" cy="82" rx="72" ry="20" fill={c.main} opacity="0.16" filter="url(#decide-wash-heavy)" />
    </svg>
  );
}
