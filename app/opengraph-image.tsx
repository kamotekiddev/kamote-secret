import { ImageResponse } from "next/server";

export const alt = "SecuKey Vault: a personal vault for passwords and recovery phrases";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const SAGE = "#7CC4A0";
const GROUND = "#1B1D21";

/** Link preview: the favicon's sage key tile, the name, and the two-key promise. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: GROUND,
          color: "#E6E8EB",
        }}
      >
        <svg width="132" height="132" viewBox="0 0 32 32">
          <rect width="32" height="32" rx="7" fill={SAGE} />
          <circle cx="11" cy="16" r="4.6" fill="none" stroke={GROUND} strokeWidth="3.2" />
          <path
            d="M15.6 16h10.6M22.6 16v4.4M26.2 16v3"
            stroke={GROUND}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </svg>
        <div style={{ marginTop: 56, fontSize: 84, fontWeight: 700, letterSpacing: "-0.03em" }}>
          SecuKey Vault
        </div>
        <div style={{ marginTop: 20, fontSize: 36, color: "#A0A5AD", maxWidth: 900, lineHeight: 1.35 }}>
          Your login opens the app. Your secret phrase unlocks each secret.
        </div>
      </div>
    ),
    size
  );
}
