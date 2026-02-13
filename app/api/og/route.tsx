import { getResultBySlug } from "@/lib/results";
import { ImageResponse } from "next/og";

export const runtime = "nodejs";
const size = {
  width: 1200,
  height: 630
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim();

  const result = slug ? await getResultBySlug(slug) : null;
  const title = result?.title ?? "Finding Jowa?";
  const line = result?.savage_line ?? "This is not therapy. This is vibes.";

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "58px",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(130deg, rgba(255,46,99,1) 0%, rgba(132,23,95,1) 42%, rgba(18,0,20,1) 100%)",
          color: "white"
        }}
      >
        <div style={{ fontSize: 32, letterSpacing: 1.5, textTransform: "uppercase", opacity: 0.85 }}>
          Finding Jowa?
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: 78, fontWeight: 800, lineHeight: 0.95 }}>{title}</div>
          <div style={{ fontSize: 36, opacity: 0.95 }}>{line}</div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 28,
            opacity: 0.88
          }}
        >
          <span>GC Certified Chaos</span>
          <span>Judge now</span>
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}
