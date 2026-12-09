import React from "react";
import {Composition} from "remotion";
import {Newton} from "./Newton";

export const RemotionRoot:React.FC=()=>(
  <Composition
    id="Newton"
    component={Newton}
    durationInFrames={1650}
    fps={30}
    width={1080}
    height={1920}
  />
);
