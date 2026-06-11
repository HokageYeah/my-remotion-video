// ---------------------------------------------------------------------------
// 主编排 — TransitionSeries 串联 12 个场景（无侧边栏，全屏功能展示）
// ---------------------------------------------------------------------------

import React from "react";
import { AbsoluteFill, staticFile, interpolate } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio } from "@remotion/media";
import { SCENE_DURATIONS, TRANSITION_DURATION, FPS } from "./lib/constants";

import { SceneOpening } from "./components/scenes/SceneOpening";
import { SceneLogoReveal } from "./components/scenes/SceneLogoReveal";
import { SceneModuleOverview } from "./components/scenes/SceneModuleOverview";
import { SceneWeChat } from "./components/scenes/SceneWeChat";
import { SceneXimalaya } from "./components/scenes/SceneXimalaya";
import { SceneQQMusic } from "./components/scenes/SceneQQMusic";
import { SceneDouyinKuaishou } from "./components/scenes/SceneDouyinKuaishou";
import { SceneAVOps } from "./components/scenes/SceneAVOps";
import { SceneAIProduction } from "./components/scenes/SceneAIProduction";
import { SceneAIAssistant } from "./components/scenes/SceneAIAssistant";
import { SceneValueProp } from "./components/scenes/SceneValueProp";
import { SceneClosing } from "./components/scenes/SceneClosing";

const D = SCENE_DURATIONS;
const T = TRANSITION_DURATION;

// 计算总帧数（含转场重叠）
const TOTAL_FRAMES =
  Object.values(D).reduce((s, d) => s + d, 0) - T * 11;

export const YuzuPromo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* 背景音乐 — 淡入淡出 */}
      <Audio
        src={staticFile("柚子百宝箱.mp3")}
        volume={(f) =>
          interpolate(f, [0, FPS * 2, TOTAL_FRAMES - FPS * 3, TOTAL_FRAMES], [0, 0.35, 0.35, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        }
      />
      <TransitionSeries>
        {/* 1. 问题场景 */}
        <TransitionSeries.Sequence durationInFrames={D.opening}>
          <SceneOpening />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 2. Logo 揭示 */}
        <TransitionSeries.Sequence durationInFrames={D.logoReveal}>
          <SceneLogoReveal />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 3. 模块总览波浪 */}
        <TransitionSeries.Sequence durationInFrames={D.moduleOverview}>
          <SceneModuleOverview />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 4. 微信公众号爬虫 */}
        <TransitionSeries.Sequence durationInFrames={D.wechat}>
          <SceneWeChat />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 5. 喜马拉雅 */}
        <TransitionSeries.Sequence durationInFrames={D.ximalaya}>
          <SceneXimalaya />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 6. QQ音乐 */}
        <TransitionSeries.Sequence durationInFrames={D.qqmusic}>
          <SceneQQMusic />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 7. 抖音+快手 */}
        <TransitionSeries.Sequence durationInFrames={D.douyinKuaishou}>
          <SceneDouyinKuaishou />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 8. 音视频操作 */}
        <TransitionSeries.Sequence durationInFrames={D.avOps}>
          <SceneAVOps />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 9. AI制作（旗舰） */}
        <TransitionSeries.Sequence durationInFrames={D.aiProduction}>
          <SceneAIProduction />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 10. AI助手 */}
        <TransitionSeries.Sequence durationInFrames={D.aiAssistant}>
          <SceneAIAssistant />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 11. 价值主张 */}
        <TransitionSeries.Sequence durationInFrames={D.valueProp}>
          <SceneValueProp />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: T })} />

        {/* 12. 结尾 */}
        <TransitionSeries.Sequence durationInFrames={D.closing}>
          <SceneClosing />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
};
