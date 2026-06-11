import React from "react";
import "./index.css";
import { Composition } from "remotion";
import { YuzuPromo } from "./Composition";
import { FPS, SCENE_DURATIONS, TRANSITION_DURATION, VIDEO } from "./lib/constants";

// 12个场景总帧数 - 11个转场重叠帧
const TOTAL_DURATION =
  Object.values(SCENE_DURATIONS).reduce((sum, d) => sum + d, 0) -
  TRANSITION_DURATION * 11;

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="YuzuTreasureBox"
        component={YuzuPromo}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={VIDEO.width}
        height={VIDEO.height}
      />
    </>
  );
};
