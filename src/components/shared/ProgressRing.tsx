// ---------------------------------------------------------------------------
// 圆形进度指示器
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { progressReveal } from "../../lib/animations";

interface ProgressRingProps {
  size?: number;
  strokeWidth?: number;
  color?: string;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

export const ProgressRing: React.FC<ProgressRingProps> = ({
  size = 80,
  strokeWidth = 6,
  color = "#2B8BFF",
  delay = 0,
  duration = 60,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = progressReveal(frame, delay, duration);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  const opacity = interpolate(frame, [delay, delay + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <svg
      width={size}
      height={size}
      style={{ opacity, transform: "rotate(-90deg)", ...style }}
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
      />
    </svg>
  );
};
