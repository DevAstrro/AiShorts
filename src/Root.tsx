import React from "react";
import { Composition } from "remotion";
import { OfferTimer } from "./OfferTimer";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="OfferTimer"
    component={OfferTimer}
    durationInFrames={900}
    fps={30}
    width={1080}
    height={1920}
  />
);
