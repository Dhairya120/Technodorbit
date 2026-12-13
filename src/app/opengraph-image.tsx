import { ImageResponse } from "next/og";

export const alt =
  "Techno Dorbit — Website Development, CRM, ERP & SEO Services in India";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background:
            "radial-gradient(circle at 80% 15%, #0e3a5c 0%, #061326 48%, #030712 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "10px 20px",
              borderRadius: "999px",
              border: "1px solid rgba(56, 189, 248, 0.38)",
              backgroundColor: "rgba(15, 23, 42, 0.72)",
              fontSize: "20px",
              letterSpacing: "0.08em",
              color: "#38bdf8",
              fontWeight: 600,
            }}
          >
            TECHNO DORBIT · INDIA &amp; GLOBAL
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "20px",
              color: "rgba(226, 232, 240, 0.78)",
            }}
          >
            +91 96875 67294 · +91 94089 60797
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Website Development, CRM, ERP &amp; Growth Partner in India
          </div>
          <div
            style={{
              display: "flex",
              fontSize: "28px",
              lineHeight: 1.4,
              color: "rgba(226, 232, 240, 0.85)",
            }}
          >
            Custom Websites · Shopify &amp; WordPress · CRM &amp; ERP · Mobile Apps · SEO · Branding
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#2dd4bf",
          }}
        >
          <span>Custom Engineering · High-Converting Design · Search Visibility</span>
          <span>technodorbit@gmail.com</span>
        </div>
      </div>
    ),
    size
  );
}
