// ---------------------------------------------------------------------------
// 聊天消息气泡
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { typewriterCount } from "../../lib/animations";

interface ChatBubbleProps {
  text: string;
  role: "user" | "ai";
  delay?: number;
  charsPerFrame?: number;
  style?: React.CSSProperties;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  text,
  role,
  delay = 0,
  charsPerFrame = 3,
  style,
}) => {
  const frame = useCurrentFrame();
  const visibleCount = typewriterCount(frame, text.length, delay, charsPerFrame);
  const visibleText = text.slice(0, visibleCount);

  const isUser = role === "user";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: isUser ? "flex-end" : "flex-start",
        padding: "8px 0",
        ...style,
      }}
    >
      <div
        style={{
          maxWidth: "75%",
          padding: "14px 20px",
          borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
          background: isUser ? COLORS.primary : "#f1f5f9",
          color: isUser ? "#ffffff" : COLORS.textPrimary,
          fontFamily: FONT_FAMILY,
          fontSize: 18,
          lineHeight: 1.6,
        }}
      >
        {visibleText}
        {visibleCount < text.length && (
          <span style={{ opacity: frame % 10 < 5 ? 1 : 0 }}>▌</span>
        )}
      </div>
    </div>
  );
};
