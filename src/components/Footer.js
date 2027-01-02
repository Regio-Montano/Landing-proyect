import React from "react";
import {copy} from "../i18n/copy";

const GOLD = "#D4AF37";
const BLUE = "#0066FF";

const Footer = ({ lang = "es" }) => {

  const {ui}=copy(lang);
  const t={rights:ui.rights,privacy:ui.privacyText,policyLink:ui.privacy};

  return (
    <footer
      style={{
        background: "#000000",
        borderTop: "1px solid rgba(212,175,55,0.15)",
        padding: "48px 16px",
        textAlign: "center",
      }}
    >
      {/* Divider line */}
      <div
        style={{
          height: 1,
          background: "linear-gradient(90deg, transparent, rgba(0,102,255,0.3), rgba(212,175,55,0.3), transparent)",
          maxWidth: 400,
          margin: "0 auto 24px",
        }}
      />

      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: "0.85rem", marginBottom: 8 }}>
        © 2024 marketcorp.org — {t.rights}
      </p>

      <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.8rem", maxWidth: 480, margin: "0 auto 16px" }}>
        {t.privacy}
      </p>

      <a
        href="/?view=privacy"
        style={{
          color: BLUE,
          fontSize: "0.8rem",
          textDecoration: "none",
          borderBottom: `1px solid rgba(0,102,255,0.3)`,
          paddingBottom: 2,
          transition: "color 0.2s",
        }}
        onMouseEnter={e => { e.target.style.color = GOLD; }}
        onMouseLeave={e => { e.target.style.color = BLUE; }}
      >
        {t.policyLink}
      </a>
    </footer>
  );
};

export default Footer;
