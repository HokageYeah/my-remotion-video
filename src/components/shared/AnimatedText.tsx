// ---------------------------------------------------------------------------
// 可配置入场动画的文字组件
// ---------------------------------------------------------------------------

import React from "react";
import { useCurrentFrame } from "remotion";
import { FONT_FAMILY } from "../../lib/theme";
import {
  fadeUp,
  fadeIn,
  scaleIn,
  popIn,
  slideFromLeft,
  slideFromRight,
} from "../../lib/animations";

type AnimationType =
  | "fadeUp"
  | "fadeIn"
  | "scaleIn"
  | "popIn"
  | "slideLeft"
  | "slideRight";

interface AnimatedTextProps {
  text: string;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

const animationMap: Record<
  AnimationType,
  (frame: number, delay: number, duration: number) => React.CSSProperties
> = {
  fadeUp,
  fadeIn: (f, d, dur) => fadeIn(f, d, dur),
  scaleIn,
  popIn,
  slideLeft: slideFromLeft,
  slideRight: slideFromRight,
};

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  animation = "fadeUp",
  delay = 0,
  duration = 24,
  style,
}) => {
  const frame = useCurrentFrame();
  const animStyle = animationMap[animation](frame, delay, duration);

  return (
    <div
      style={{
        fontFamily: FONT_FAMILY,
        ...animStyle,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
