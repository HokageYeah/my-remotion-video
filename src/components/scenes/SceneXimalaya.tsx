import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { typewriterCount, slideFromRight, scaleIn, fadeIn } from "../../lib/animations";

const ACCENT = COLORS.ximalaya;

const RESULTS = [
  { title: "三体有声书全集", author: "粥左罗", dur: "48:32" },
  { title: "三体：黑暗森林", author: "罗振宇", dur: "52:15" },
  { title: "三体：死神永生", author: "张泉灵", dur: "46:08" },
];

const TRACKS = ["第01集：疯狂年代", "第02集：红岸基地", "第03集：科学边界"];

export const SceneXimalaya: React.FC = () => {
  const frame = useCurrentFrame();
  const searchVisible = typewriterCount(frame, 5, 12, 2);

  // Detail panel (40-80)
  const detailDelay = 40;
  const detailAnim = slideFromRight(frame, detailDelay, 24);

  // Download progress (80-120)
  const dlStart = 80;
  const badgeDelay = 110;

  return (
    <AbsoluteFill>
      <LightBackground />

      {/* Search bar */}
      <div style={{
        position: "absolute", top: 100, left: "50%", transform: "translateX(-50%)",
        width: 680, height: 52, borderRadius: 12,
        border: `2px solid ${ACCENT}40`, background: "#ffffff",
        display: "flex", alignItems: "center", padding: "0 18px", gap: 10,
        boxShadow: `0 4px 20px ${ACCENT}12`,
        opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="9" cy="9" r="6" stroke={COLORS.textSecondary} strokeWidth="1.5" />
          <line x1="13.5" y1="13.5" x2="18" y2="18" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FONT_FAMILY, fontSize: 19, color: COLORS.textPrimary }}>
          {"三体有声书".slice(0, searchVisible)}
          {searchVisible < 5 && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>}
        </span>
      </div>

      {/* Result cards */}
      <div style={{
        position: "absolute", top: 190, left: 280,
        width: 460, display: "flex", flexDirection: "column", gap: 10,
      }}>
        {RESULTS.map((r, i) => {
          const highlight = i === 0;
          const a = fadeIn(frame, 20 + i * 10, 14);
          const hlBorder = highlight && frame >= detailDelay
            ? `2px solid ${ACCENT}` : `1px solid ${COLORS.border}`;
          return (
            <div key={i} style={{
              padding: "16px 18px", borderRadius: 12,
              background: highlight ? `${ACCENT}08` : "#ffffff",
              border: hlBorder, display: "flex", alignItems: "center", gap: 14,
              opacity: a.opacity,
              boxShadow: highlight ? `0 0 20px ${ACCENT}20` : "none",
            }}>
              <div style={{
                width: 52, height: 52, borderRadius: 10,
                background: `linear-gradient(135deg, ${ACCENT}, #FF9A56)`,
                flexShrink: 0, display: "flex", alignItems: "center",
                justifyContent: "center",
              }}>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 3L17 10L5 17Z" fill="#fff" />
                </svg>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                <div style={{ fontFamily: FONT_FAMILY, fontSize: 17, fontWeight: 600, color: COLORS.textPrimary }}>{r.title}</div>
                <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textSecondary }}>{r.author}</div>
              </div>
              <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textMuted }}>{r.dur}</div>
            </div>
          );
        })}
      </div>

      {/* Detail panel */}
      <div style={{
        position: "absolute", top: 190, right: 260, width: 400,
        borderRadius: 14, background: "#ffffff",
        border: `1px solid ${COLORS.border}`, boxShadow: COLORS.cardShadowLg,
        padding: 24, opacity: detailAnim.opacity,
        transform: detailAnim.transform,
      }}>
        <div style={{ fontFamily: FONT_FAMILY, fontSize: 18, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 16 }}>
          节目列表
        </div>
        {TRACKS.map((t, i) => {
          const prog = interpolate(frame, [dlStart + i * 15, dlStart + i * 15 + 30], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          return (
            <div key={i} style={{ marginBottom: 12 }}>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 15, fontWeight: 500,
                color: COLORS.textPrimary, marginBottom: 6,
              }}>{t}</div>
              <div style={{
                height: 6, borderRadius: 3, background: `${ACCENT}15`,
                overflow: "hidden",
              }}>
                <div style={{
                  width: `${prog * 100}%`, height: "100%", borderRadius: 3,
                  background: ACCENT,
                }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Success badge */}
      {frame >= badgeDelay && (
        <div style={{
          position: "absolute", bottom: 130, right: 340,
          background: COLORS.success, borderRadius: 10,
          padding: "10px 22px", fontFamily: FONT_FAMILY,
          fontSize: 16, fontWeight: 600, color: "#fff",
          ...scaleIn(frame, badgeDelay, 12),
        }}>
          下载完成
        </div>
      )}

      <FeatureCallout text="海量有声资源，一键下载" delay={130} gradient />
    </AbsoluteFill>
  );
};
