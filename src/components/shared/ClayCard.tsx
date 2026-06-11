// ---------------------------------------------------------------------------
// Claymorphism 通用卡片组件
// ---------------------------------------------------------------------------

import React from "react";
import { COLORS, LAYOUT } from "../../lib/constants";

interface ClayCardProps {
  children: React.ReactNode;
  bgColor?: string;
  shadow?: string;
  radius?: number;
  style?: React.CSSProperties;
}

export const ClayCard: React.FC<ClayCardProps> = ({
  children,
  bgColor = COLORS.clay.white,
  shadow = COLORS.clayShadow,
  radius = LAYOUT.cardBorderRadius,
  style,
}) => (
  <div
    style={{
      background: bgColor,
      border: COLORS.clayBorder,
      borderRadius: radius,
      boxShadow: shadow,
      padding: 24,
      ...style,
    }}
  >
    {children}
  </div>
);
