// ---------------------------------------------------------------------------
// 格式标签（MP4 / MP3 / WAV 等）
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";

interface FormatBadgeProps {
  label: string;
  color?: string;
  delay?: number;
  style?: React.CSSProperties;
}

export const FormatBadge: React.FC<FormatBadgeProps> = ({
  label,
  color = COLORS.primary,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.34, 1.56, 0.64, 1),
  });
  const opacity = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 20px",
        borderRadius: 8,
        background: `${color}18`,
        border: `1px solid ${color}40`,
        color,
        fontFamily: FONT_FAMILY,
        fontSize: 18,
        fontWeight: 600,
        letterSpacing: 1,
        opacity,
        transform: `scale(${progress})`,
        ...style,
      }}
    >
      {label}
    </div>
  );
};
