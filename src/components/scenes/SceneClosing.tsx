// ---------------------------------------------------------------------------
// 场景12: 结尾 — 暗色背景 + Logo脉冲 + 紫色光环 + CTA
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_HEADING } from "../../lib/theme";
import { fadeUp } from "../../lib/animations";
import { Logo } from "../shared/Logo";

const ACCENT = COLORS.ai;

export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();

  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.02;

  const ringDelay = 20;
  const ringCount = 3;
  const ringInterval = 40;

  const tagAnim = fadeUp(frame, 40, 24);
  const ctaAnim = fadeUp(frame, 80, 24);

  return (
    <AbsoluteFill style={{ background: COLORS.bgDark }}>
      {/* Purple glow rings */}
      {Array.from({ length: ringCount }).map((_, i) => {
        const start = ringDelay + i * ringInterval;
        const dur = 80;
        const prog = interpolate(frame, [start, start + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const size = 160 + prog * 600;
        const op = (1 - prog) * 0.35;
        if (op <= 0) return null;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: VIDEO.width / 2 - size / 2,
              top: 420 - size / 2,
              width: size,
              height: size,
              borderRadius: size / 2,
              border: `2px solid ${ACCENT}`,
              opacity: op,
            }}
          />
        );
      })}

      {/* Logo with pulse */}
      <div
        style={{
          position: "absolute",
          left: VIDEO.width / 2,
          top: 420,
          transform: `translate(-50%, -50%) scale(${pulseScale})`,
        }}
      >
        <Logo size={160} animated delay={0} />
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          left: VIDEO.width / 2,
          top: 560,
          transform: `translate(-50%, 0) ${tagAnim.transform}`,
          opacity: tagAnim.opacity,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 44, fontWeight: 700, color: "#fff", textAlign: "center" }}>
          你的全能工具箱
        </div>
      </div>

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          left: VIDEO.width / 2,
          bottom: 100,
          transform: `translate(-50%, 0) ${ctaAnim.transform}`,
          opacity: ctaAnim.opacity,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 28,
            fontWeight: 600,
            background: `linear-gradient(90deg, ${ACCENT}, ${COLORS.primaryLight})`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
          }}
        >
          立即体验 柚子的百宝箱
        </div>
      </div>
    </AbsoluteFill>
  );
};
