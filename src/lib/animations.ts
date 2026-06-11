// ---------------------------------------------------------------------------
// 动画辅助函数 —— 基于 interpolate + clamp，返回可 spread 进 style 的对象或数值
// ---------------------------------------------------------------------------
// 约定：frame = useCurrentFrame()，所有动画在 [delay, delay + duration] 区间内播放，
// 区间外钳制（入场前不可见、入场后保持终态）。
// ---------------------------------------------------------------------------

import { interpolate, Easing } from "remotion";
import type { CSSProperties } from "react";

const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** 出场缓动（ease-out，先快后慢） */
const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

/**
 * 上移淡入 —— translateY(24→0) + opacity(0→1)
 * 用法：style={{ ...fadeUp(frame, delay, 24) }}
 */
export const fadeUp = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  const ty = interpolate(frame, [delay, delay + duration], [24, 0], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  return { opacity, transform: `translateY(${ty}px)` };
};

/** 纯淡入 —— opacity(0→1) */
export const fadeIn = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  return { opacity };
};

/** 缩放淡入 —— scale(0.8→1) + opacity(0→1) */
export const scaleIn = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  const s = interpolate(frame, [delay, delay + duration], [0.8, 1], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  return { opacity, transform: `scale(${s})` };
};

/** 从左侧滑入 —— translateX(-40→0) + opacity(0→1) */
export const slideFromLeft = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  const tx = interpolate(frame, [delay, delay + duration], [-40, 0], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  return { opacity, transform: `translateX(${tx}px)` };
};

/** 从右侧滑入 —— translateX(40→0) + opacity(0→1) */
export const slideFromRight = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  const tx = interpolate(frame, [delay, delay + duration], [40, 0], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  return { opacity, transform: `translateX(${tx}px)` };
};

/** 从底部滑入 —— translateY(40→0) + opacity(0→1) */
export const slideFromBottom = (
  frame: number,
  delay: number,
  duration: number,
): CSSProperties => {
  const opacity = interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
  const ty = interpolate(frame, [delay, delay + duration], [40, 0], {
    ...CLAMP,
    easing: EASE_OUT,
  });
  return { opacity, transform: `translateY(${ty}px)` };
};

/**
 * 打字机进度 —— 返回当前应显示的字符数（整数）
 * 用法：const n = typewriterCount(frame, text.length, delay, charsPerFrame);
 *       text.slice(0, n)
 */
export const typewriterCount = (
  frame: number,
  totalChars: number,
  delay: number,
  charsPerFrame: number,
): number => {
  const raw = Math.floor((frame - delay) * charsPerFrame);
  return Math.max(0, Math.min(totalChars, raw));
};

/**
 * 进度揭示 —— 返回 0→1 的进度值（用于进度条/进度环）
 * 用法：const p = progressReveal(frame, delay, duration);
 */
export const progressReveal = (
  frame: number,
  delay: number,
  duration: number,
): number => interpolate(frame, [delay, delay + duration], [0, 1], CLAMP);
