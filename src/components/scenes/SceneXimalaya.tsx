// ---------------------------------------------------------------------------
// 场景5: 喜马拉雅 — 暖色背景 + 橙色粘土卡片 + 音频波形
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayFloatUp, clayPopIn, typewriterCount, fadeIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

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
  const searchOp = interpolate(frame, [0, 12], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const detailDelay = 40;
  const detailAnim = clayFloatUp(frame, detailDelay, 24);
  const dlStart = 80;

  return (
    <AbsoluteFill style={{ background: COLORS.bgLightWarm }}>
      {/* Search bar */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: VIDEO.width / 2 - 340,
          opacity: searchOp,
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadowSm}
          style={{
            width: 680,
            padding: "14px 20px",
            display: "flex",
            alignItems: "center",
            gap: 10,
            border: `3px solid ${ACCENT}50`,
          }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="9" cy="9" r="6" stroke={COLORS.textSecondary} strokeWidth="1.5" />
            <line x1="13.5" y1="13.5" x2="18" y2="18" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: FONT_BODY, fontSize: 19, color: COLORS.textPrimary }}>
            {"三体有声书".slice(0, searchVisible)}
            {searchVisible < 5 && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>}
          </span>
        </ClayCard>
      </div>

      {/* Result cards */}
      <div style={{ position: "absolute", top: 190, left: 280, width: 460, display: "flex", flexDirection: "column", gap: 10 }}>
        {RESULTS.map((r, i) => {
          const highlight = i === 0;
          const a = fadeIn(frame, 20 + i * 10, 14);
          return (
            <ClayCard
              key={i}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              bgColor={highlight && frame >= detailDelay ? `${ACCENT}18` : COLORS.clay.white}
              style={{
                padding: "16px 18px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: a.opacity,
                border: highlight && frame >= detailDelay ? `3px solid ${ACCENT}60` : COLORS.clayBorder,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: LAYOUT.cardBorderRadiusXs,
                  background: `linear-gradient(135deg, ${ACCENT}, #FF9A56)`,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: COLORS.clayBorder,
                  boxShadow: COLORS.clayShadowSm,
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M5 3L17 10L5 17Z" fill="#fff" />
                </svg>
              </div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 3 }}>
                <div style={{ fontFamily: FONT_HEADING, fontSize: 17, fontWeight: 600, color: COLORS.textPrimary }}>{r.title}</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textSecondary }}>{r.author}</div>
              </div>
              <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textMuted }}>{r.dur}</div>
            </ClayCard>
          );
        })}
      </div>

      {/* Detail panel — album art + waveform */}
      <div
        style={{
          position: "absolute",
          top: 190,
          right: 260,
          width: 400,
          opacity: detailAnim.opacity,
          transform: detailAnim.transform,
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadius}
          shadow={COLORS.clayShadowLg}
          style={{ padding: 24 }}
        >
          {/* Album art square */}
          <ClayCard
            radius={LAYOUT.cardBorderRadiusSm}
            shadow={COLORS.clayShadowSm}
            bgColor={COLORS.clay.orange}
            style={{
              width: 120,
              height: 120,
              margin: "0 auto 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="10" stroke={COLORS.textPrimary} strokeWidth="2" />
              <path d="M15 12L26 18L15 24Z" fill={COLORS.textPrimary} />
            </svg>
          </ClayCard>

          <div style={{ fontFamily: FONT_HEADING, fontSize: 18, fontWeight: 600, color: COLORS.textPrimary, marginBottom: 16, textAlign: "center" }}>
            节目列表
          </div>

          {TRACKS.map((t, i) => {
            const prog = interpolate(frame, [dlStart + i * 15, dlStart + i * 15 + 30], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });
            return (
              <div key={i} style={{ marginBottom: 12 }}>
                <div style={{ fontFamily: FONT_BODY, fontSize: 15, fontWeight: 500, color: COLORS.textPrimary, marginBottom: 6 }}>{t}</div>
                <div style={{ height: 8, borderRadius: 4, background: `${ACCENT}20`, overflow: "hidden", boxShadow: "inset 1px 1px 2px rgba(30,27,75,0.06)" }}>
                  <div style={{ width: `${prog * 100}%`, height: "100%", borderRadius: 4, background: ACCENT }} />
                </div>
              </div>
            );
          })}
        </ClayCard>
      </div>

      {/* Success badge */}
      <div style={{ position: "absolute", bottom: 130, right: 340 }}>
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
            ...clayPopIn(frame, 110, 12),
          }}
        >
          下载完成
        </ClayCard>
      </div>

      {/* Bottom callout */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          ...fadeUp(frame, 130, 24),
        }}
      >
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, background: COLORS.gradientWarm, color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          海量有声资源，一键下载
        </div>
      </div>
    </AbsoluteFill>
  );
};
