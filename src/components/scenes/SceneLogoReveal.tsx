import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { FONT_FAMILY } from "../../lib/theme";
import { GradientBackground } from "../shared/GradientBackground";
import { Logo } from "../shared/Logo";
import { typewriterCount } from "../../lib/animations";

export const SceneLogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const productName = "柚子的百宝箱";
  const nameDelay = 40;
  const visible = typewriterCount(frame, productName.length, nameDelay, 2);
  const isTyping = visible < productName.length;

  const taglineDelay = 90;
  const tagOpacity = interpolate(frame, [taglineDelay, taglineDelay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const tagY = interpolate(frame, [taglineDelay, taglineDelay + 24], [20, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <GradientBackground />
      <div style={{
        position: "absolute", width: 1920, height: 1080,
        display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", gap: 24,
      }}>
        <Logo size={140} animated delay={0} />
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 56, fontWeight: 700,
          color: "#ffffff", textAlign: "center",
        }}>
          {productName.slice(0, visible)}
          <span style={{ opacity: isTyping ? (frame % 10 < 5 ? 1 : 0) : 0, marginLeft: 2 }}>|</span>
        </div>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 400,
          color: "rgba(255,255,255,0.85)",
          opacity: tagOpacity, transform: `translateY(${tagY}px)`,
        }}>
          你的全能工具箱，一个账号搞定所有
        </div>
      </div>
    </AbsoluteFill>
  );
};
