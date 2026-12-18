import { TOPICS } from "../../data/topics.js";
import { TopicIcon } from "../icons/TopicIcon.jsx";

// ─── Topic Constellation ───
// Animated circular arrangement of all topic dots orbiting the project's
// still point. Appears in the homepage hero.
//
// The center treatment is the italic-stop glyph locked in Sprint 3 —
// a small italic full-stop framed by two faint concentric rings,
// punctuating the constellation the way a period punctuates a question.
// See docs/CENTERPIECE.md for the rationale.
//
// ─── Hand-set orbit levels (December 2026, Topic 12) ───
// Each topic gets one of three orbit levels (radius, dot size, and float
// animation all follow the level) plus a few degrees of angular drift.
// Until Topic 12, the level came from `i % 3`. Eleven and three share no
// factor, so that cycle never closed and the constellation read as an
// organic scatter. At twelve topics it closes four times: the smallest
// dots land exactly at north, east, south, and west, the largest on the
// diagonals, and the constellation reads as a designed cross. That runs
// against the hand-drawn imperfection the visual system rests on.
//
// Remi chose hand-set levels over a generative fix (a cycle of five)
// after comparing both in a preview: the drift gives the whole
// constellation a slight angular orientation, with more movement to the
// right of the frame. Values are keyed by topic id, not array position,
// so reordering TOPICS doesn't scramble them. A topic missing from this
// map falls back to the old `i % 3` rule with no drift, so adding one
// never breaks the hero, but it should get a hand-set entry here.
const ORBIT = {
  need:        { level: 0, drift: 0 },
  trust:       { level: 2, drift: 3 },
  bias:        { level: 1, drift: -2 },
  thinking:    { level: 1, drift: 1 },
  sustainable: { level: 0, drift: -3 },
  builds:      { level: 2, drift: 2 },
  benefits:    { level: 0, drift: -1 },
  disinfo:     { level: 1, drift: 3 },
  theft:       { level: 2, drift: -2 },
  spy:         { level: 2, drift: 0 },
  friend:      { level: 0, drift: 2 },
  decide:      { level: 1, drift: -3 },
};

export default function TopicConstellation({ size = 280 }) {
  const center = size / 2;
  return (
    <div style={{ width: size, height: size, position: "relative", flexShrink: 0 }}>
      {TOPICS.map((t, i) => {
        const orbit = ORBIT[t.id] || { level: i % 3, drift: 0 };
        const k = orbit.level;
        const angle =
          (i / TOPICS.length) * Math.PI * 2 - Math.PI / 2 + (orbit.drift * Math.PI) / 180;
        const r = 100 + k * 15;
        const cx = center + Math.cos(angle) * r;
        const cy = center + Math.sin(angle) * r;
        const s = 14 + k * 6;
        return (
          <div
            key={t.id}
            style={{
              position: "absolute",
              left: cx - s / 2,
              top: cy - s / 2,
              width: s,
              height: s,
              borderRadius: "50%",
              background: t.colors.main,
              opacity: 0.6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              animation: `constellationFloat${k} ${3 + k}s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
            }}
          >
            <TopicIcon id={t.id} size={Math.round(s * 0.5)} color="white" opacity={0.85} />
          </div>
        );
      })}
      {/* Center · the italic stop — Sprint 3 locked treatment.
          A small italic full-stop framed by two faint concentric rings,
          rendered at the still point of the constellation. The period
          punctuates a question; the constellation orbits around the
          punctuation that closes one. The downward baseline shift
          (cy = center + 3 rather than cy = center) places the mark
          where italic punctuation actually sits in real typography —
          below the optical center, at the baseline of an unwritten
          line. See docs/CENTERPIECE.md for the full rationale. */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        style={{
          position: "absolute",
          left: center - 20,
          top: center - 20,
          pointerEvents: "none",
        }}
        aria-hidden="true"
      >
        {/* Outer framing ring — defines the still-point area */}
        <circle cx="20" cy="20" r="18" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="0.5" />
        {/* Inner framing ring — contains the period, half the outer's opacity */}
        <circle cx="20" cy="20" r="12" fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth="0.5" />
        {/* The italic full-stop — saturated white, rotated -12° (italic), baseline-shifted */}
        <g transform="translate(20 23)">
          <ellipse cx="0" cy="0" rx="3" ry="3.5" fill="white" opacity="0.95" transform="rotate(-12)" />
        </g>
      </svg>
      <style>{`
        @keyframes constellationFloat0 { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes constellationFloat1 { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        @keyframes constellationFloat2 { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
      `}</style>
    </div>
  );
}
