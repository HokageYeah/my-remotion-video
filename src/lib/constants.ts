// ---------------------------------------------------------------------------
// 全局常量 — 视频规格 / 场景时长 / 设计系统调色板与布局
// ---------------------------------------------------------------------------
// 注意：以下配色与时长为重建时的合理默认值（原文件缺失）。
// 如需调整品牌色或节奏，改这里即可全局生效。
// ---------------------------------------------------------------------------

/** 帧率（每秒帧数） */
export const FPS = 30;

/** 视频画布尺寸 —— 1920×1080 横屏（16:9），电脑/桌面端播放 */
export const VIDEO = {
  width: 1920,
  height: 1080,
} as const;

/** 场景转场重叠帧数 */
export const TRANSITION_DURATION = 15;

/** 各场景时长（帧数，30fps）——总时长 ≈ 49s */
export const SCENE_DURATIONS = {
  opening: 120, // 4.0s  问题引入
  logoReveal: 90, // 3.0s  Logo 揭示
  moduleOverview: 135, // 4.5s  模块总览
  wechat: 150, // 5.0s  微信公众号
  ximalaya: 150, // 5.0s  喜马拉雅
  qqmusic: 135, // 4.5s  QQ音乐
  douyinKuaishou: 165, // 5.5s  抖音+快手
  avOps: 135, // 4.5s  音视频操作
  aiProduction: 195, // 6.5s  AI制作（旗舰）
  aiAssistant: 150, // 5.0s  AI助手
  valueProp: 120, // 4.0s  价值主张
  closing: 105, // 3.5s  结尾
} as const;

/** 布局尺度 */
export const LAYOUT = {
  /** 卡片圆角 */
  cardBorderRadius: 20,
  /** 卡片内边距 */
  cardPadding: 24,
  /** 模块卡片宽度 */
  moduleCardSize: 220,
} as const;

/**
 * 调色板（Claymorphism 风格 + 柚子百宝箱品牌色）
 */
export const COLORS = {
  // 背景
  bgLight: "#F5F6F8",
  bgDark: "#0E1116",

  // 品牌主色（科技紫）
  primary: "#6366F1",
  primaryLight: "#A5B4FC",
  gradientPrimary: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",

  // 浅色背景上的文字
  textPrimary: "#1A1D24",
  textSecondary: "#5B6470",
  textMuted: "#9AA3AF",

  // 深色背景上的文字
  textOnDark: "#FFFFFF",
  textOnDarkMuted: "rgba(255, 255, 255, 0.65)",

  // 状态色
  success: "#22C55E",
  warning: "#F59E0B",

  // 各模块品牌色（接近官方色）
  wechat: "#07C160",
  ximalaya: "#F86442",
  qqmusic: "#31C27C",
  ai: "#7C3AED",

  // Claymorphism 边框与阴影
  clayBorder: "#E6E8EC",
  clayShadow:
    "0 8px 24px rgba(20, 23, 28, 0.10), 0 2px 6px rgba(20, 23, 28, 0.06)",
  clayShadowLg:
    "0 20px 48px rgba(20, 23, 28, 0.16), 0 6px 16px rgba(20, 23, 28, 0.10)",
} as const;
