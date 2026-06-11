// ---------------------------------------------------------------------------
// 场景4: 微信公众号 — 粘土搜索栏 + 结果卡片 + 文章列表
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayFloatUp, clayPopIn, typewriterCount, scaleIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const ACCENT = COLORS.wechat;
const SEARCH_QUERY = "半佛仙人";

const ARTICLES = [
  { title: "半佛仙人：关于知识付费的深度思考", date: "2024-12-01" },
  { title: "深度分析：2024年最值得关注的趋势", date: "2024-11-28" },
  { title: "从0到1：如何建立个人品牌", date: "2024-11-25" },
  { title: "职场进阶：高效沟通的7个技巧", date: "2024-11-22" },
  { title: "读书笔记：《纳瓦尔宝典》精要", date: "2024-11-20" },
];

export const SceneWeChat: React.FC = () => {
  const frame = useCurrentFrame();
  const searchVisible = typewriterCount(frame, SEARCH_QUERY.length, 15, 2);
  const searchOp = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const resultAnim = clayFloatUp(frame, 55, 24);
  const checkStart = 120;

  return (
    <AbsoluteFill style={{ background: COLORS.bgLight }}>
      {/* Search bar — clay card */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: VIDEO.width / 2 - 350,
          opacity: searchOp,
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadowSm}
          style={{
            width: 700,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            gap: 12,
            border: `3px solid ${ACCENT}50`,
          }}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="10" cy="10" r="6.5" stroke={COLORS.textSecondary} strokeWidth="1.5" />
            <line x1="15" y1="15" x2="20" y2="20" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <span style={{ fontFamily: FONT_BODY, fontSize: 20, color: COLORS.textPrimary }}>
            {SEARCH_QUERY.slice(0, searchVisible)}
            {searchVisible < SEARCH_QUERY.length && (
              <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>
            )}
          </span>
        </ClayCard>
      </div>

      {/* Account result card */}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: VIDEO.width / 2 - 350,
          opacity: resultAnim.opacity,
          transform: resultAnim.transform,
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          style={{
            width: 700,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: ACCENT,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
              color: "#fff",
              fontFamily: FONT_HEADING,
            }}
          >
            半
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 22, fontWeight: 600, color: COLORS.textPrimary }}>
              半佛仙人
            </div>
            <div style={{ fontFamily: FONT_BODY, fontSize: 15, color: COLORS.textSecondary }}>
              已发布 1,286 篇文章
            </div>
          </div>
        </ClayCard>
      </div>

      {/* Article list */}
      <div
        style={{
          position: "absolute",
          top: 340,
          left: VIDEO.width / 2 - 350,
          width: 700,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        {ARTICLES.map((art, i) => {
          const anim = clayFloatUp(frame, 70 + i * 8, 16);
          const checked = frame >= checkStart + i * 8;
          return (
            <ClayCard
              key={i}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              style={{
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: anim.opacity,
                transform: anim.transform,
              }}
            >
              <div style={{ width: 40, height: 40, borderRadius: 10, background: `${ACCENT}20`, flexShrink: 0 }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontFamily: FONT_BODY, fontSize: 16, fontWeight: 500, color: COLORS.textPrimary }}>
                  {art.title}
                </div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textMuted }}>{art.date}</div>
              </div>
              {checked && (
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 14,
                    background: ACCENT,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    ...scaleIn(frame, checkStart + i * 8, 10),
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7L6 10L11 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </ClayCard>
          );
        })}
      </div>

      {/* Counter badge */}
      <div
        style={{
          position: "absolute",
          bottom: 120,
          right: 200,
        }}
      >
        <ClayCard
          bgColor={ACCENT}
          shadow={COLORS.clayShadowSm}
          radius={LAYOUT.cardBorderRadiusXs}
          style={{
            padding: "12px 24px",
            fontFamily: FONT_BODY,
            fontSize: 18,
            fontWeight: 600,
            color: "#fff",
            border: "2px solid rgba(255,255,255,0.3)",
            ...clayPopIn(frame, 145, 15),
          }}
        >
          已下载 5 篇文章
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
          ...fadeUp(frame, 155, 24),
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 600,
            background: COLORS.gradientPrimary,
            color: "#fff",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          搜索公众号，批量采集文章
        </div>
      </div>
    </AbsoluteFill>
  );
};
