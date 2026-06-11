import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { DarkBackground } from "../shared/DarkBackground";
import { typewriterCount } from "../../lib/animations";

const EASE = Easing.bezier(0.16, 1, 0.3, 1);

const PILLS = [
  { text: "公众号搜索", x: 180, y: 160, delay: 10 },
  { text: "音频下载", x: 1400, y: 120, delay: 16 },
  { text: "视频解析", x: 240, y: 480, delay: 12 },
  { text: "音频剪辑", x: 1350, y: 440, delay: 20 },
  { text: "AI配音", x: 200, y: 780, delay: 24 },
  { text: "数字人", x: 1500, y: 740, delay: 28 },
  { text: "格式转换", x: 850, y: 120, delay: 18 },
  { text: "声音克隆", x: 680, y: 830, delay: 32 },
];

const Pill: React.FC<{
  text: string; x: number; y: number; delay: number;
}> = ({ text, x, y, delay }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [delay, delay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE,
  });
  const ty = interpolate(frame, [delay, delay + 24], [20, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE,
  });
  return (
    <div style={{
      position: "absolute", left: x, top: y,
      fontFamily: FONT_FAMILY, fontSize: 22, fontWeight: 500,
      color: COLORS.textOnDarkMuted,
      background: "rgba(255,255,255,0.08)",
      border: "1px solid rgba(255,255,255,0.12)",
      borderRadius: 100, padding: "10px 28px",
      opacity, transform: `translateY(${ty}px)`,
    }}>
      {text}
    </div>
  );
};

export const SceneOpening: React.FC = () => {
  const frame = useCurrentFrame();
  const mainText = "你的创作工具，散落各处？";
  const centerDelay = 70;
  const visible = typewriterCount(frame, mainText.length, centerDelay, 2);
  const isTyping = visible < mainText.length;

  const wrapOpacity = interpolate(frame, [centerDelay, centerDelay + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const wrapY = interpolate(frame, [centerDelay, centerDelay + 30], [20, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE,
  });

  return (
    <AbsoluteFill>
      <DarkBackground />
      {PILLS.map((p) => <Pill key={p.text} {...p} />)}
      <div style={{
        position: "absolute", width: 1920, top: 440,
        display: "flex", justifyContent: "center",
        opacity: wrapOpacity, transform: `translateY(${wrapY}px)`,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 64, fontWeight: 700,
          color: COLORS.textOnDark, textAlign: "center", lineHeight: 1.3,
        }}>
          {mainText.slice(0, visible)}
          <span style={{
            opacity: isTyping ? (frame % 10 < 5 ? 1 : 0) : 0,
            marginLeft: 2, color: COLORS.primary,
          }}>|</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
