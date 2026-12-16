import React, { useLayoutEffect, useRef } from "react";
import {
  Composition,
  registerRoot,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { paint } from "./paint.js";

export function Scene(props) {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  const ref = useRef(null);
  useLayoutEffect(() => {
    const c = ref.current.getContext("2d", { willReadFrequently: true });
    c.save();
    paint(c, frame / fps, props);
    c.restore();
  }, [frame, fps, props]);
  return <canvas width={width} height={height} ref={ref} />;
}
registerRoot(() => (
  <Composition
    id="Scene"
    component={Scene}
    width={1920}
    height={1080}
    durationInFrames={900}
    fps={30}
    defaultProps={{ title: "小克剪辑大挑战", model: "Opus 5.5" }}
  />
));
