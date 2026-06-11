// ---------------------------------------------------------------------------
// 场景6: QQ音乐 — 粘土歌曲列表 + 歌词面板 + 迷你播放器
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { typewriterCount, fadeIn, slideFromLeft, scaleIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const ACCENT = COLORS.qqmusic;
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const SONGS = [
  { title: "晴天", artist: "周杰伦" },
  { title: "七里香", artist: "周杰伦" },
  { title: "稻香", artist: "周杰伦" },
  { title: "夜曲", artist: "周杰伦" },
  { title: "告白气球", artist: "周杰伦" },
];

const LYRICS = ["故事的小黄花", "从出生那年就飘着", "童年的荡秋千", "随记忆一直晃到现在"];

export const SceneQQMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const searchVisible = typewriterCount(frame, 6, 12, 2);
  const searchOp = interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const playDelay = 40;
  const dlDelay = 100;

  return (
    <AbsoluteFill style={{ background: COLORS.bgLight }}>
      {/* Search bar */}
      <div style={{ position: "absolute", top: 90, left: VIDEO.width / 2 - 340, opacity: searchOp }}>
        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadowSm}
          style={{ width: 680, padding: "14px 20px", display: "flex", alignItems: "center", gap: 10, border: `3px solid ${ACCENT}50` }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="9" cy="9" r="6" stroke={COLORS.textSecondary} strokeWidth="1.5" />
            <line x1="13.5" y1="13.5" x2="18" y2="18" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: FONT_BODY, fontSize: 19, color: COLORS.textPrimary }}>
            {"晴天 周杰伦".slice(0, searchVisible)}
            {searchVisible < 6 && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>}
          </span>
        </ClayCard>
      </div>

      {/* Song list */}
      <div style={{ position: "absolute", top: 180, left: 260, width: 520, display: "flex", flexDirection: "column", gap: 6 }}>
        {SONGS.map((s, i) => {
          const active = i === 0;
          const a = slideFromLeft(frame, 22 + i * 7, 16);
          return (
            <ClayCard
              key={i}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              bgColor={active && frame >= playDelay ? `${ACCENT}15` : COLORS.clay.white}
              style={{
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: 12,
                opacity: a.opacity,
                transform: a.transform,
                border: active && frame >= playDelay ? `3px solid ${ACCENT}60` : COLORS.clayBorder,
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: active ? `${ACCENT}30` : `${ACCENT}10`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  border: COLORS.clayBorder,
                  boxShadow: COLORS.clayShadowSm,
                }}
              >
                {active ? (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 2L12 7L3 12Z" fill={ACCENT} />
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="4" fill={ACCENT} opacity={0.4} />
                  </svg>
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: FONT_HEADING, fontSize: 16, fontWeight: active ? 600 : 400, color: active && frame >= playDelay ? ACCENT : COLORS.textPrimary }}>{s.title}</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textSecondary }}>{s.artist}</div>
              </div>
            </ClayCard>
          );
        })}
      </div>

      {/* Lyrics panel */}
      <div
        style={{
          position: "absolute",
          top: 180,
          right: 240,
          width: 380,
          opacity: interpolate(frame, [playDelay, playDelay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          transform: `translateX(${interpolate(frame, [playDelay, playDelay + 20], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE })}px)`,
        }}
      >
        <ClayCard radius={LAYOUT.cardBorderRadius} shadow={COLORS.clayShadow} style={{ padding: 24 }}>
          <div style={{ fontFamily: FONT_HEADING, fontSize: 16, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 4, height: 18, borderRadius: 2, background: ACCENT }} />
            歌词
          </div>
          {LYRICS.map((line, i) => {
            const ld = 55 + i * 12;
            return (
              <div
                key={i}
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 17,
                  fontWeight: i < 2 ? 600 : 400,
                  color: i < 2 ? ACCENT : COLORS.textMuted,
                  marginBottom: 10,
                  opacity: interpolate(frame, [ld, ld + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  transform: `translateY(${interpolate(frame, [ld, ld + 16], [8, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
                }}
              >
                {line}
              </div>
            );
          })}
        </ClayCard>
      </div>

      {/* Mini player */}
      <div style={{ position: "absolute", bottom: 140, left: 260 }}>
        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadowSm}
          style={{
            width: 520,
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            gap: 16,
            ...fadeIn(frame, playDelay + 10, 16),
          }}
        >
          <div style={{ width: 40, height: 40, borderRadius: 10, background: `${ACCENT}20`, border: COLORS.clayBorder, boxShadow: COLORS.clayShadowSm }} />
          <div style={{ flex: 1 }}>
            <div style={{ height: 6, borderRadius: 3, background: `${ACCENT}15`, overflow: "hidden" }}>
              <div
                style={{
                  width: `${interpolate(frame, [playDelay + 10, playDelay + 80], [0, 65], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}%`,
                  height: "100%",
                  borderRadius: 3,
                  background: ACCENT,
                }}
              />
            </div>
            <div style={{ display: "flex", gap: 3, marginTop: 8, alignItems: "flex-end", height: 24 }}>
              {Array.from({ length: 20 }).map((_, j) => {
                const h = 6 + Math.sin(frame * 0.2 + j * 0.6) * 12 + Math.cos(j * 0.3) * 4;
                return <div key={j} style={{ width: 3, height: Math.max(4, h), borderRadius: 2, background: ACCENT, opacity: 0.6 }} />;
              })}
            </div>
          </div>
        </ClayCard>
      </div>

      {/* Download badge */}
      {frame >= dlDelay && (
        <div style={{ position: "absolute", bottom: 130, right: 300 }}>
          <ClayCard
            bgColor={COLORS.success}
            radius={LAYOUT.cardBorderRadiusXs}
            shadow={COLORS.clayShadowSm}
            style={{
              padding: "10px 22px",
              fontFamily: FONT_BODY,
              fontSize: 16,
              fontWeight: 600,
              color: "#fff",
              border: "2px solid rgba(255,255,255,0.3)",
              ...scaleIn(frame, dlDelay, 12),
            }}
          >
            已保存到本地
          </ClayCard>
        </div>
      )}

      {/* Bottom callout */}
      <div
        style={{ position: "absolute", bottom: 60, width: VIDEO.width, display: "flex", justifyContent: "center", ...fadeUp(frame, 130, 24) }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, background: COLORS.gradientPrimary, color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          搜索歌曲，在线播放，本地下载
        </div>
      </div>
    </AbsoluteFill>
  );
};
