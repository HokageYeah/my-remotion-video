import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY, FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { DarkBackground } from "../shared/DarkBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { fadeUp } from "../../lib/animations";

const EASE_OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);
const EASE_ENTER = Easing.bezier(0.16, 1, 0.3, 1);
const ACCENT = COLORS.ai;
const TITLE_HOLD = 55;

const FEATURES = [
  { emoji: "🎭", name: "AI数字人", desc: "虚拟形象生成" },
  { emoji: "🎤", name: "AI声音克隆", desc: "音色精准复刻" },
  { emoji: "🌐", name: "AI视频翻译", desc: "多语言内容转换" },
  { emoji: "🎬", name: "AI图文视频", desc: "图片文字生成视频" },
  { emoji: "🔊", name: "AI音色设计", desc: "定制专属声音" },
  { emoji: "🔄", name: "AI视频复刻", desc: "智能视频重构" },
];

const PREVIEW_LABELS = [
  "数字人播报", "AI配音", "图文成片", "视频翻译",
  "声音设计", "视频复刻", "数字人播报", "AI配音",
];

const CARD_W = 320;
const CARD_H = 180;
const GAP = 32;

const GlowingFeatureCard: React.FC<{
  emoji: string; name: string; desc: string; delay: number;
}> = ({ emoji, name, desc, delay }) => {
  const frame = useCurrentFrame();

  const scale = interpolate(frame, [delay, delay + 25], [0.7, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OVERSHOOT,
  });
  const opacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Glow pulse after entry
  const glowPhase = interpolate(frame, [delay + 30, delay + 30 + 60], [0, Math.PI * 2], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const glowIntensity = 0.25 + Math.sin(glowPhase) * 0.1;

  return (
    <div style={{
      width: CARD_W, height: CARD_H, borderRadius: 16,
      background: "rgba(17,17,17,0.9)",
      border: `1px solid ${ACCENT}`,
      boxShadow: `0 0 30px ${ACCENT}${Math.round(glowIntensity * 255).toString(16).padStart(2, "0")}`,
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", gap: 12,
      opacity, transform: `scale(${scale})`,
    }}>
      <div style={{ fontSize: 36 }}>{emoji}</div>
      <div style={{
        fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 600,
        color: COLORS.textOnDark,
      }}>{name}</div>
      <div style={{
        fontFamily: FONT_FAMILY, fontSize: 14,
        color: COLORS.textOnDarkMuted,
      }}>{desc}</div>
    </div>
  );
};

export const SceneAIProduction: React.FC = () => {
  const frame = useCurrentFrame();

  // Title
  const titleDelay = 0 + TITLE_HOLD;
  const titleOp = interpolate(frame, [titleDelay, titleDelay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [titleDelay, titleDelay + 24], [24, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_ENTER,
  });

  // Radial glow
  const glowOp = interpolate(frame, [TITLE_HOLD, TITLE_HOLD + 30], [0, 0.3], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Preview strip
  const stripDelay = 120 + FEATURES.length * 20 + TITLE_HOLD;
  const stripX = interpolate(frame, [stripDelay, stripDelay + 50], [1920, -800], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const stripOp = interpolate(frame, [stripDelay, stripDelay + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const gridW = 3 * CARD_W + 2 * GAP;
  const gridLeft = (1920 - gridW) / 2;

  return (
    <AbsoluteFill>
      <DarkBackground />

      {/* Opening title card */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: VIDEO.width,
        height: VIDEO.height,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: interpolate(frame, [0, 20, 35, 55], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        zIndex: 10,
      }}>
        <div style={{
          position: "absolute",
          width: 400,
          height: 400,
          borderRadius: 200,
          background: `radial-gradient(circle, ${ACCENT}15, transparent 70%)`,
        }} />
        <div style={{ fontFamily: FONT_HEADING, fontSize: 52, fontWeight: 700, color: ACCENT, textAlign: "center", ...fadeUp(frame, 0, 20) }}>
          AI 智能制作
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400, color: COLORS.textSecondary, textAlign: "center", marginTop: 16, ...fadeUp(frame, 10, 20) }}>
          数字人 · 声音克隆 · 视频翻译 · 图文成片
        </div>
      </div>

      {/* Radial glow */}
      <div style={{
        position: "absolute", left: "50%", top: "45%",
        transform: "translate(-50%, -50%)",
        width: 900, height: 700,
        background: `radial-gradient(ellipse, ${ACCENT}${Math.round(glowOp * 255).toString(16).padStart(2, "0")} 0%, transparent 70%)`,
      }} />

      {/* Title */}
      <div style={{
        position: "absolute", top: 55, width: 1920,
        display: "flex", justifyContent: "center",
        opacity: titleOp, transform: `translateY(${titleY}px)`,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 52, fontWeight: 700,
          background: "linear-gradient(90deg, #8B5CF6, #2B8BFF)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          AI驱动，创作无限
        </div>
      </div>

      {/* 3x2 grid */}
      <div style={{
        position: "absolute", left: gridLeft, top: 170,
        display: "grid",
        gridTemplateColumns: `repeat(3, ${CARD_W}px)`,
        gap: GAP,
      }}>
        {FEATURES.map((f, i) => (
          <GlowingFeatureCard
            key={f.name}
            emoji={f.emoji} name={f.name} desc={f.desc}
            delay={15 + TITLE_HOLD + i * 20}
          />
        ))}
      </div>

      {/* Preview strip */}
      <div style={{
        position: "absolute", bottom: 90, left: 0,
        width: 1920, overflow: "hidden", height: 70,
        opacity: stripOp,
      }}>
        <div style={{
          display: "flex", gap: 14, transform: `translateX(${stripX}px)`,
        }}>
          {PREVIEW_LABELS.map((label, i) => (
            <div key={i} style={{
              width: 130, height: 70, borderRadius: 10,
              background: "rgba(255,255,255,0.06)",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontFamily: FONT_FAMILY, fontSize: 13,
              color: COLORS.textOnDarkMuted, flexShrink: 0,
            }}>
              {label}
            </div>
          ))}
        </div>
      </div>

      <FeatureCallout text="AI驱动，创作无限" delay={200 + TITLE_HOLD} gradient />
    </AbsoluteFill>
  );
};
