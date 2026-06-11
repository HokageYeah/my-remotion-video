// ---------------------------------------------------------------------------
// 场景3: 模块总览 — 3x3 粘土卡片网格 + 波浪脉冲
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, VIDEO, LAYOUT } from "../../lib/constants";
import { FONT_HEADING, FONT_BODY } from "../../lib/theme";
import { clayPopIn, fadeUp } from "../../lib/animations";
import { ClayCard } from "../shared/ClayCard";

const MODULES = [
  { name: "公众号爬虫", desc: "搜索与采集", color: COLORS.clay.green, icon: "🔍" },
  { name: "喜马拉雅", desc: "有声资源下载", color: COLORS.clay.orange, icon: "🎧" },
  { name: "QQ音乐", desc: "搜索与播放", color: COLORS.clay.green, icon: "🎵" },
  { name: "抖音助手", desc: "视频链接解析", color: COLORS.clay.indigo, icon: "🎬" },
  { name: "快手助手", desc: "短视频下载", color: COLORS.clay.orange, icon: "📹" },
  { name: "音视频操作", desc: "编辑与转换", color: COLORS.clay.blue, icon: "🎞️" },
  { name: "AI数字人", desc: "虚拟形象", color: COLORS.clay.purple, icon: "🎭" },
  { name: "AI声音克隆", desc: "音色复刻", color: COLORS.clay.purple, icon: "🎤" },
  { name: "AI视频制作", desc: "图文成片", color: COLORS.clay.purple, icon: "🎬" },
] as const;

const CARD_W = 180;
const CARD_H = 140;
const GAP = 24;
const GRID_W = 3 * CARD_W + 2 * GAP;

export const SceneModuleOverview: React.FC = () => {
  const frame = useCurrentFrame();
  const titleAnim = fadeUp(frame, 0, 24);

  const gridLeft = (VIDEO.width - GRID_W) / 2;
  const gridTop = 260;

  return (
    <AbsoluteFill style={{ background: COLORS.bgLight }}>
      {/* Title */}
      <div
        style={{
          position: "absolute",
          top: 160,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          opacity: titleAnim.opacity,
          transform: titleAnim.transform,
        }}
      >
        <div
          style={{
            fontFamily: FONT_HEADING,
            fontSize: 52,
            fontWeight: 700,
            color: COLORS.textPrimary,
          }}
        >
          一站式内容创作工具箱
        </div>
      </div>

      {/* Grid */}
      <div
        style={{
          position: "absolute",
          left: gridLeft,
          top: gridTop,
          display: "grid",
          gridTemplateColumns: `repeat(3, ${CARD_W}px)`,
          gap: GAP,
        }}
      >
        {MODULES.map((mod, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const delay = (row + col) * 6 + 15;
          const anim = clayPopIn(frame, delay, 22);

          // Wave pulse after all visible
          const waveStart = 100;
          const waveDelay = waveStart + (row + col) * 4;
          const shimmer =
            frame >= waveDelay && frame < waveDelay + 12
              ? 1 + Math.sin(interpolate(frame, [waveDelay, waveDelay + 12], [0, Math.PI], {
                  extrapolateLeft: "clamp", extrapolateRight: "clamp",
                })) * 0.05
              : 1;

          return (
            <ClayCard
              key={mod.name}
              bgColor={COLORS.clay.white}
              shadow={COLORS.clayShadowSm}
              radius={LAYOUT.cardBorderRadiusSm}
              style={{
                width: CARD_W,
                height: CARD_H,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                opacity: anim.opacity,
                transform: `${anim.transform} scale(${shimmer})`,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: mod.color,
                  border: COLORS.clayBorder,
                  boxShadow: COLORS.clayShadowSm,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 26,
                }}
              >
                {mod.icon}
              </div>
              <div
                style={{
                  fontFamily: FONT_HEADING,
                  fontSize: 17,
                  fontWeight: 600,
                  color: COLORS.textPrimary,
                  textAlign: "center",
                }}
              >
                {mod.name}
              </div>
              <div
                style={{
                  fontFamily: FONT_BODY,
                  fontSize: 13,
                  color: COLORS.textSecondary,
                  textAlign: "center",
                }}
              >
                {mod.desc}
              </div>
            </ClayCard>
          );
        })}
      </div>

      {/* Bottom callout */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          width: VIDEO.width,
          display: "flex",
          justifyContent: "center",
          ...fadeUp(frame, 130, 24),
        }}
      >
        <div
          style={{
            fontFamily: FONT_BODY,
            fontSize: 32,
            fontWeight: 600,
            background: COLORS.gradientPrimary,
            color: "#ffffff",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          9大模块，覆盖内容创作全链路
        </div>
      </div>
    </AbsoluteFill>
  );
};
