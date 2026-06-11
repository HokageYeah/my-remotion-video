// ---------------------------------------------------------------------------
// 浅色背景
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../../lib/constants";

export const LightBackground: React.FC<{ color?: string }> = ({
  color = COLORS.bgLight,
}) => (
  <AbsoluteFill
    style={{
      background: color,
    }}
  />
);
