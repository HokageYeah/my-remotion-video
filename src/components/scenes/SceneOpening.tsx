// ---------------------------------------------------------------------------
// 场景1: 问题场景 — 浮动粘土标签 + 打字机标题
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayFloatUp, fadeUp, typewriterCount } from "../../lib/animations";

const PILLS = [
  { text: "公众号搜索", color: COLORS.clay.blue },
  { text: "音频下载", color: COLORS.clay.green },
  { text: "视频解析", color: COLORS.clay.orange },
  { text: "音频剪辑", color: COLORS.clay.purple },
  { text: "AI配音", color: COLORS.clay.pink },
  { text: "数字人", color: COLORS.clay.yellow },
] as const;

const TITLE = "你的创作工具，散落各处？";
const SUBTITLE = "公众号、音频、视频、AI…… 每个工具都要单独找";

export const SceneOpening: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ background: COLORS.bgDark }}>
      {/* Floating clay pills */}
      {PILLS.map((pill, i) => {
        const delay = 8 + i * 10;
        const anim = clayFloatUp(frame, delay, 28);
        const floatY = i % 2 === 0
          ? interpolate(frame, [delay + 30, 180], [0, -6], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
            })
          : interpolate(frame, [delay + 30, 180], [0, 4], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });

        const cols = 3;
        const col = i % cols;
        const row = Math.floor(i / cols);
        const xBase = VIDEO.width / 2 - (cols * 220) / 2 + col * 220 + 40;
        const yBase = 220 + row * 100;

        return (
          <div
            key={pill.text}
            style={{
              position: "absolute",
              left: xBase,
              top: yBase,
              background: pill.color,
              border: COLORS.clayBorder,
              borderRadius: 24,
              boxShadow: COLORS.clayShadow,
              padding: "14px 28px",
              fontFamily: FONT_BODY,
              fontSize: 22,
              fontWeight: 600,
              color: COLORS.textPrimary,
              opacity: anim.opacity,
              transform: `${anim.transform} translateY(${floatY}px)`,
            }}
          >
            {pill.text}
          </div>
        );
      })}

      {/* Center heading — typewriter */}
      <div
        style={{
          position: "absolute",
          top: 480,
          width: VIDEO.width,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 72,
            fontWeight: 700,
            color: "#FFFFFF",
            textAlign: "center",
            lineHeight: 1.2,
          }}
        >
          {TITLE.slice(0, typewriterCount(frame, TITLE.length, 75, 1.5))}
          <span
            style={{
              opacity:
                typewriterCount(frame, TITLE.length, 75, 1.5) < TITLE.length
                  ? frame % 10 < 5 ? 1 : 0
                  : 0,
            }}
          >
            |
          </span>
        </div>

        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 28,
            color: "rgba(255,255,255,0.7)",
            marginTop: 24,
            ...fadeUp(frame, 130, 24),
          }}
        >
          {SUBTITLE}
        </div>
      </div>
    </AbsoluteFill>
  );
};
