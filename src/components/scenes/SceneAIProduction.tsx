// ---------------------------------------------------------------------------
// 场景9: AI制作（旗舰） — 紫色暗色背景 + 发光粘土卡片 + shimmer
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayPopIn, fadeUp } from "../../lib/animations";

const ACCENT = COLORS.ai;

const GLOW_SHADOW =
  "6px 6px 20px rgba(139,92,246,0.3), -4px -4px 16px rgba(255,255,255,0.1), inset -2px -2px 8px rgba(139,92,246,0.1), inset 2px 2px 8px rgba(255,255,255,0.15)";

const FEATURES = [
  { emoji: "🎭", name: "AI数字人", desc: "虚拟形象生成" },
  { emoji: "🎤", name: "AI声音克隆", desc: "音色精准复刻" },
  { emoji: "🌐", name: "AI视频翻译", desc: "多语言转换" },
  { emoji: "🎬", name: "AI图文视频", desc: "图片生成视频" },
  { emoji: "🔊", name: "AI音色设计", desc: "定制专属声音" },
  { emoji: "🔄", name: "AI视频复刻", desc: "智能视频重构" },
];

const PREVIEW_LABELS = ["数字人播报", "AI配音", "图文成片", "视频翻译", "声音设计", "视频复刻", "数字人播报", "AI配音"];

const CARD_W = 320;
const CARD_H = 200;
const GAP = 32;

export const SceneAIProduction: React.FC = () => {
  const frame = useCurrentFrame();

  const titleAnim = fadeUp(frame, 0, 24);
  const glowOp = interpolate(frame, [0, 30], [0, 0.3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const gridW = 3 * CARD_W + 2 * GAP;
  const gridLeft = (VIDEO.width - gridW) / 2;

  // Preview strip
  const stripDelay = 120 + FEATURES.length * 20;
  const stripX = interpolate(frame, [stripDelay, stripDelay + 50], [VIDEO.width, -800], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const stripOp = interpolate(frame, [stripDelay, stripDelay + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bgDark }}>
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "45%",
          transform: "translate(-50%, -50%)",
          width: 900,
          height: 700,
          background: `radial-gradient(ellipse, ${ACCENT}${Math.round(glowOp * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
        }}
      />

      {/* Title — gradient text */}
      <div
        style={{
          position: "absolute",
          top: 55,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: titleAnim.opacity,
          transform: titleAnim.transform,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 52,
            fontWeight: 700,
            background: "linear-gradient(90deg, #8B5CF6, #4F7EFF)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          AI驱动，创作无限
        </div>
      </div>

      {/* 3x2 grid — premium clay cards */}
      <div
        style={{
          position: "absolute",
          left: gridLeft,
          top: 170,
          display: "grid",
          gridTemplateColumns: `repeat(3, ${CARD_W}px)`,
          gap: GAP,
        }}
      >
        {FEATURES.map((f, i) => {
          const delay = 15 + i * 20;
          const anim = clayPopIn(frame, delay, 22);

          // Shimmer wave after all visible
          const shimmerBase = 140;
          const shimmerDelay = shimmerBase + i * 6;
          const shimmerPhase = interpolate(frame, [shimmerDelay, shimmerDelay + 15], [0, Math.PI], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const shimmerScale = frame >= shimmerDelay && frame < shimmerDelay + 15 ? 1 + Math.sin(shimmerPhase) * 0.03 : 1;

          return (
            <div
              key={f.name}
              style={{
                width: CARD_W,
                height: CARD_H,
                borderRadius: LAYOUT.cardBorderRadius,
                background: "rgba(17,17,17,0.9)",
                border: `2px solid rgba(139,92,246,0.5)`,
                boxShadow: GLOW_SHADOW,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
                opacity: anim.opacity,
                transform: `${anim.transform} scale(${shimmerScale})`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: "linear-gradient(135deg, #8B5CF6, #4F7EFF)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                }}
              >
                {f.emoji}
              </div>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 24, fontWeight: 600, color: COLORS.textOnDark }}>{f.name}</div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 16, color: COLORS.textOnDarkMuted }}>{f.desc}</div>
            </div>
          );
        })}
      </div>

      {/* Preview strip */}
      <div style={{ position: "absolute", bottom: 90, left: 0, width: VIDEO.width, overflow: "hidden", height: 70, opacity: stripOp }}>
        <div style={{ display: "flex", gap: 14, transform: `translateX(${stripX}px)` }}>
          {PREVIEW_LABELS.map((label, i) => (
            <div
              key={i}
              style={{
                width: 130,
                height: 70,
                borderRadius: LAYOUT.cardBorderRadiusXs,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_BODY,
                fontSize: 13,
                color: COLORS.textOnDarkMuted,
                flexShrink: 0,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom callout */}
      <div style={{ position: "absolute", bottom: 30, width: VIDEO.width, display: "flex", justifyContent: "center", ...fadeUp(frame, 200, 24) }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 28, fontWeight: 600, background: "linear-gradient(90deg, #8B5CF6, #4F7EFF)", color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          6大AI能力，创作无限
        </div>
      </div>
    </AbsoluteFill>
  );
};
