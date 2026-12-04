import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function RootOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0B0E",
          color: "#FAF9F6",
          padding: "56px 64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <svg width="34" height="40" viewBox="37.5 1 40 47.5" fill="none">
              <path
                d="M 39.542969 22.253906 C 39.015625 20.710938 38.671875 18.945312 38.671875 17.21875 C 38.671875 15.496094 38.964844 13.832031 39.492188 12.304688 C 39.507812 12.269531 39.507812 12.238281 39.523438 12.207031 C 41.628906 6.457031 47.183594 2.222656 53.679688 2.140625 L 75.804688 2.140625 L 75.804688 32.316406 L 53.695312 32.316406 C 47.152344 32.234375 41.597656 28.066406 39.542969 22.253906 Z"
                fill="#FAF9F6"
              />
              <path
                d="M 75.105469 26.613281 C 75.660156 28.144531 76.035156 29.902344 76.066406 31.628906 C 76.097656 33.355469 75.832031 35.019531 75.332031 36.558594 C 75.316406 36.59375 75.316406 36.625 75.300781 36.65625 C 73.300781 42.441406 67.820312 46.773438 61.328125 46.972656 L 39.203125 47.367188 L 38.667969 17.199219 L 60.773438 16.804688 C 67.316406 16.769531 72.949219 20.835938 75.105469 26.613281 Z"
                fill="#A9A7B2"
                fillOpacity="0.62"
              />
            </svg>
            <span style={{ fontSize: "34px", fontWeight: 800, letterSpacing: "-0.03em" }}>
              StratWings.
            </span>
          </div>
          <span
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              border: "1px solid #26262F",
              fontSize: "18px",
              color: "#A9A7B2",
            }}
          >
            Siliguri &amp; Bangalore, India
          </span>
        </div>

        <div
          style={{
            fontSize: "62px",
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.03em",
            maxWidth: "980px",
          }}
        >
          Results-oriented digital marketing for brands that want to soar.
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #26262F",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#A9A7B2",
          }}
        >
          <span>Social Media · Reels · Websites · SEO · Paid Ads · Branding</span>
          <span style={{ color: "#FF4D1C", fontWeight: 700 }}>stratwings.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
