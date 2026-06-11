import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY, FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { FormatBadge } from "../shared/FormatBadge";
import { fadeIn, fadeUp } from "../../lib/animations";

const ACCENT = COLORS.primary;
const EASE_OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);
const TITLE_HOLD = 55;

const BAR_COUNT = 50;

export const SceneAVOps: React.FC = () => {
  const frame = useCurrentFrame();

  // Phase 1: Upload (0-40)
  const fileDropDelay = 10 + TITLE_HOLD;
  const fileScale = interpolate(frame, [fileDropDelay, fileDropDelay + 20], [0.8, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OVERSHOOT,
  });
  const fileOp = interpolate(frame, [fileDropDelay, fileDropDelay + 12], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Phase 2: Waveform (40-90)
  const waveDelay = 40 + TITLE_HOLD;
  const waveOp = interpolate(frame, [waveDelay, waveDelay + 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  // Timeline markers
  const tlDelay = 55 + TITLE_HOLD;
  const labelsDelay = 65 + TITLE_HOLD;

  // Phase 3: Convert (90-130)
  const convertDelay = 90 + TITLE_HOLD;
  const arrowProg = interpolate(frame, [convertDelay, convertDelay + 30], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill>
      <LightBackground />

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
          音视频操作台
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400, color: COLORS.textSecondary, textAlign: "center", marginTop: 16, ...fadeUp(frame, 10, 20) }}>
          编辑音视频，格式转换，一站式处理
        </div>
      </div>

      {/* Phase 1: Drag-drop zone + file drop */}
      <div style={{
        position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)",
        width: 500, height: 200, borderRadius: 16,
        border: `2px dashed ${COLORS.clayBorder}`, background: "#ffffff",
        display: "flex", alignItems: "center", justifyContent: "center",
        opacity: interpolate(frame, [TITLE_HOLD, TITLE_HOLD + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}>
        {/* Dropped file card */}
        <div style={{
          width: 160, height: 100, borderRadius: 12,
          background: `${ACCENT}08`, border: `1px solid ${ACCENT}30`,
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center", gap: 8,
          opacity: fileOp, transform: `scale(${fileScale})`,
        }}>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="4" y="2" width="24" height="28" rx="3" stroke={ACCENT} strokeWidth="1.5" />
            <path d="M20 2V10H28" stroke={ACCENT} strokeWidth="1.5" />
            <path d="M10 18H22" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M10 23H18" stroke={ACCENT} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <div style={{ fontFamily: FONT_FAMILY, fontSize: 14, fontWeight: 600, color: ACCENT }}>
            sample.mp4
          </div>
        </div>
      </div>

      {/* Phase 2: Waveform */}
      <div style={{
        position: "absolute", top: 340, left: "50%", transform: "translateX(-50%)",
        display: "flex", alignItems: "center", gap: 3, height: 120,
        opacity: waveOp,
      }}>
        {Array.from({ length: BAR_COUNT }).map((_, i) => {
          const base = 20 + Math.sin(i * 0.4) * 25 + Math.cos(i * 0.25) * 15;
          const anim = base + interpolate(frame, [waveDelay, waveDelay + 50], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          }) * Math.sin(frame * 0.15 + i * 0.5) * 25;
          const h = Math.max(6, Math.min(100, anim));
          return (
            <div key={i} style={{
              width: 6, height: h, borderRadius: 3,
              background: ACCENT, opacity: 0.7,
            }} />
          );
        })}
      </div>

      {/* Timeline strip */}
      <div style={{
        position: "absolute", top: 490, left: 360, width: 1200, height: 40,
        borderRadius: 8, background: "#fff",
        border: `1px solid ${COLORS.clayBorder}`, overflow: "hidden",
        opacity: interpolate(frame, [tlDelay, tlDelay + 15], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        }),
      }}>
        <div style={{
          width: `${interpolate(frame, [tlDelay, tlDelay + 40], [0, 60], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          })}%`, height: "100%", background: `${ACCENT}15`,
        }} />
        {/* Markers */}
        {[20, 40, 55].map((pos, idx) => (
          <div key={idx} style={{
            position: "absolute", left: `${pos}%`, top: 0,
            width: 2, height: "100%", background: ACCENT, opacity: 0.5,
          }} />
        ))}
      </div>

      {/* Labels */}
      <div style={{
        position: "absolute", top: 545, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: 24,
        opacity: interpolate(frame, [labelsDelay, labelsDelay + 15], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        }),
      }}>
        {["裁剪", "分离音频"].map((label, i) => (
          <div key={label} style={{
            padding: "8px 20px", borderRadius: 8,
            background: `${ACCENT}10`, border: `1px solid ${ACCENT}25`,
            fontFamily: FONT_FAMILY, fontSize: 14, fontWeight: 500, color: ACCENT,
          }}>
            {label}
          </div>
        ))}
      </div>

      {/* Phase 3: Format conversion */}
      <div style={{
        position: "absolute", top: 620, left: "50%", transform: "translateX(-50%)",
        display: "flex", alignItems: "center", gap: 32,
        opacity: interpolate(frame, [convertDelay, convertDelay + 15], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        }),
      }}>
        <FormatBadge label="MP4" color={ACCENT} delay={convertDelay} />

        {/* Arrow */}
        <svg width="100" height="24" viewBox="0 0 100 24" fill="none">
          <line x1="0" y1="12" x2={100 * arrowProg} y2="12"
            stroke={ACCENT} strokeWidth="2" strokeLinecap="round" />
          {arrowProg > 0.9 && (
            <path d="M88 4L100 12L88 20" stroke={ACCENT} strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round" fill="none" />
          )}
        </svg>

        <div style={{ display: "flex", gap: 12 }}>
          <FormatBadge label="MP3" color={COLORS.success} delay={convertDelay + 15} />
          <FormatBadge label="WAV" color={COLORS.warning} delay={convertDelay + 22} />
          <FormatBadge label="AAC" color={ACCENT} delay={convertDelay + 29} />
        </div>
      </div>

      {/* Success check */}
      {frame >= convertDelay + 35 && (
        <div style={{
          position: "absolute", top: 700, left: "50%", transform: "translateX(-50%)",
          display: "flex", alignItems: "center", gap: 8,
          ...fadeIn(frame, convertDelay + 35, 12),
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" fill={COLORS.success} />
            <path d="M6 10L9 13L14 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 500, color: COLORS.success }}>
            转换完成
          </span>
        </div>
      )}

      <FeatureCallout text="音视频编辑，格式转换，一站式处理" delay={130 + TITLE_HOLD} gradient />
    </AbsoluteFill>
  );
};
