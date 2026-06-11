// ---------------------------------------------------------------------------
// 模块功能卡片（图标 + 标题 + 描述）
// ---------------------------------------------------------------------------

import React from "react";
import { COLORS, LAYOUT } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";

interface ModuleCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  accentColor?: string;
  style?: React.CSSProperties;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({
  icon,
  title,
  description,
  accentColor = COLORS.primary,
  style,
}) => (
  <div
    style={{
      width: LAYOUT.moduleCardSize,
      background: "#ffffff",
      border: `1px solid ${COLORS.clayBorder}`,
      borderRadius: LAYOUT.cardBorderRadius,
      boxShadow: COLORS.clayShadow,
      padding: 24,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12,
      ...style,
    }}
  >
    <div
      style={{
        width: 56,
        height: 56,
        borderRadius: 12,
        background: `${accentColor}15`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: accentColor,
        fontSize: 28,
      }}
    >
      {icon}
    </div>
    <div
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 18,
        fontWeight: 600,
        color: COLORS.textPrimary,
        textAlign: "center",
      }}
    >
      {title}
    </div>
    <div
      style={{
        fontFamily: FONT_FAMILY,
        fontSize: 14,
        color: COLORS.textSecondary,
        textAlign: "center",
        lineHeight: 1.4,
      }}
    >
      {description}
    </div>
  </div>
);
