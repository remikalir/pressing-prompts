import { Link } from "react-router-dom";
import { T } from "../../styles/tokens.js";

// ─── Footer ───
// Two tiers. The upper tier names Pressing Prompts as a project of Duke's
// Center for Teaching and Learning and Duke Libraries (December 2026, when
// the site stopped describing itself as independent). The logos are served
// from public/partners/ — never hotlinked — so the footer adds no
// third-party request and the Privacy page's network-footprint claim holds.
// The lower tier is unchanged: wordmark, licenses, and a discreet Privacy
// link. The Privacy page declares the project's stance: no accounts, no
// browser storage, no analytics, session-only playlist.

export default function Footer() {
  return (
    <footer
      style={{
        padding: "40px 32px",
        background: T.chrome,
        color: "rgba(255,255,255,0.5)",
      }}
    >
      {/* Upper tier — the partnership */}
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto 28px",
          paddingBottom: "28px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px 28px",
          }}
        >
          <a href="https://ctl.duke.edu/" target="_blank" rel="noopener noreferrer" style={logoLinkStyle}>
            <img
              src="/partners/duke-ctl-logo-white.png"
              alt="Duke Center for Teaching and Learning"
              width="226"
              height="27"
              style={{ display: "block", height: "27px", width: "auto", maxWidth: "100%" }}
            />
          </a>
          <a href="https://library.duke.edu/" target="_blank" rel="noopener noreferrer" style={logoLinkStyle}>
            <img
              src="/partners/duke-libraries-logo-white.png"
              alt="Duke University Libraries"
              width="114"
              height="36"
              style={{ display: "block", height: "36px", width: "auto", maxWidth: "100%" }}
            />
          </a>
        </div>
        <p
          style={{
            fontFamily: T.sans,
            fontSize: "13px",
            lineHeight: 1.6,
            color: "rgba(255,255,255,0.7)",
            margin: 0,
            flex: "1 1 260px",
            minWidth: 0,
          }}
        >
          Pressing Prompts is a project of Duke’s Center for Teaching and Learning and Duke Libraries.
        </p>
      </div>

      {/* Lower tier — unchanged */}
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <div>
          <span
            style={{
              fontFamily: T.serif,
              fontSize: "18px",
              fontStyle: "italic",
              color: "rgba(255,255,255,0.85)",
              letterSpacing: "-0.01em",
            }}
          >
            Pressing Prompts
          </span>
        </div>
        <div
          style={{
            fontFamily: T.sans,
            fontSize: "12px",
            color: "rgba(255,255,255,0.35)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
          }}
        >
          <span>Content: CC BY-NC-SA 4.0</span>
          <span aria-hidden="true">·</span>
          <span>Code: MIT License</span>
          <span aria-hidden="true">·</span>
          <Link
            to="/privacy"
            style={{
              color: "rgba(255,255,255,0.55)",
              textDecoration: "none",
            }}
          >
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}

const logoLinkStyle = {
  display: "block",
  lineHeight: 0,
  borderRadius: "2px",
};
