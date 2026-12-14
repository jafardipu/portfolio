import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #60a5fa, #a78bfa)",
          color: "#05070d",
          fontSize: 84,
          fontWeight: 800,
          letterSpacing: -2,
        }}
      >
        {profile.initials}
      </div>
    ),
    size,
  );
}
