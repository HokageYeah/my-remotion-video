// ---------------------------------------------------------------------------
// 场景10: AI助手 — 粘土聊天面板 + 打字机气泡
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { fadeUp, typewriterCount } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const USER_MSG = "帮我总结这篇文章的核心观点";
const AI_MSG = "这篇文章讨论了三个核心要点：\n1. 市场趋势分析\n2. 用户行为洞察\n3. 产品迭代方向\n\n建议重点关注第二点，这与您的业务方向高度相关。";

export const SceneAIAssistant: React.FC = () => {
  const frame = useCurrentFrame();

  const cDelay = 12;
  const cOp = interpolate(frame, [cDelay, cDelay + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cY = interpolate(frame, [cDelay, cDelay + 20], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE });

  const userVisible = typewriterCount(frame, USER_MSG.length, 35, 3);
  const aiVisible = typewriterCount(frame, AI_MSG.length, 90, 4);

  return (
    <AbsoluteFill style={{ background: COLORS.bgLight }}>
      <div
        style={{
          position: "absolute",
          left: VIDEO.width / 2 - 450,
          top: 80,
          opacity: cOp,
          transform: `translateY(${cY}px)`,
        }}
      >
        <ClayCard
          radius={LAYOUT.cardBorderRadius}
          shadow={COLORS.clayShadowLg}
          style={{
            width: 900,
            padding: 0,
            overflow: "hidden",
          }}
        >
          {/* Header bar */}
          <div
            style={{
              padding: "18px 24px",
              borderBottom: `2px solid ${COLORS.textMuted}15`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 12,
                background: COLORS.gradientPurple,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: COLORS.clayBorder,
                boxShadow: COLORS.clayShadowSm,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="3" fill="#fff" />
                <path d="M9 2V4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 14V16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M2 9H4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M14 9H16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <div style={{ fontFamily: FONT_HEADING, fontSize: 18, fontWeight: 600, color: COLORS.textPrimary }}>AI 助手</div>
            <div style={{ marginLeft: "auto", width: 8, height: 8, borderRadius: 4, background: COLORS.success }} />
          </div>

          {/* Body */}
          <div style={{ padding: 24, minHeight: 500, display: "flex", flexDirection: "column", gap: 16 }}>
            {/* User bubble — right aligned */}
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div
                style={{
                  maxWidth: "75%",
                  padding: "14px 20px",
                  borderRadius: "20px 20px 4px 20px",
                  background: COLORS.primary,
                  color: "#ffffff",
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  lineHeight: 1.6,
                  boxShadow: COLORS.clayShadowSm,
                  border: "2px solid rgba(255,255,255,0.2)",
                }}
              >
                {USER_MSG.slice(0, userVisible)}
                {userVisible < USER_MSG.length && <span style={{ opacity: frame % 10 < 5 ? 1 : 0 }}>|</span>}
              </div>
            </div>

            {/* AI bubble — left aligned */}
            <div style={{ display: "flex", justifyContent: "flex-start" }}>
              <ClayCard
                radius={20}
                shadow={COLORS.clayShadowSm}
                style={{
                  maxWidth: "75%",
                  padding: "14px 20px",
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  lineHeight: 1.6,
                  color: COLORS.textPrimary,
                  borderTopLeftRadius: 4,
                }}
              >
                {AI_MSG.slice(0, aiVisible).split("\n").map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i < AI_MSG.slice(0, aiVisible).split("\n").length - 1 && <br />}
                  </React.Fragment>
                ))}
                {aiVisible < AI_MSG.length && <span style={{ opacity: frame % 10 < 5 ? 1 : 0 }}>|</span>}
              </ClayCard>
            </div>
          </div>
        </ClayCard>
      </div>

      {/* Bottom callout */}
      <div style={{ position: "absolute", bottom: 60, width: VIDEO.width, display: "flex", justifyContent: "center", ...fadeUp(frame, 130, 24) }}>
        <div style={{ fontFamily: FONT_BODY, fontSize: 32, fontWeight: 600, background: COLORS.gradientPurple, color: "#fff", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          AI助手，随时待命
        </div>
      </div>
    </AbsoluteFill>
  );
};
