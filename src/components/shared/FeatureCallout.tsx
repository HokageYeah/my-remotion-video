// ---------------------------------------------------------------------------
// 底部特性说明文字
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame, AbsoluteFill } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { fadeUp } from "../../lib/animations";

interface FeatureCalloutProps {
  text: string;
  delay?: number;
  gradient?: boolean;
}

export const FeatureCallout: React.FC<FeatureCalloutProps> = ({
  text,
  delay = 40,
  gradient = true,
}) => {
  const frame = useCurrentFrame();
  const animStyle = fadeUp(frame, delay, 24);

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_FAMILY,
            fontSize: 32,
            fontWeight: 600,
            background: gradient
              ? COLORS.gradientPrimary
              : undefined,
            color: gradient ? "#ffffff" : COLORS.primary,
            WebkitBackgroundClip: gradient ? "text" : undefined,
            WebkitTextFillColor: gradient ? "transparent" : undefined,
            ...animStyle,
          }}
        >
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
