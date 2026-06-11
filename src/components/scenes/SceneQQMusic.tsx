import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY, FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { typewriterCount, fadeIn, slideFromLeft, scaleIn, fadeUp } from "../../lib/animations";

const ACCENT = COLORS.qqmusic;
const TITLE_HOLD = 55;

const SONGS = [
  { title: "晴天", artist: "周杰伦" },
  { title: "七里香", artist: "周杰伦" },
  { title: "稻香", artist: "周杰伦" },
  { title: "夜曲", artist: "周杰伦" },
  { title: "告白气球", artist: "周杰伦" },
];

const LYRICS = [
  "故事的小黄花",
  "从出生那年就飘着",
  "童年的荡秋千",
  "随记忆一直晃到现在",
];

export const SceneQQMusic: React.FC = () => {
  const frame = useCurrentFrame();
  const searchVisible = typewriterCount(frame, 6, 12 + TITLE_HOLD, 2);

  // Play phase (40-90)
  const playDelay = 40 + TITLE_HOLD;

  // Download phase (90-120)
  const dlDelay = 100 + TITLE_HOLD;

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
          QQ音乐
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400, color: COLORS.textSecondary, textAlign: "center", marginTop: 16, ...fadeUp(frame, 10, 20) }}>
          搜索歌曲，在线播放，本地下载
        </div>
      </div>

      {/* Search bar */}
      <div style={{
        position: "absolute", top: 90, left: "50%", transform: "translateX(-50%)",
        width: 680, height: 52, borderRadius: 12,
        border: `2px solid ${ACCENT}40`, background: "#ffffff",
        display: "flex", alignItems: "center", padding: "0 18px", gap: 10,
        boxShadow: `0 4px 20px ${ACCENT}12`,
        ...fadeIn(frame, TITLE_HOLD, 12),
      }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="6" stroke={COLORS.textSecondary} strokeWidth="1.5" />
          <line x1="13.5" y1="13.5" x2="18" y2="18" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FONT_FAMILY, fontSize: 19, color: COLORS.textPrimary }}>
          {"晴天 周杰伦".slice(0, searchVisible)}
          {searchVisible < 6 && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>}
        </span>
      </div>

      {/* Song list */}
      <div style={{
        position: "absolute", top: 180, left: 260,
        width: 520, display: "flex", flexDirection: "column", gap: 6,
      }}>
        {SONGS.map((s, i) => {
          const active = i === 0;
          const a = slideFromLeft(frame, 22 + TITLE_HOLD + i * 7, 16);
          return (
            <div key={i} style={{
              padding: "12px 16px", borderRadius: 10,
              background: active && frame >= playDelay ? `${ACCENT}10` : "#ffffff",
              border: active && frame >= playDelay ? `1px solid ${ACCENT}30` : `1px solid ${COLORS.clayBorder}`,
              display: "flex", alignItems: "center", gap: 12,
              opacity: a.opacity, transform: a.transform,
            }}>
              <div style={{
                width: 36, height: 36, borderRadius: 8,
                background: active ? `${ACCENT}20` : `${ACCENT}08`,
                display: "flex", alignItems: "center", justifyContent: "center",
                flexShrink: 0,
              }}>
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
                <div style={{
                  fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: active ? 600 : 400,
                  color: active && frame >= playDelay ? ACCENT : COLORS.textPrimary,
                }}>{s.title}</div>
                <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textSecondary }}>{s.artist}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lyrics panel */}
      <div style={{
        position: "absolute", top: 180, right: 240, width: 380,
        borderRadius: 14, background: "#ffffff",
        border: `1px solid ${COLORS.clayBorder}`, boxShadow: COLORS.clayShadow,
        padding: 24, opacity: interpolate(frame, [playDelay, playDelay + 20], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        }),
        transform: `translateX(${interpolate(frame, [playDelay, playDelay + 20], [30, 0], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1),
        })}px)`,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 600,
          color: COLORS.textPrimary, marginBottom: 16,
          display: "flex", alignItems: "center", gap: 8,
        }}>
          <div style={{ width: 4, height: 18, borderRadius: 2, background: ACCENT }} />
          歌词
        </div>
        {LYRICS.map((line, i) => {
          const ld = 55 + TITLE_HOLD + i * 12;
          return (
            <div key={i} style={{
              fontFamily: FONT_FAMILY, fontSize: 17,
              fontWeight: i < 2 ? 600 : 400,
              color: i < 2 ? ACCENT : COLORS.textMuted,
              marginBottom: 10,
              opacity: interpolate(frame, [ld, ld + 16], [0, 1], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(frame, [ld, ld + 16], [8, 0], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              })}px)`,
            }}>
              {line}
            </div>
          );
        })}
      </div>

      {/* Mini player */}
      <div style={{
        position: "absolute", bottom: 140, left: 260, width: 520,
        borderRadius: 12, background: "#ffffff",
        border: `1px solid ${COLORS.clayBorder}`, padding: "14px 20px",
        display: "flex", alignItems: "center", gap: 16,
        ...fadeIn(frame, playDelay + 10, 16),
      }}>
        <div style={{ width: 40, height: 40, borderRadius: 8, background: `${ACCENT}15` }} />
        <div style={{ flex: 1 }}>
          <div style={{ height: 4, borderRadius: 2, background: `${ACCENT}15` }}>
            <div style={{
              width: `${interpolate(frame, [playDelay + 10, playDelay + 80], [0, 65], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
              })}%`, height: "100%", borderRadius: 2, background: ACCENT,
            }} />
          </div>
          <div style={{ display: "flex", gap: 3, marginTop: 8, alignItems: "flex-end", height: 24 }}>
            {Array.from({ length: 20 }).map((_, j) => {
              const h = 6 + Math.sin(frame * 0.2 + j * 0.6) * 12 + Math.cos(j * 0.3) * 4;
              return <div key={j} style={{
                width: 3, height: Math.max(4, h), borderRadius: 2,
                background: ACCENT, opacity: 0.6,
              }} />;
            })}
          </div>
        </div>
      </div>

      {/* Download badge */}
      {frame >= dlDelay && (
        <div style={{
          position: "absolute", bottom: 130, right: 300,
          background: COLORS.success, borderRadius: 10,
          padding: "10px 22px", fontFamily: FONT_FAMILY,
          fontSize: 16, fontWeight: 600, color: "#fff",
          ...scaleIn(frame, dlDelay, 12),
        }}>
          已保存到本地
        </div>
      )}

      <FeatureCallout text="搜索歌曲，在线播放，本地下载" delay={130 + TITLE_HOLD} gradient />
    </AbsoluteFill>
  );
};
