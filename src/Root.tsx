import React from "react";
import {Composition} from "remotion";
import {GalleryFacts} from "./GalleryFacts";
import {OfferTimer} from "./OfferTimer";
export const RemotionRoot:React.FC=()=>(
 <>
  <Composition id="OfferTimer" component={OfferTimer} durationInFrames={900} fps={30} width={1080} height={1920}/>
  <Composition id="GalleryFacts" component={GalleryFacts} durationInFrames={1350} fps={30} width={1080} height={1920}/>
 </>
);
