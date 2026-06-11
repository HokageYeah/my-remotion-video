// ---------------------------------------------------------------------------
// 暗色背景
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../../lib/constants";

export const DarkBackground: React.FC<{ color?: string }> = ({
  color = COLORS.bgDark,
}) => (
  <AbsoluteFill
    style={{
      background: color,
    }}
  />
);
