import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS } from "../../lib/constants";
import { FONT_FAMILY } from "../../lib/theme";
import { LightBackground } from "../shared/LightBackground";
import { FeatureCallout } from "../shared/FeatureCallout";

const EASE_OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);

const MODULES = [
  { name: "公众号爬虫", desc: "搜索与采集", color: "#07C160", icon: "🔍" },
  { name: "喜马拉雅", desc: "有声资源下载", color: "#F36E21", icon: "🎧" },
  { name: "QQ音乐", desc: "搜索与播放", color: "#31C274", icon: "🎵" },
  { name: "抖音助手", desc: "视频链接解析", color: "#161823", icon: "🎬" },
  { name: "快手助手", desc: "短视频下载", color: "#FF6A00", icon: "📹" },
  { name: "音视频操作", desc: "编辑与转换", color: "#2B8BFF", icon: "🎞️" },
  { name: "AI数字人", desc: "虚拟形象", color: "#8B5CF6", icon: "🎭" },
  { name: "AI声音克隆", desc: "音色复刻", color: "#8B5CF6", icon: "🎤" },
  { name: "AI视频制作", desc: "图文成片", color: "#8B5CF6", icon: "🎬" },
];

const CARD_W = 180;
const CARD_H = 140;
const GAP = 28;
const GRID_W = 3 * CARD_W + 2 * GAP;

export const SceneModuleOverview: React.FC = () => {
  const frame = useCurrentFrame();

  const titleDelay = 0;
  const titleOp = interpolate(frame, [titleDelay, titleDelay + 24], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  const titleY = interpolate(frame, [titleDelay, titleDelay + 24], [24, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const gridLeft = (1920 - GRID_W) / 2;
  const gridTop = 280;

  return (
    <AbsoluteFill>
      <LightBackground />
      <div style={{
        position: "absolute", width: 1920, top: 180,
        display: "flex", justifyContent: "center",
        opacity: titleOp, transform: `translateY(${titleY}px)`,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 52, fontWeight: 700,
          color: COLORS.textPrimary, textAlign: "center",
        }}>
          一站式内容创作工具箱
        </div>
      </div>

      <div style={{
        position: "absolute", left: gridLeft, top: gridTop,
        display: "grid",
        gridTemplateColumns: `repeat(3, ${CARD_W}px)`,
        gap: GAP,
      }}>
        {MODULES.map((mod, i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const delay = (row + col) * 8 + 15;
          const cardScale = interpolate(frame, [delay, delay + 20], [0.8, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
            easing: EASE_OVERSHOOT,
          });
          const cardOp = interpolate(frame, [delay, delay + 15], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });

          const shimmerBase = 100 + (col * 30);
          const shimmerPhase = interpolate(frame, [shimmerBase, shimmerBase + 30], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const shimmer = shimmerPhase > 0 && shimmerPhase < 1
            ? 1 + Math.sin(shimmerPhase * Math.PI) * 0.04 : 1;

          return (
            <div key={mod.name} style={{
              width: CARD_W, height: CARD_H,
              borderRadius: 14, background: "#ffffff",
              border: `1px solid ${COLORS.clayBorder}`,
              boxShadow: COLORS.clayShadow,
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 8,
              opacity: cardOp,
              transform: `scale(${cardScale * shimmer})`,
            }}>
              <div style={{
                width: 48, height: 48, borderRadius: 12,
                background: `${mod.color}15`,
                display: "flex", alignItems: "center",
                justifyContent: "center", fontSize: 24,
              }}>
                {mod.icon}
              </div>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 16, fontWeight: 600,
                color: COLORS.textPrimary,
              }}>
                {mod.name}
              </div>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 13,
                color: COLORS.textSecondary,
              }}>
                {mod.desc}
              </div>
            </div>
          );
        })}
      </div>

      <FeatureCallout text="9大模块，覆盖内容创作全链路" delay={130} />
    </AbsoluteFill>
  );
};
