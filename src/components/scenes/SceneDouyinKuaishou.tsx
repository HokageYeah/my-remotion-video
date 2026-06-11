import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_FAMILY, FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { typewriterCount, scaleIn, fadeIn, fadeUp } from "../../lib/animations";

const DY_COLOR = "#161823";
const KS_COLOR = "#FF6A00";
const ACCENT = COLORS.primary;
const TITLE_HOLD = 55;

const DY_LINK = "https://v.douyin.com/iRNBf5kM/";
const KS_LINK = "https://www.kuaishou.com/short-video/3xabc";

export const SceneDouyinKuaishou: React.FC = () => {
  const frame = useCurrentFrame();

  // Left (Douyin) phase
  const dyTypeChars = typewriterCount(frame, DY_LINK.length, 10 + TITLE_HOLD, 3);
  const dyParseDelay = 50 + TITLE_HOLD;
  const dyParsed = frame >= dyParseDelay;
  const dyCardDelay = 60 + TITLE_HOLD;

  // Right (Kuaishou) phase — mirrored, starts 20f later
  const ksOffset = 20;
  const ksTypeChars = typewriterCount(frame, KS_LINK.length, 10 + ksOffset + TITLE_HOLD, 3);
  const ksParseDelay = 50 + ksOffset + TITLE_HOLD;
  const ksParsed = frame >= ksParseDelay;
  const ksCardDelay = 60 + ksOffset + TITLE_HOLD;

  // Center divider
  const divX = 960;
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
          抖音 · 快手
        </div>
        <div style={{ fontFamily: FONT_BODY, fontSize: 24, fontWeight: 400, color: COLORS.textSecondary, textAlign: "center", marginTop: 16, ...fadeUp(frame, 10, 20) }}>
          解析分享链接，下载音视频资源
        </div>
      </div>

      {/* Left half tint */}
      <div style={{
        position: "absolute", left: 0, top: 0,
        width: divX - 1, height: 1080, opacity: 0.03,
        background: DY_COLOR,
      }} />

      {/* Right half tint */}
      <div style={{
        position: "absolute", left: divX + 1, top: 0,
        width: divX - 1, height: 1080, opacity: 0.04,
        background: KS_COLOR,
      }} />

      {/* Center divider */}
      <div style={{
        position: "absolute", left: divX - 1, top: 60,
        width: 2, height: 900, background: COLORS.clayBorder,
      }} />

      {/* === DOUYIN (left) === */}
      <div style={{ position: "absolute", left: 80, top: 140, width: 800 }}>
        {/* Platform label */}
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 700,
          color: DY_COLOR, marginBottom: 30,
          ...fadeIn(frame, 0 + TITLE_HOLD, 15),
        }}>抖音</div>

        {/* Link input */}
        <div style={{
          width: 720, height: 100, borderRadius: 12,
          border: `1px solid ${COLORS.clayBorder}`, background: "#fff",
          padding: "14px 18px", fontFamily: FONT_FAMILY,
          fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.6,
          ...fadeIn(frame, 5 + TITLE_HOLD, 12),
        }}>
          <span style={{ color: COLORS.textPrimary }}>
            {DY_LINK.slice(0, dyTypeChars)}
          </span>
          {dyTypeChars < DY_LINK.length && (
            <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: DY_COLOR }}>|</span>
          )}
        </div>

        {/* Parse loader → thumbnail */}
        {dyParsed && (
          <div style={{
            marginTop: 24, width: 720,
            borderRadius: 14, background: "#fff",
            border: `1px solid ${COLORS.clayBorder}`, boxShadow: COLORS.clayShadow,
            padding: 20, display: "flex", gap: 16,
            ...scaleIn(frame, dyCardDelay, 18),
          }}>
            <div style={{
              width: 140, height: 90, borderRadius: 10,
              background: `linear-gradient(135deg, ${DY_COLOR}, #333)`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M8 5L22 14L8 23Z" fill="#fff" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
              <div style={{ fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 600, color: COLORS.textPrimary }}>
                视频标题预览
              </div>
              <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textMuted }}>
                00:30 · 抖音
              </div>
            </div>
          </div>
        )}

        {/* Download button */}
        {dyParsed && (
          <div style={{
            marginTop: 16, display: "inline-flex",
            background: DY_COLOR, borderRadius: 10,
            padding: "12px 32px", fontFamily: FONT_FAMILY,
            fontSize: 16, fontWeight: 600, color: "#fff",
            ...scaleIn(frame, dyCardDelay + 10, 12),
          }}>
            下载视频
          </div>
        )}
      </div>

      {/* === KUAISHOU (right) === */}
      <div style={{ position: "absolute", right: 80, top: 140, width: 800 }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 28, fontWeight: 700,
          color: KS_COLOR, marginBottom: 30,
          ...fadeIn(frame, ksOffset + TITLE_HOLD, 15),
        }}>快手</div>

        <div style={{
          width: 720, height: 100, borderRadius: 12,
          border: `1px solid ${COLORS.clayBorder}`, background: "#fff",
          padding: "14px 18px", fontFamily: FONT_FAMILY,
          fontSize: 16, color: COLORS.textSecondary, lineHeight: 1.6,
          ...fadeIn(frame, 5 + ksOffset + TITLE_HOLD, 12),
        }}>
          <span style={{ color: COLORS.textPrimary }}>
            {KS_LINK.slice(0, ksTypeChars)}
          </span>
          {ksTypeChars < KS_LINK.length && (
            <span style={{ opacity: frame % 10 < 5 ? 1 : 0, color: KS_COLOR }}>|</span>
          )}
        </div>

        {ksParsed && (
          <div style={{
            marginTop: 24, width: 720,
            borderRadius: 14, background: "#fff",
            border: `1px solid ${COLORS.clayBorder}`, boxShadow: COLORS.clayShadow,
            padding: 20, display: "flex", gap: 16,
            ...scaleIn(frame, ksCardDelay, 18),
          }}>
            <div style={{
              width: 140, height: 90, borderRadius: 10,
              background: `linear-gradient(135deg, ${KS_COLOR}, #FFB366)`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <path d="M8 5L22 14L8 23Z" fill="#fff" />
              </svg>
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 6 }}>
              <div style={{ fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 600, color: COLORS.textPrimary }}>
                短视频标题预览
              </div>
              <div style={{ fontFamily: FONT_FAMILY, fontSize: 13, color: COLORS.textMuted }}>
                00:15 · 快手
              </div>
            </div>
          </div>
        )}

        {ksParsed && (
          <div style={{
            marginTop: 16, display: "flex", gap: 12,
            ...fadeIn(frame, ksCardDelay + 10, 12),
          }}>
            <div style={{
              background: KS_COLOR, borderRadius: 10,
              padding: "12px 28px", fontFamily: FONT_FAMILY,
              fontSize: 16, fontWeight: 600, color: "#fff",
              ...scaleIn(frame, ksCardDelay + 10, 12),
            }}>
              下载视频
            </div>
            <div style={{
              background: `${KS_COLOR}15`, border: `1px solid ${KS_COLOR}40`,
              borderRadius: 10, padding: "12px 28px",
              fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 600, color: KS_COLOR,
              ...scaleIn(frame, ksCardDelay + 18, 12),
            }}>
              提取音频
            </div>
          </div>
        )}
      </div>

      <FeatureCallout text="链接解析，音视频下载，支持抖音快手" delay={150 + TITLE_HOLD} gradient />
    </AbsoluteFill>
  );
};
