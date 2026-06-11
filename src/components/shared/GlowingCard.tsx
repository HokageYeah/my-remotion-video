// ---------------------------------------------------------------------------
// 发光边框卡片（AI 旗舰场景专用）
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { COLORS, LAYOUT } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";

interface GlowingCardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  delay?: number;
}

export const GlowingCard: React.FC<GlowingCardProps> = ({
  icon,
  title,
  subtitle,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 入场动画
  const enterProgress = interpolate(frame, [delay, delay + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });

  const scale = enterProgress;
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 发光脉冲
  const glowPhase = interpolate(
    frame,
    [delay + 30, delay + 30 + fps * 2],
    [0, Math.PI * 2],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const glowOpacity = 0.3 + Math.sin(glowPhase) * 0.15;

  return (
    <div
      style={{
        width: 320,
        height: 200,
        borderRadius: LAYOUT.cardBorderRadius,
        background: "rgba(17, 17, 17, 0.9)",
        border: `1px solid ${COLORS.primary}`,
        boxShadow: `0 0 30px ${COLORS.primary}${Math.round(glowOpacity * 255)
          .toString(16)
          .padStart(2, "0")}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 16,
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <div style={{ fontSize: 40, color: COLORS.primary }}>{icon}</div>
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 24,
          fontWeight: 600,
          color: COLORS.textOnDark,
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONT_FAMILY,
          fontSize: 16,
          color: COLORS.textOnDarkMuted,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};
