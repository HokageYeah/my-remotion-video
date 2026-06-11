// ---------------------------------------------------------------------------
// 场景11: 价值主张 — 渐变背景 + 粘土模块网格 + 统计卡片
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayPopIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const EASE_OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);

const MODULES = [
  { label: "公众号爬虫", icon: "🔍" },
  { label: "喜马拉雅", icon: "🎧" },
  { label: "QQ音乐", icon: "🎵" },
  { label: "抖音助手", icon: "🎬" },
  { label: "快手助手", icon: "📹" },
  { label: "音视频操作", icon: "🎞️" },
  { label: "AI数字人", icon: "🎭" },
  { label: "AI声音克隆", icon: "🎤" },
  { label: "AI视频制作", icon: "🎬" },
];

const STATS = [
  { value: "100+", label: "内容源", color: COLORS.clay.blue },
  { value: "AI", label: "驱动", color: COLORS.clay.purple },
  { value: "1", label: "个账号", color: COLORS.clay.green },
];

export const SceneValueProp: React.FC = () => {
  const frame = useCurrentFrame();

  const hDelay = 0;
  const hScale = interpolate(frame, [hDelay, hDelay + 30], [0.6, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OVERSHOOT });
  const hOp = interpolate(frame, [hDelay, hDelay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const gridStartDelay = 20;
  const waveStagger = 8;
  const statsDelay = 150;

  return (
    <AbsoluteFill style={{ background: COLORS.gradientPrimary }}>
      {/* Heading */}
      <div
        style={{
          position: "absolute",
          top: 70,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: hOp,
          transform: `scale(${hScale})`,
        }}
      >
        <div style={{ fontFamily: FONT_HEADING, fontSize: 56, fontWeight: 700, color: "#ffffff", textAlign: "center" }}>
          9大模块，一站搞定
        </div>
      </div>

      {/* 3x3 grid — clay cards */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 310,
          transform: "translate(-50%, -50%)",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: 20,
        }}
      >
        {MODULES.map((mod, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const delay = gridStartDelay + (row + col) * waveStagger;
          const anim = clayPopIn(frame, delay, 18);

          return (
            <ClayCard
              key={mod.label}
              bgColor="rgba(255,255,255,0.15)"
              shadow={COLORS.clayShadowSm}
              radius={LAYOUT.cardBorderRadiusSm}
              style={{
                width: 140,
                height: 100,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity: anim.opacity,
                transform: anim.transform,
                border: "2px solid rgba(255,255,255,0.2)",
              }}
            >
              <div style={{ fontSize: 30 }}>{mod.icon}</div>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 14, fontWeight: 600, color: "#ffffff", textAlign: "center" }}>
                {mod.label}
              </div>
            </ClayCard>
          );
        })}
      </div>

      {/* Stat cards */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          gap: 40,
        }}
      >
        {STATS.map((stat, i) => {
          const delay = statsDelay + i * 15;
          const anim = fadeUp(frame, delay, 20);
          return (
            <ClayCard
              key={i}
              bgColor={stat.color}
              shadow={COLORS.clayShadow}
              radius={LAYOUT.cardBorderRadius}
              style={{
                padding: "20px 36px",
                display: "flex",
                alignItems: "baseline",
                gap: 8,
                opacity: anim.opacity,
                transform: anim.transform,
                border: COLORS.clayBorder,
              }}
            >
              <div style={{ fontFamily: FONT_HEADING, fontSize: 48, fontWeight: 700, color: COLORS.textPrimary }}>{stat.value}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 22, color: COLORS.textSecondary }}>{stat.label}</div>
            </ClayCard>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
