import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY, FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { typewriterCount, slideFromBottom, scaleIn, fadeUp } from "../../lib/animations";

const ACCENT = COLORS.wechat;
const TITLE_HOLD = 55;
const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const ARTICLES = [
  { title: "半佛仙人：关于知识付费的深度思考", date: "2024-12-01" },
  { title: "深度分析：2024年最值得关注的趋势", date: "2024-11-28" },
  { title: "从0到1：如何建立个人品牌", date: "2024-11-25" },
  { title: "职场进阶：高效沟通的7个技巧", date: "2024-11-22" },
  { title: "读书笔记：《纳瓦尔宝典》精要", date: "2024-11-20" },
];

export const SceneWeChat: React.FC = () => {
  const frame = useCurrentFrame();
  const searchQuery = "半佛仙人";
  const searchVisible = typewriterCount(frame, searchQuery.length, 15 + TITLE_HOLD, 2);

  // Phase 2: result card (60-120)
  const resultDelay = 55 + TITLE_HOLD;
  const resultAnim = slideFromBottom(frame, resultDelay, 24);

  // Phase 3: checkmarks (120-160)
  const checkStart = 120 + TITLE_HOLD;
  const counterDelay = 145 + TITLE_HOLD;
  const counterAnim = scaleIn(frame, counterDelay, 15);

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
          公众号爬虫
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400, color: COLORS.textSecondary, textAlign: "center", marginTop: 16, ...fadeUp(frame, 10, 20) }}>
          搜索微信公众号，批量采集文章
        </div>
      </div>

      {/* Search bar */}
      <div style={{
        position: "absolute", top: 120, left: "50%",
        transform: `translateX(-50%) translateY(${interpolate(frame, [TITLE_HOLD, TITLE_HOLD + 15], [20, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE })}px)`,
        width: 700, height: 56, borderRadius: 12,
        border: `2px solid ${ACCENT}40`, background: "#ffffff",
        display: "flex", alignItems: "center", padding: "0 20px", gap: 12,
        boxShadow: `0 4px 24px ${ACCENT}15`,
        opacity: interpolate(frame, [TITLE_HOLD, TITLE_HOLD + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      }}>
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
          <circle cx="10" cy="10" r="6.5" stroke={COLORS.textSecondary} strokeWidth="1.5" />
          <line x1="15" y1="15" x2="20" y2="20" stroke={COLORS.textSecondary} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <span style={{ fontFamily: FONT_FAMILY, fontSize: 20, color: COLORS.textPrimary }}>
          {searchQuery.slice(0, searchVisible)}
          {searchVisible < searchQuery.length && (
            <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: ACCENT }}>|</span>
          )}
        </span>
      </div>

      {/* Account result card */}
      <div style={{
        position: "absolute", top: 210, left: "50%",
        transform: `translateX(-50%) translateY(${resultAnim.transform ? (resultAnim as any).transform?.match(/translateY\((.+?)\)/)?.[1] || "0px" : "0px"})`,
        width: 700, borderRadius: 14, background: "#ffffff",
        border: `1px solid ${COLORS.clayBorder}`, boxShadow: COLORS.clayShadow,
        padding: "24px 28px", display: "flex", alignItems: "center", gap: 20,
        opacity: resultAnim.opacity,
      }}>
        <div style={{
          width: 64, height: 64, borderRadius: 12,
          background: `${ACCENT}15`, display: "flex",
          alignItems: "center", justifyContent: "center",
          fontSize: 28, fontWeight: 700, color: ACCENT,
          fontFamily: FONT_FAMILY,
        }}>半</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <div style={{ fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 600, color: COLORS.textPrimary }}>
            半佛仙人
          </div>
          <div style={{ fontFamily: FONT_FAMILY, fontSize: 15, color: COLORS.textSecondary }}>
            已发布 1,286 篇文章
          </div>
        </div>
      </div>

      {/* Article list */}
      <div style={{
        position: "absolute", top: 340, left: "50%", transform: "translateX(-50%)",
        width: 700, display: "flex", flexDirection: "column", gap: 8,
      }}>
        {ARTICLES.map((art, i) => {
          const a = slideFromBottom(frame, 70 + TITLE_HOLD + i * 8, 16);
          const checked = frame >= checkStart + i * 8;
          return (
            <div key={i} style={{
              padding: "14px 20px", borderRadius: 10,
              background: "#ffffff", border: `1px solid ${COLORS.clayBorder}`,
              display: "flex", alignItems: "center", gap: 14,
              opacity: a.opacity, transform: a.transform,
            }}>
              <div style={{
                width: 40, height: 40, borderRadius: 8,
                background: `${ACCENT}10`, flexShrink: 0,
              }} />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 500, color: COLORS.textPrimary }}>
                  {art.title}
                </div>
                <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textMuted }}>{art.date}</div>
              </div>
              {checked && (
                <div style={{
                  width: 28, height: 28, borderRadius: 14, background: ACCENT,
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M3 7L6 10L11 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Counter badge */}
      <div style={{
        position: "absolute", bottom: 120, right: 200,
        background: ACCENT, borderRadius: 12, padding: "12px 24px",
        fontFamily: FONT_FAMILY, fontSize: 18, fontWeight: 600, color: "#fff",
        opacity: counterAnim.opacity, transform: counterAnim.transform,
      }}>
        已下载 5 篇文章
      </div>

      <FeatureCallout text="搜索公众号，批量采集文章" delay={155 + TITLE_HOLD} gradient />
    </AbsoluteFill>
  );
};
