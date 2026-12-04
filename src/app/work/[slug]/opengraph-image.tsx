import { ImageResponse } from "next/og";
import { getClientBySlug } from "@/lib/cms/clients";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function ClientOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const client = await getClientBySlug(slug);

  const clientName = client?.name ?? "Stratwings";
  const industry = client?.industryLabel ?? "Digital Marketing Case Study";
  const headline =
    client?.headlineResult ??
    "Results-oriented digital marketing for brands that want to soar.";
  const keyStatValue = client?.keyStat.value ?? "45+";
  const keyStatLabel = client?.keyStat.label ?? "Growth Partnerships";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0E0E11",
          color: "#F7F5F0",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "4px",
                backgroundColor: "#FF4D1C",
              }}
            />
            <span style={{ fontSize: "28px", fontWeight: 800, letterSpacing: "-0.03em" }}>
              Stratwings.
            </span>
          </div>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "rgba(255, 77, 28, 0.16)",
              color: "#FF4D1C",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {industry}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#FF4D1C",
            }}
          >
            CASE STUDY · {clientName.toUpperCase()}
          </span>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "960px",
            }}
          >
            {headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid #282832",
            paddingTop: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: "18px" }}>
            <span style={{ fontSize: "56px", fontWeight: 800, color: "#FF4D1C" }}>
              {keyStatValue}
            </span>
            <span style={{ fontSize: "22px", color: "#A9A7B2" }}>{keyStatLabel}</span>
          </div>
          <span style={{ fontSize: "20px", color: "#A9A7B2" }}>
            stratwings.com · Siliguri &amp; Bangalore
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

