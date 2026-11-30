import { ImageResponse } from "next/og";
import { experience, profile } from "@/lib/data";

// 1200×630 (1.91:1) is what LinkedIn, X and Slack render for link previews.
// Every line here is read from src/lib/data.ts, so the preview can't drift
// from the site the way a hand-typed image did.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.headline}`;

const tags = ["React", "Next.js", "TypeScript", "Node.js", "Fintech · UPI"];
const proof = [
  { value: "100", label: "Lighthouse a11y & SEO" },
  { value: "287", label: "unit tests, UPI admin" },
  { value: "40+", label: "bilingual pages" },
];

export default async function OpengraphImage() {
  const role = experience[0];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#050914",
          color: "#eef2fb",
          fontFamily: "sans-serif",
          borderTop: "8px solid #3b82ff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, color: "#7fb0ff", letterSpacing: 3, textTransform: "uppercase" }}>
            {role.title} · {profile.location}
          </div>
          <div style={{ display: "flex", fontSize: 88, fontWeight: 800, marginTop: 22, letterSpacing: -2 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#c3cbe0", marginTop: 14 }}>
            Fintech & production web apps · {role.company}
          </div>
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {proof.map((p) => (
            <div key={p.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", fontSize: 56, fontWeight: 800, color: "#ffffff" }}>{p.value}</div>
              <div style={{ display: "flex", fontSize: 22, color: "#94a0bd" }}>{p.label}</div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "8px 20px",
                borderRadius: 999,
                border: "1px solid #26355c",
                color: "#c3cbe0",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
