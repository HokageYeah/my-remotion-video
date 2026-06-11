import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";
import { ChatBubble } from "../shared/ChatBubble";
import { Easing } from "remotion";

export const SceneAIAssistant: React.FC = () => {
  const frame = useCurrentFrame();

  // Chat container entrance
  const cDelay = 12;
  const cOp = interpolate(frame, [cDelay, cDelay + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const cY = interpolate(frame, [cDelay, cDelay + 20], [30, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const userMsg = "帮我总结这篇文章的核心观点";
  const aiMsg = "这篇文章讨论了三个核心要点：\n1. 市场趋势分析\n2. 用户行为洞察\n3. 产品迭代方向\n\n建议重点关注第二点，这与您的业务方向高度相关。";

  return (
    <AbsoluteFill>
      <LightBackground />

      <div style={{
        position: "absolute", left: "50%", top: 80,
        transform: `translateX(-50%) translateY(${cY}px)`,
        width: 900, opacity: cOp,
      }}>
        {/* Header */}
        <div style={{
          padding: "18px 24px",
          borderRadius: "16px 16px 0 0", background: "#fff",
          borderBottom: `1px solid ${COLORS.border}`,
          display: "flex", alignItems: "center", gap: 12,
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: 18,
            background: COLORS.gradientPrimary,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="3" fill="#fff" />
              <path d="M9 2V4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M9 14V16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M2 9H4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M14 9H16" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
          <div style={{
            fontFamily: FONT_FAMILY, fontSize: 18,
            fontWeight: 600, color: COLORS.textPrimary,
          }}>
            AI 助手
          </div>
          <div style={{
            marginLeft: "auto", width: 8, height: 8,
            borderRadius: 4, background: COLORS.success,
          }} />
        </div>

        {/* Body */}
        <div style={{
          padding: 24, background: "#fff",
          borderRadius: "0 0 16px 16px",
          boxShadow: COLORS.cardShadow, minHeight: 500,
          display: "flex", flexDirection: "column", gap: 8,
        }}>
          <ChatBubble text={userMsg} role="user" delay={35} charsPerFrame={3} />
          <ChatBubble text={aiMsg} role="ai" delay={90} charsPerFrame={4} />
        </div>
      </div>

      <FeatureCallout text="AI助手，随时待命" delay={130} />
    </AbsoluteFill>
  );
};
