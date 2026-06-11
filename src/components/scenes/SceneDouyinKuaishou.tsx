// ---------------------------------------------------------------------------
// 场景7: 抖音+快手 — 双面板粘土卡片 + 链接解析
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { typewriterCount, clayPopIn, fadeIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const DY_COLOR = COLORS.douyin;
const KS_COLOR = COLORS.kuaishou;

const DY_LINK = "https://v.douyin.com/iRNBf5kM/";
const KS_LINK = "https://www.kuaishou.com/short-video/3xabc";

export const SceneDouyinKuaishou: React.FC = () => {
  const frame = useCurrentFrame();

  const dyTypeChars = typewriterCount(frame, DY_LINK.length, 10, 3);
  const dyParseDelay = 50;
  const dyParsed = frame >= dyParseDelay;
  const dyCardDelay = 60;

  const ksOffset = 20;
  const ksTypeChars = typewriterCount(frame, KS_LINK.length, 10 + ksOffset, 3);
  const ksParseDelay = 50 + ksOffset;
  const ksParsed = frame >= ksParseDelay;
  const ksCardDelay = 60 + ksOffset;

  const divX = VIDEO.width / 2;

  return (
    <AbsoluteFill style={{ background: COLORS.bgLight }}>
      {/* Left half tint */}
      <div style={{ position: "absolute", left: 0, top: 0, width: divX - 1, height: 1080, background: `${COLORS.clay.indigo}20` }} />
      {/* Right half tint */}
      <div style={{ position: "absolute", left: divX + 1, top: 0, width: divX - 1, height: 1080, background: `${COLORS.clay.orange}20` }} />
      {/* Center gradient divider */}
      <div style={{ position: "absolute", left: divX - 2, top: 60, width: 4, height: 900, background: `linear-gradient(180deg, transparent, ${COLORS.textMuted}30, transparent)`, borderRadius: 2 }} />

      {/* === DOUYIN (left) === */}
      <div style={{ position: "absolute", left: 80, top: 140, width: 800 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 700, color: DY_COLOR, marginBottom: 30, ...fadeIn(frame, 0, 15) }}>
          抖音
        </div>

        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadow}
          style={{ width: 720, padding: "14px 18px", ...fadeIn(frame, 5, 12) }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.6 }}>
            <span style={{ color: COLORS.textPrimary }}>{DY_LINK.slice(0, dyTypeChars)}</span>
            {dyTypeChars < DY_LINK.length && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: DY_COLOR }}>|</span>}
          </span>
        </ClayCard>

        {dyParsed && (
          <div style={{ marginTop: 24, width: 720, ...clayPopIn(frame, dyCardDelay, 18) }}>
            <ClayCard
              radius={LAYOUT.cardBorderRadius}
              shadow={COLORS.clayShadow}
              style={{ padding: 20, display: "flex", gap: 16 }}
            >
              <div
                style={{
                  width: 140,
                  height: 90,
                  borderRadius: LAYOUT.cardBorderRadiusXs,
                  background: `linear-gradient(135deg, ${DY_COLOR}, #A5B4FC)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: COLORS.clayBorder,
                  boxShadow: COLORS.clayShadowSm,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M8 5L22 14L8 23Z" fill="#fff" /></svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
                <div style={{ fontFamily: FONT_HEADING, fontSize: 16, fontWeight: 600, color: COLORS.textPrimary }}>视频标题预览</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textMuted }}>00:30 · 抖音</div>
              </div>
            </ClayCard>
          </div>
        )}

        {dyParsed && (
          <div style={{ marginTop: 16, display: "inline-flex" }}>
            <ClayCard
              bgColor={DY_COLOR}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              style={{
                padding: "12px 32px",
                fontFamily: FONT_BODY,
                fontSize: 16,
                fontWeight: 600,
                color: "#fff",
                border: "2px solid rgba(255,255,255,0.3)",
                ...clayPopIn(frame, dyCardDelay + 10, 12),
              }}
            >
              下载视频
            </ClayCard>
          </div>
        )}
      </div>

      {/* === KUAISHOU (right) === */}
      <div style={{ position: "absolute", right: 80, top: 140, width: 800 }}>
        <div style={{ fontFamily: FONT_HEADING, fontSize: 28, fontWeight: 700, color: KS_COLOR, marginBottom: 30, ...fadeIn(frame, ksOffset, 15) }}>
          快手
        </div>

        <ClayCard
          radius={LAYOUT.cardBorderRadiusSm}
          shadow={COLORS.clayShadow}
          style={{ width: 720, padding: "14px 18px", ...fadeIn(frame, 5 + ksOffset, 12) }}
        >
          <span style={{ fontFamily: FONT_BODY, fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.6 }}>
            <span style={{ color: COLORS.textPrimary }}>{KS_LINK.slice(0, ksTypeChars)}</span>
            {ksTypeChars < KS_LINK.length && <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: KS_COLOR }}>|</span>}
          </span>
        </ClayCard>

        {ksParsed && (
          <div style={{ marginTop: 24, width: 720, ...clayPopIn(frame, ksCardDelay, 18) }}>
            <ClayCard
              radius={LAYOUT.cardBorderRadius}
              shadow={COLORS.clayShadow}
              style={{ padding: 20, display: "flex", gap: 16 }}
            >
              <div
                style={{
                  width: 140,
                  height: 90,
                  borderRadius: LAYOUT.cardBorderRadiusXs,
                  background: `linear-gradient(135deg, ${KS_COLOR}, #FFB366)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  border: COLORS.clayBorder,
                  boxShadow: COLORS.clayShadowSm,
                }}
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M8 5L22 14L8 23Z" fill="#fff" /></svg>
              </div>
              <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
                <div style={{ fontFamily: FONT_HEADING, fontSize: 16, fontWeight: 600, color: COLORS.textPrimary }}>短视频标题预览</div>
                <div style={{ fontFamily: FONT_BODY, fontSize: 13, color: COLORS.textMuted }}>00:15 · 快手</div>
              </div>
            </ClayCard>
          </div>
        )}

        {ksParsed && (
          <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
            <ClayCard
              bgColor={KS_COLOR}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              style={{
                padding: "12px 28px",
                fontFamily: FONT_BODY,
                fontSize: 16,
                fontWeight: 600,
                color: "#fff",
                border: "2px solid rgba(255,255,255,0.3)",
                ...clayPopIn(frame, ksCardDelay + 10, 12),
              }}
            >
              下载视频
            </ClayCard>
            <ClayCard
              bgColor={`${KS_COLOR}18`}
              radius={LAYOUT.cardBorderRadiusXs}
              shadow={COLORS.clayShadowSm}
              style={{
                padding: "12px 28px",
                fontFamily: FONT_BODY,
                fontSize: 16,
                fontWeight: 600,
                color: KS_COLOR,
                border: `2px solid ${KS_COLOR}50`,
                ...clayPopIn(frame, ksCardDelay + 18, 12),
              }}
            >
              提取音频
            </ClayCard>
          </div>
        )}
      </div>

      {/* Bottom callout */}
      <div style={{ position: "absolute", bottom: 60, width: VIDEO.width, display: "flex", justifyContent: "center", ...fadeUp(frame, 150, 24) }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, background: COLORS.gradientPlayful, color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          链接解析，音视频下载，支持抖音快手
        </div>
      </div>
    </AbsoluteFill>
  );
};
