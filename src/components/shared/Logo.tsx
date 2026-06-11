// ---------------------------------------------------------------------------
// 产品 Logo（带可选入场动画）
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame, Img, staticFile, interpolate, Easing } from "remotion";

interface LogoProps {
  size?: number;
  animated?: boolean;
  delay?: number;
  style?: React.CSSProperties;
}

export const Logo: React.FC<LogoProps> = ({
  size = 120,
  animated = false,
  delay = 0,
  style,
}) => {
  const frame = useCurrentFrame();

  let animStyle: React.CSSProperties = {};
  if (animated) {
    const progress = interpolate(frame, [delay, delay + 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.34, 1.56, 0.64, 1),
    });
    const opacity = interpolate(frame, [delay, delay + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    animStyle = {
      opacity,
      transform: `scale(${progress})`,
    };
  }

  return (
    <Img
      src={staticFile("logo.png")}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        ...animStyle,
        ...style,
      }}
    />
  );
};
