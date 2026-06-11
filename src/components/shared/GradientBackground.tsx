// ---------------------------------------------------------------------------
// 蓝色渐变背景
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../../lib/constants";

export const GradientBackground: React.FC<{ angle?: number }> = ({
  angle = 135,
}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(${angle}deg, ${COLORS.primary}, ${COLORS.primaryLight})`,
    }}
  />
);
