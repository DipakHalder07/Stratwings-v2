import { ImageResponse } from "next/og";
import { getJournalPostBySlug } from "@/lib/cms/journal";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function JournalOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);

  const title = post?.title ?? "Stratwings Journal";
  const category = post?.category ?? "Insights";
  const meta = post ? `${post.displayDate} · ${post.readingTime}` : "Siliguri & Bangalore";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F5F0",
          color: "#0E0E11",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "18px",
                height: "18px",
                borderRadius: "4px",
                backgroundColor: "#2257EB",
              }}
            />
            <span style={{ fontSize: "28px", fontWeight: 800 }}>Stratwings Journal</span>
          </div>
          <span
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "#0E0E11",
              color: "#F7F5F0",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {category}
          </span>
        </div>

        <div
          style={{
            fontSize: "56px",
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
            maxWidth: "1020px",
          }}
        >
          {title}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #DFDBD0",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#4E4D55",
          }}
        >
          <span>{meta}</span>
          <span style={{ color: "#2257EB", fontWeight: 700 }}>stratwings.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

