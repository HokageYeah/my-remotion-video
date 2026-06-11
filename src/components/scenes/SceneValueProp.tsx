import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, Easing } from "remotion";
import { FONT_FAMILY } from "../../lib/theme";
import { GradientBackground } from "../shared/GradientBackground";

const EASE_OVERSHOOT = Easing.bezier(0.34, 1.56, 0.64, 1);

const MODULES = [
  { label: "公众号爬虫", icon: "🔍" },
  { label: "喜马拉雅", icon: "🎧" },
  { label: "QQ音乐", icon: "🎵" },
  { label: "抖音助手", icon: "🎬" },
  { label: "快手助手", icon: "📹" },
  { label: "音视频操作", icon: "🎞️" },
  { label: "AI数字人", icon: "🎭" },
  { label: "AI声音克隆", icon: "🎤" },
  { label: "AI视频制作", icon: "🎬" },
];

const STATS = [
  { value: "100+", label: "内容源" },
  { value: "AI", label: "驱动" },
  { value: "1", label: "个账号" },
];

export const SceneValueProp: React.FC = () => {
  const frame = useCurrentFrame();

  // Heading scale in
  const hDelay = 0;
  const hScale = interpolate(frame, [hDelay, hDelay + 30], [0.6, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OVERSHOOT,
  });
  const hOp = interpolate(frame, [hDelay, hDelay + 20], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  const gridStartDelay = 20;
  const waveStagger = 10;

  const statsDelay = 150;

  return (
    <AbsoluteFill>
      <GradientBackground />

      {/* Heading */}
      <div style={{
        position: "absolute", top: 70, width: 1920,
        display: "flex", justifyContent: "center",
        opacity: hOp, transform: `scale(${hScale})`,
      }}>
        <div style={{
          fontFamily: FONT_FAMILY, fontSize: 56, fontWeight: 700,
          color: "#ffffff", textAlign: "center",
        }}>
          9大模块，一站搞定
        </div>
      </div>

      {/* 3x3 grid */}
      <div style={{
        position: "absolute", left: "50%", top: 310,
        transform: "translate(-50%, -50%)",
        display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
        gap: 20,
      }}>
        {MODULES.map((mod, i) => {
          const row = Math.floor(i / 3);
          const col = i % 3;
          const delay = gridStartDelay + (row + col) * waveStagger;
          const cScale = interpolate(frame, [delay, delay + 18], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OVERSHOOT,
          });
          const cOp = interpolate(frame, [delay, delay + 14], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          return (
            <div key={mod.label} style={{
              width: 140, height: 100, borderRadius: 14,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.2)",
              display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center", gap: 8,
              opacity: cOp, transform: `scale(${cScale})`,
            }}>
              <div style={{ fontSize: 30 }}>{mod.icon}</div>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 14, fontWeight: 600,
                color: "#ffffff", textAlign: "center",
              }}>{mod.label}</div>
            </div>
          );
        })}
      </div>

      {/* Stats */}
      <div style={{
        position: "absolute", bottom: 80, width: 1920,
        display: "flex", justifyContent: "center", gap: 100,
      }}>
        {STATS.map((stat, i) => {
          const delay = statsDelay + i * 15;
          const sOp = interpolate(frame, [delay, delay + 20], [0, 1], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          const sY = interpolate(frame, [delay, delay + 20], [20, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
          });
          return (
            <div key={i} style={{
              display: "flex", alignItems: "baseline", gap: 8,
              opacity: sOp, transform: `translateY(${sY}px)`,
            }}>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 48,
                fontWeight: 700, color: "#fff",
              }}>{stat.value}</div>
              <div style={{
                fontFamily: FONT_FAMILY, fontSize: 22,
                color: "rgba(255,255,255,0.8)",
              }}>{stat.label}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
