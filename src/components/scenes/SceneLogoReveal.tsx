// ---------------------------------------------------------------------------
// 场景2: Logo 揭示 — 柔和渐变背景 + 粘土弹入 + 浮动装饰
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayPopIn, fadeUp } from "../../lib/animations";
import { Logo } from "../shared/Logo";

const CIRCLES = [
  { x: 260, y: 200, size: 80, color: COLORS.clay.blue, delay: 20 },
  { x: 1600, y: 280, size: 60, color: COLORS.clay.pink, delay: 25 },
  { x: 380, y: 800, size: 50, color: COLORS.clay.green, delay: 30 },
  { x: 1500, y: 750, size: 70, color: COLORS.clay.yellow, delay: 22 },
  { x: 200, y: 500, size: 40, color: COLORS.clay.purple, delay: 28 },
  { x: 1700, y: 500, size: 45, color: COLORS.clay.orange, delay: 35 },
];

export const SceneLogoReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const logoAnim = clayPopIn(frame, 10, 24);
  const nameAnim = fadeUp(frame, 50, 20);
  const tagAnim = fadeUp(frame, 75, 20);

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(135deg, ${COLORS.bgLight}, ${COLORS.bgLightPurple})`,
      }}
    >
      {/* Floating pastel circles */}
      {CIRCLES.map((c, i) => {
        const anim = clayPopIn(frame, c.delay, 20);
        const drift = interpolate(frame, [c.delay + 20, 120], [0, i % 2 === 0 ? -8 : 6], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c.x,
              top: c.y,
              width: c.size,
              height: c.size,
              borderRadius: c.size / 2,
              background: c.color,
              border: COLORS.clayBorder,
              boxShadow: COLORS.clayShadowSm,
              opacity: anim.opacity,
              transform: `${anim.transform} translateY(${drift}px)`,
            }}
          />
        );
      })}

      {/* Logo */}
      <div
        style={{
          position: "absolute",
          top: 320,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: logoAnim.opacity,
          transform: logoAnim.transform,
        }}
      >
        <Logo size={160} />
      </div>

      {/* Product name */}
      <div
        style={{
          position: "absolute",
          top: 530,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: nameAnim.opacity,
          transform: nameAnim.transform,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 64,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          柚子的百宝箱
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: "absolute",
          top: 620,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: tagAnim.opacity,
          transform: tagAnim.transform,
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            color: COLORS.textSecondary,
          }}
        >
          你的全能工具箱，一个账号搞定所有
        </div>
      </div>
    </AbsoluteFill>
  );
};
