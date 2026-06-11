// ---------------------------------------------------------------------------
// 打字机效果文字组件
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_FAMILY } from "../../lib/theme";
import { typewriterCount } from "../../lib/animations";

interface TypewriterTextProps {
  text: string;
  delay?: number;
  charsPerFrame?: number;
  showCursor?: boolean;
  style?: React.CSSProperties;
}

export const TypewriterText: React.FC<TypewriterTextProps> = ({
  text,
  delay = 0,
  charsPerFrame = 2,
  showCursor = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const visibleCount = typewriterCount(frame, text.length, delay, charsPerFrame);
  const visibleText = text.slice(0, visibleCount);
  const isTyping = visibleCount < text.length;

  return (
    <span style={{ fontFamily: FONT_FAMILY, ...style }}>
      {visibleText}
      {showCursor && (
        <span
          style={{
            opacity: isTyping ? (frame % 10 < 5 ? 1 : 0) : 0,
            marginLeft: 2,
          }}
        >
          |
        </span>
      )}
    </span>
  );
};
