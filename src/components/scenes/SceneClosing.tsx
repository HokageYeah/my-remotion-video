import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { DarkBackground } from "../shared/DarkBackground";
import { Logo } from "../shared/Logo";

export const SceneClosing: React.FC = () => {
  const frame = useCurrentFrame();

  // Logo pulse: oscillate between 0.98 and 1.02
  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.02;

  // Expanding glow rings
  const ringDelay = 20;
  const ringCount = 3;
  const ringInterval = 40;

  // Tagline
  const tagDelay = 40;
  const tagOp = interpolate(frame, [tagDelay, tagDelay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const tagY = interpolate(frame, [tagDelay, tagDelay + 24], [20, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // CTA
  const ctaDelay = 80;
  const ctaOp = interpolate(frame, [ctaDelay, ctaDelay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const ctaY = interpolate(frame, [ctaDelay, ctaDelay + 24], [16, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <DarkBackground />

      {/* Glow rings */}
      {Array.from({ length: ringCount }).map((_, i) => {
        const start = ringDelay + i * ringInterval;
        const dur = 80;
        const prog = interpolate(frame, [start, start + dur], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        const size = 140 + prog * 600;
        const op = (1 - prog) * 0.35;
        if (op <= 0) return null;
        return (
          <div key={i} style={{
            position: "absolute",
            left: 960 - size / 2, top: 480 - size / 2,
            width: size, height: size, borderRadius: size / 2,
            border: `2px solid ${COLORS.primary}`, opacity: op,
          }} />
        );
      })}

      {/* Logo with pulse */}
      <div style={{
        position: "absolute", left: 960, top: 430,
        transform: `translate(-50%, -50%) scale(${pulseScale})`,
      }}>
        <Logo size={160} animated delay={0} />
      </div>

      {/* Tagline */}
      <div style={{
        position: "absolute", left: 960, top: 560,
        transform: `translate(-50%, 0) translateY(${tagY}px)`,
        opacity: tagOp,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 44, fontWeight: 700,
          color: "#fff", textAlign: "center",
        }}>
          你的全能工具箱
        </div>
      </div>

      {/* CTA */}
      <div style={{
        position: "absolute", left: 960, bottom: 100,
        transform: `translate(-50%, 0) translateY(${ctaY}px)`,
        opacity: ctaOp,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 600,
          background: "linear-gradient(90deg, #2B8BFF, #10AEFF)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          textAlign: "center",
        }}>
          立即体验 柚子的百宝箱
        </div>
      </div>
    </AbsoluteFill>
  );
};
