// ---------------------------------------------------------------------------
// 白色卡片（带圆角、边框、阴影）
// ---------------------------------------------------------------------------

import React from "react";
import { COLORS, LAYOUT } from "../../lib/constants";

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => (
  <div
    style={{
      background: "#ffffff",
      border: `1px solid ${COLORS.clayBorder}`,
      borderRadius: LAYOUT.cardBorderRadius,
      boxShadow: COLORS.clayShadow,
      padding: LAYOUT.cardPadding,
      ...style,
    }}
  >
    {children}
  </div>
);
