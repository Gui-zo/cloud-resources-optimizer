import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = "Your cloud bill, corrected line by line.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
        background: "#f3efe6",
        color: "#1c1b18",
        fontSize: 76,
        lineHeight: 1.05,
      }}
    >
      <div style={{ fontSize: 36 }}>{`${site.name}.`}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span>Your cloud bill,</span>
        <span style={{ color: "#b03a12" }}>corrected line by line.</span>
      </div>
      <div style={{ fontSize: 28, color: "#5c5850" }}>AWS · Azure · Google Cloud</div>
    </div>,
    size,
  );
}
