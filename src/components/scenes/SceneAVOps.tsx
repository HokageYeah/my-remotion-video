// ---------------------------------------------------------------------------
// 场景8: 音视频操作 — 粘土拖拽区 + 波形可视化 + 格式转换
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayPopIn, fadeUp, fadeIn } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";
import { FormatBadge } from "../shared/FormatBadge";

const ACCENT = COLORS.primary;
const BAR_COUNT = 50;
const PASTEL_COLORS = [COLORS.clay.blue, COLORS.clay.green, COLORS.clay.orange, COLORS.clay.purple, COLORS.clay.pink];

export const SceneAVOps: React.FC = () => {
  const frame = useCurrentFrame();

  const fileDropDelay = 10;
  const fileAnim = clayPopIn(frame, fileDropDelay, 20);

  const waveDelay = 40;
  const waveOp = interpolate(frame, [waveDelay, waveDelay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const tlDelay = 55;
  const convertDelay = 90;
  const arrowProg = interpolate(frame, [convertDelay, convertDelay + 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ background: COLORS.bgLightPurple }}>
      {/* Upload zone — dashed border clay card */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: VIDEO.width / 2 - 250,
          opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadius}
          shadow={COLORS.clayShadow}
          style={{
            width: 500,
            height: 200,
            border: `3px dashed ${COLORS.textMuted}50`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Dropped file card */}
          <div
            style={{
              opacity: fileAnim.opacity,
              transform: fileAnim.transform,
            }}
          >
            <ClayCard
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              bgColor={`${ACCENT}12`}
              style={{
                width: 160,
                height: 100,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                border: `2px solid ${ACCENT}40`,
              }}
            >
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="2" width="24" height="28" rx="3" stroke={ACCENT} strokeWidth="1.5" />
                <path d="M20 2V10H28" stroke={ACCENT} strokeWidth="1.5" />
                <path d="M10 18H22" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
                <path d="M10 23H18" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
              </svg>
              <div style={{ fontFamily: FONT_HEADING, fontSize: 14, fontWeight: 600, color: ACCENT }}>sample.mp4</div>
            </ClayCard>
          </div>
        </ClayCard>
      </div>

      {/* Waveform — wide clay card */}
      <div style={{ position: "absolute", top: 340, left: VIDEO.width / 2 - 310, opacity: waveOp }}>
        <ClayCard
          radius={LAYOUT.cardBorderRadius}
          shadow={COLORS.clayShadow}
          style={{ width: 620, padding: "20px 24px", display: "flex", alignItems: "center", gap: 3, height: 120 }}
        >
          {Array.from({ length: BAR_COUNT }).map((_, i) => {
            const base = 20 + Math.sin(i * 0.4) * 25 + Math.cos(i * 0.25) * 15;
            const anim = base + interpolate(frame, [waveDelay, waveDelay + 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) * Math.sin(frame * 0.15 + i * 0.5) * 25;
            const h = Math.max(6, Math.min(100, anim));
            const colorIdx = Math.floor((i / BAR_COUNT) * PASTEL_COLORS.length);
            return (
              <div
                key={i}
                style={{
                  width: 6,
                  height: h,
                  borderRadius: 3,
                  background: PASTEL_COLORS[Math.min(colorIdx, PASTEL_COLORS.length - 1)],
                  border: COLORS.clayBorder,
                  opacity: 0.85,
                }}
              />
            );
          })}
        </ClayCard>
      </div>

      {/* Timeline strip */}
      <div style={{ position: "absolute", top: 490, left: 360, opacity: interpolate(frame, [tlDelay, tlDelay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <ClayCard
          radius={LAYOUT.cardBorderRadiusXs}
          shadow={COLORS.clayShadowSm}
          style={{ width: 1200, padding: 0, overflow: "hidden", height: 40 }}
        >
          <div style={{ width: `${interpolate(frame, [tlDelay, tlDelay + 40], [0, 60], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`, height: "100%", background: `${ACCENT}15` }} />
        </ClayCard>
      </div>

      {/* Labels */}
      <div
        style={{
          position: "absolute",
          top: 545,
          left: VIDEO.width / 2 - 100,
          display: "flex",
          gap: 16,
          opacity: interpolate(frame, [65, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        {["裁剪", "分离音频"].map((label) => (
          <ClayCard
            key={label}
            radius={LAYOUT.cardBorderRadiusXs}
            shadow={COLORS.clayShadowSm}
            bgColor={`${ACCENT}12`}
            style={{ padding: "8px 20px", border: `2px solid ${ACCENT}30` }}
          >
            <span style={{ fontFamily: FONT_BODY, fontSize: 14, fontWeight: 500, color: ACCENT }}>{label}</span>
          </ClayCard>
        ))}
      </div>

      {/* Format conversion */}
      <div
        style={{
          position: "absolute",
          top: 620,
          left: VIDEO.width / 2 - 200,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(frame, [convertDelay, convertDelay + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <FormatBadge label="MP4" color={ACCENT} delay={convertDelay} />
        <svg width="80" height="24" viewBox="0 0 80 24" fill="none">
          <line x1="0" y1="12" x2={80 * arrowProg} y2="12" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
          {arrowProg > 0.9 && <path d="M68 4L80 12L68 20" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />}
        </svg>
        <div style={{ display: "flex", gap: 10 }}>
          <FormatBadge label="MP3" color={COLORS.success} delay={convertDelay + 15} />
          <FormatBadge label="WAV" color={COLORS.warning} delay={convertDelay + 22} />
          <FormatBadge label="AAC" color={ACCENT} delay={convertDelay + 29} />
        </div>
      </div>

      {/* Success check */}
      {frame >= convertDelay + 35 && (
        <div style={{ position: "absolute", top: 700, left: VIDEO.width / 2 - 60, ...fadeIn(frame, convertDelay + 35, 12) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="9" fill={COLORS.success} />
              <path d="M6 10L9 13L14 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: COLORS.success }}>转换完成</span>
          </div>
        </div>
      )}

      {/* Bottom callout */}
      <div style={{ position: "absolute", bottom: 60, width: VIDEO.width, display: "flex", justifyContent: "center", ...fadeUp(frame, 130, 24) }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, background: COLORS.gradientPrimary, color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          音视频编辑，格式转换，一站式处理
        </div>
      </div>
    </AbsoluteFill>
  );
};
