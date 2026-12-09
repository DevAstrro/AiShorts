import React from "react";
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from "remotion";

type Scene = {start:number; end:number; age:string; place:string; fact:string; line:string; accent:string; kind:string};
const scenes:Scene[] = [
 {start:0,end:3,age:"",place:"",fact:"",line:"What if you were Isaac Newton?",accent:"#f4c76b",kind:"hook"},
 {start:3,end:6,age:"1 MINUTE",place:"WOOLSTHORPE, ENGLAND",fact:"BORN PREMATURE · 1642",line:"Born premature, and not expected to survive.",accent:"#dceaff",kind:"birth"},
 {start:6,end:9,age:"12",place:"A LONELY CHILDHOOD",fact:"BUILDS MINIATURE MACHINES",line:"Your mother leaves you in your grandmother’s care. You turn to invention.",accent:"#b9f2dc",kind:"child"},
 {start:9,end:14,age:"22",place:"THE GREAT PLAGUE",fact:"CAMBRIDGE CLOSES · 1665",line:"A plague shuts Cambridge. You return home and work in isolation.",accent:"#a9c5d6",kind:"plague"},
 {start:14,end:19,age:"23",place:"WOOLSTHORPE ORCHARD",fact:"THE FAMOUS FALLING APPLE",line:"An apple falling from a tree makes you question gravity.",accent:"#ffcf64",kind:"apple"},
 {start:19,end:23,age:"23",place:"OPTICS EXPERIMENT",fact:"INVESTIGATING HUMAN VISION",line:"You perform a daring experiment to understand how we see.",accent:"#f3a6d2",kind:"optics"},
 {start:23,end:28,age:"24",place:"A NEW MATHEMATICS",fact:"DEVELOPS FLUXIONS",line:"You develop calculus: mathematics powerful enough to describe change.",accent:"#f1c66c",kind:"calculus"},
 {start:28,end:33,age:"44",place:"PRINCIPIA MATHEMATICA",fact:"LAWS OF MOTION & GRAVITY",line:"You publish Principia, transforming the study of physics.",accent:"#f6d47a",kind:"principia"},
 {start:33,end:37,age:"50",place:"THE SECRET ALCHEMIST",fact:"DECADES OF ALCHEMY RESEARCH",line:"Away from public view, you spend decades studying alchemy.",accent:"#a8efb0",kind:"alchemy"},
 {start:37,end:41,age:"60",place:"ROYAL SOCIETY · 1703",fact:"A BITTER FEUD WITH ROBERT HOOKE",line:"You lead the Royal Society, after years of rivalry with Hooke.",accent:"#e8a0a8",kind:"society"},
 {start:41,end:44,age:"84",place:"KENSINGTON · 1727",fact:"A LIFE THAT CHANGED SCIENCE",line:"You die in Kensington. Your ideas outlive you.",accent:"#d9d9ef",kind:"ending"}
];

const palettes:Record<string,{sky:string;floor:string;glow:string}> = {
 hook:{sky:"#151522",floor:"#261b29",glow:"#f3c76a"},birth:{sky:"#283344",floor:"#46332b",glow:"#dceaff"},
 child:{sky:"#263a35",floor:"#46392f",glow:"#b9f2dc"},plague:{sky:"#25323b",floor:"#30363a",glow:"#9bb7c8"},
 apple:{sky:"#75a9b4",floor:"#426044",glow:"#ffcf64"},optics:{sky:"#101522",floor:"#1b2031",glow:"#f3a6d2"},
 calculus:{sky:"#2d2741",floor:"#49384c",glow:"#f1c66c"},principia:{sky:"#101a35",floor:"#252844",glow:"#f6d47a"},
 alchemy:{sky:"#1d2828",floor:"#382923",glow:"#a8efb0"},society:{sky:"#4a222c",floor:"#39232b",glow:"#e8a0a8"},
 ending:{sky:"#111b32",floor:"#292334",glow:"#d9d9ef"}
};

const BlockNewton:React.FC<{x?:number;y?:number;scale?:number;hair?:string;coat?:string;pose?:string}> = ({x=540,y=1060,scale=1,hair="#60473b",coat="#252c40",pose="stand"}) => (
 <g transform={`translate(${x} ${y}) scale(${scale})`}>
  {pose==="sit" && <><polygon points="-185,145 185,145 210,205 -205,205" fill="#5a4033"/><rect x="-175" y="195" width="22" height="250" fill="#3d302d"/><rect x="150" y="195" width="22" height="250" fill="#3d302d"/></>}
  <polygon points="-92,-30 -120,35 -105,205 -68,215 0,198 68,215 105,205 120,35 90,-30" fill={coat}/>
  <polygon points="-42,-5 -7,12 0,120 -28,150 -65,32" fill="#e4dfd3"/>
  <polygon points="42,-5 7,12 0,120 28,150 65,32" fill="#e4dfd3"/>
  <rect x="-116" y="30" width="38" height="130" rx="4" fill="#d5a77e"/>
  <rect x="78" y="30" width="38" height="130" rx="4" fill="#d5a77e"/>
  <rect x="-48" y="-158" width="96" height="124" fill="#d9a77d"/>
  <polygon points="-55,-165 -52,-215 -20,-244 40,-237 64,-200 54,-157 30,-185 -5,-174 -32,-190" fill={hair}/>
  <rect x="-33" y="-117" width="18" height="13" fill="#27212a"/><rect x="15" y="-117" width="18" height="13" fill="#27212a"/>
  <polygon points="-39,-135 -12,-143 -8,-135 -36,-128" fill={hair}/><polygon points="10,-135 39,-143 42,-135 13,-128" fill={hair}/>
  <polygon points="-12,-76 12,-76 7,-57 -7,-57" fill="#8f5c50"/>
  <polygon points="-110,205 -48,205 -45,248 -130,248" fill="#171c2a"/><polygon points="48,205 110,205 130,248 45,248" fill="#171c2a"/>
  {pose==="point" && <><path d="M95 35 L180 -20 L225 -70" stroke="#d5a77e" strokeWidth="26" fill="none" strokeLinecap="square"/><rect x="213" y="-86" width="48" height="24" fill="#d5a77e"/></>}
 </g>
);

const Backdrop:React.FC<{kind:string;progress:number}> = ({kind,progress}) => {
 const p=palettes[kind]||palettes.hook;
 const drift=interpolate(progress,[0,1],[0,-35]);
 return <g>
  <rect width="1080" height="1920" fill={p.sky}/>
  <path d="M0 1290 Q260 1210 540 1300 T1080 1270 V1920 H0Z" fill={p.floor}/>
  <path d="M0 1270 L1080 1270" stroke="#ffffff" strokeOpacity=".12" strokeWidth="5"/>
  {kind==="birth" && <><rect x="80" y="420" width="920" height="780" fill="#624633"/><rect x="690" y="500" width="230" height="300" fill="#9eb7c7"/><path d="M690 650H920 M805 500V800" stroke="#493d3b" strokeWidth="24"/><rect x="120" y="900" width="600" height="24" fill="#a07a53"/></>}
  {kind==="child" && <><rect x="100" y="390" width="880" height="800" fill="#344b40"/><rect x="120" y="1120" width="840" height="34" fill="#806044"/><path d="M170 1090 L170 780 L440 780 L440 1090 M200 800 L410 800" stroke="#a88962" strokeWidth="20" fill="none"/><g transform={`translate(0 ${drift})`} stroke="#d8f4ee" strokeWidth="5" fill="none" opacity=".8"><path d="M560 620H850V900H560Z M600 660L810 860 M810 660L600 860"/><circle cx="705" cy="760" r="110"/></g></>}
  {kind==="plague" && <><path d="M0 1000 L1080 820 V1370 L0 1450Z" fill="#5b6262" opacity=".35"/>{[0,1,2,3,4,5].map(i=><g key={i} transform={`translate(${i*210-50} 0)`} opacity=".7"><rect x="40" y="880" width="90" height="300" fill="#171e25"/><path d="M25 880L85 800L145 880" fill="#171e25"/></g>)}<rect x="780" y="650" width="210" height="440" fill="#59483d"/><path d="M780 650L885 570L990 650" fill="#59483d"/><path d="M810 700L960 1030 M960 700L810 1030" stroke="#a34e4e" strokeWidth="24"/></>}
  {kind==="apple" && <><circle cx="160" cy="500" r="280" fill="#416f46"/><circle cx="350" cy="430" r="300" fill="#4e804c"/><circle cx="850" cy="480" r="320" fill="#477647"/><path d="M270 380L270 1240 M270 520L80 700 M270 620L500 800" stroke="#59432d" strokeWidth="65" fill="none"/><path d="M550 480L590 1120" stroke="#62472d" strokeWidth="22"/><circle cx="580" cy={interpolate(progress,[0,1],[550,1110])} r="42" fill="#d84a3e"/><path d="M580 510L600 475" stroke="#4c7b43" strokeWidth="12"/></>}
  {kind==="optics" && <><rect x="0" y="460" width="1080" height="22" fill="#5b6470"/><path d="M0 700H1080" stroke="#ffffff" strokeOpacity=".1" strokeWidth="3"/><path d="M90 580 L620 580 L970 1040" stroke="#f8f3c7" strokeWidth="18" opacity=".75"/><polygon points="620,520 690,580 620,640 550,580" fill="#c5e9ff" fillOpacity=".35" stroke="#d7f2ff" strokeWidth="5"/><path d="M690 580L1040 380 M690 580L1040 580 M690 580L1040 780" strokeWidth="9" stroke="#f6a3db" opacity=".9"/></>}
  {kind==="calculus" && <><rect x="120" y="1080" width="840" height="38" fill="#78573e"/><path d="M180 1080L180 1360 M900 1080L900 1360" stroke="#4c392d" strokeWidth="30"/><g fill="#f1c66c" opacity=".75" fontSize="92" fontFamily="Georgia"><text x="140" y="520">∫</text><text x="730" y="680">dy/dx</text><text x="260" y="850">Σ</text><text x="690" y="980">∑</text></g></>}
  {kind==="principia" && <><circle cx="540" cy="780" r="125" fill="#f7d77d" opacity=".9"/><ellipse cx="540" cy="780" rx="390" ry="145" fill="none" stroke="#e8c56e" strokeWidth="9" transform="rotate(-22 540 780)"/><ellipse cx="540" cy="780" rx="300" ry="260" fill="none" stroke="#e8c56e" strokeWidth="7" transform="rotate(45 540 780)"/>{Array.from({length:80},(_,i)=><circle key={i} cx={(i*137)%1080} cy={(i*293)%1050+120} r="3" fill="#fff" opacity=".65"/>)}</>}
  {kind==="alchemy" && <><rect x="120" y="1060" width="840" height="38" fill="#65442f"/><path d="M460 900H620L680 1150H400Z" fill="#a8efb0" fillOpacity=".3" stroke="#b7efc2" strokeWidth="10"/><path d="M430 1120Q540 1050 650 1120" stroke="#5eec91" strokeWidth="18" fill="none"/><path d="M430 1200Q540 1100 650 1200" stroke="#ff8b43" strokeWidth="16" fill="none"/></>}
  {kind==="society" && <><rect x="70" y="340" width="940" height="890" fill="#713b3e"/>{[0,1,2,3].map(i=><g key={i}><rect x={130+i*220} y="470" width="160" height="280" fill="#a67b55"/><rect x={145+i*220} y="485" width="130" height="250" fill="#292735"/><circle cx={210+i*220} cy="575" r="48" fill="#c49a79"/><path d={`M165 ${650} Q210 610 255 650V710H165Z`} fill="#e1d7c9"/></g>)}<rect x="120" y="1170" width="840" height="25" fill="#d3b078"/></>}
  {kind==="ending" && <><rect x="110" y="420" width="860" height="900" fill="#252638"/><rect x="620" y="550" width="230" height="300" fill="#f5ca81" opacity=".8"/><path d="M620 700H850 M735 550V850" stroke="#40364a" strokeWidth="20"/><circle cx="540" cy="220" r="3" fill="#fff"/><circle cx="210" cy="300" r="4" fill="#fff"/><circle cx="910" cy="250" r="3" fill="#fff"/></>}
  {kind==="hook" && <><circle cx="540" cy="760" r="260" fill="none" stroke="#d4a54e" strokeWidth="5" opacity=".8"/><ellipse cx="540" cy="760" rx="380" ry="120" fill="none" stroke="#f0d18a" strokeWidth="4" transform="rotate(38 540 760)"/><circle cx="540" cy="760" r="70" fill="#c83e34"/><path d="M0 0L1080 1920 M1080 0L0 1920" stroke="#fff" strokeOpacity=".025" strokeWidth="3"/></>}
 </g>;
};

const SceneArt:React.FC<{kind:string;progress:number}> = ({kind,progress}) => {
 const bob=Math.sin(progress*Math.PI*2)*12;
 const isOld=kind==="society"||kind==="ending"||kind==="alchemy";
 const hair=isOld?(kind==="society"?"#e4dfd5":"#d7d4cf"):(kind==="child"?"#684b3c":"#60473b");
 return <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{position:"absolute",inset:0}}>
  <Backdrop kind={kind} progress={progress}/>
  {kind==="hook" && <g transform={`translate(0 ${bob})`}><BlockNewton x={540} y={1110} scale={1.15}/><circle cx="540" cy="730" r="95" fill="#c83e34" stroke="#f2ca75" strokeWidth="8"/></g>}
  {kind==="birth" && <><rect x="310" y="1060" width="460" height="70" fill="#8b6a4e"/><rect x="470" y="970" width="130" height="100" rx="18" fill="#c7d0d4"/><path d="M480 1000Q535 940 590 1000V1080H480Z" fill="#e6e1d9"/><circle cx="535" cy="965" r="42" fill="#d5a77e"/><BlockNewton x={250} y={1000} scale={0.8} hair="#59463b"/><BlockNewton x={850} y={1000} scale={0.8} hair="#59463b"/></>}
  {kind==="child" && <><BlockNewton x={540} y={1100} scale={0.88} pose="sit" hair={hair}/><rect x="300" y="1200" width="480" height="30" fill="#8d6848"/><path d="M370 1190L370 1010L700 1010L700 1190" stroke="#c3e6d7" strokeWidth="5" fill="none" opacity=".6"/></>}
  {kind==="plague" && <><BlockNewton x={540} y={1130} scale={1.05} hair={hair}/><rect x="0" y="1340" width="1080" height="580" fill="#111820" opacity=".18"/><g fill="#d5e3e7" opacity=".22">{Array.from({length:25},(_,i)=><circle key={i} cx={(i*179)%1080} cy={(i*271)%1000+400} r={12+(i%4)*6}/>)}</g></>}
  {kind==="apple" && <><BlockNewton x={760} y={1080} scale={1.05} pose="point" hair={hair}/><path d="M580 600Q630 760 620 970" stroke="#fff3b0" strokeWidth="6" strokeDasharray="16 18" fill="none"/><path d="M620 970L590 930 M620 970L650 930" stroke="#fff3b0" strokeWidth="6" fill="none"/></>}
  {kind==="optics" && <><BlockNewton x={540} y={1110} scale={1.05} hair={hair}/><circle cx="580" cy="900" r="150" fill="none" stroke="#f4a5d4" strokeWidth="7" opacity=".8"/><circle cx="580" cy="900" r="95" fill="none" stroke="#b9d7ff" strokeWidth="6" opacity=".7"/><path d="M80 750L530 900L980 650" stroke="#fff" strokeWidth="10" opacity=".85" fill="none"/></>}
  {kind==="calculus" && <><BlockNewton x={540} y={1120} scale={1.12} hair={hair}/><g fill="#f6d78a" fontFamily="Georgia" fontSize="92" opacity=".9"><text x="80" y="680">∫</text><text x="760" y="600">dy/dx</text><text x="170" y="900">x²</text><text x="800" y="960">Σ</text></g></>}
  {kind==="principia" && <><BlockNewton x={540} y={1100} scale={1.08} hair={hair}/><rect x="250" y="1320" width="580" height="150" fill="#533c30" stroke="#c59b5b" strokeWidth="8"/><rect x="285" y="1340" width="510" height="110" fill="#6c4c36"/><text x="540" y="1410" fontSize="48" textAnchor="middle" fill="#f3d38a" fontFamily="Georgia">PRINCIPIA</text></>}
  {kind==="alchemy" && <><BlockNewton x={540} y={1080} scale={1.02} hair={hair}/><circle cx="540" cy="950" r="220" fill="none" stroke="#a8efb0" strokeWidth="5" strokeDasharray="14 12" opacity=".8"/><text x="540" y="960" textAnchor="middle" fontSize="58" fill="#b4f2bd" fontFamily="Georgia">LEAD → GOLD</text></>}
  {kind==="society" && <><BlockNewton x={540} y={1100} scale={1.1} hair="#e7e0d4"/><path d="M210 500L870 500" stroke="#e7c48a" strokeWidth="8"/><text x="540" y="450" textAnchor="middle" fontSize="44" fill="#f2d9b0" letterSpacing="8">ROYAL SOCIETY</text></>}
  {kind==="ending" && <><BlockNewton x={540} y={1120} scale={1.04} hair="#e2e0dc" pose="sit"/><rect x="700" y="1300" width="30" height="120" fill="#e7b76e"/><path d="M715 1290Q680 1250 715 1200Q750 1250 715 1290" fill="#ffc66b"/></>}
 </svg>;
};

const HUD:React.FC<{scene:Scene}> = ({scene}) => scene.kind==="hook" ? null : (
 <div style={{position:"absolute",top:145,left:82,color:"#fff",textShadow:"0 3px 18px #000",fontFamily:"Arial,sans-serif",zIndex:5}}>
  <div style={{fontSize:22,letterSpacing:7,opacity:.72,fontWeight:700}}>AGE</div>
  <div style={{fontFamily:"Georgia,serif",fontSize:88,lineHeight:1.05,color:"#f4ead8"}}>{scene.age}</div>
  <div style={{fontSize:24,fontWeight:800,letterSpacing:2,marginTop:12}}>{scene.place}</div>
  <div style={{fontSize:17,letterSpacing:2,marginTop:13,color:"#d8e4f5"}}><span style={{color:"#66caff"}}>●</span> {scene.fact}</div>
 </div>
);

const Caption:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
 const opacity=interpolate(progress,[0,.12,.82,1],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 return <div style={{position:"absolute",top:"34%",left:72,right:72,textAlign:"center",fontFamily:"Georgia,serif",fontSize:54,lineHeight:1.18,color:"#fff",textShadow:"0 4px 22px rgba(0,0,0,.85)",opacity,zIndex:6,fontWeight:500}}>
  {scene.line}
 </div>;
};

export const Newton:React.FC = () => {
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:"#111522",overflow:"hidden"}}>
  {scenes.map((scene,i)=><Sequence key={scene.kind} from={scene.start*30} durationInFrames={(scene.end-scene.start)*30}>
   <SceneFrame scene={scene} index={i}/>
  </Sequence>)}
  <Audio src={staticFile("ambient.wav")} volume={0.9}/>
  <Audio src={staticFile("sfx.wav")} volume={0.65}/>
 </AbsoluteFill>;
};

const SceneFrame:React.FC<{scene:Scene;index:number}> = ({scene,index}) => {
 const f=useCurrentFrame();
 const duration=(scene.end-scene.start)*30;
 const progress=f/Math.max(1,duration);
 const zoom=interpolate(progress,[0,1],[1.02,1.12]);
 const pan=interpolate(progress,[0,1],[index%2===0?12:-12,index%2===0?-14:14]);
 const flash=scene.kind==="hook" ? interpolate(f,[0,8,18,40,60],[0,.9,0,0,0],{extrapolateRight:"clamp"}) : 0;
 return <AbsoluteFill>
  <div style={{position:"absolute",inset:-35,transform:`translateX(${pan}px) scale(${zoom})`,transformOrigin:"50% 48%"}}>
   <SceneArt kind={scene.kind} progress={progress}/>
  </div>
  <div style={{position:"absolute",inset:0,background:`radial-gradient(ellipse at 50% 45%, transparent 35%, rgba(0,0,0,.4) 100%)`}}/>
  {scene.kind==="hook" && <div style={{position:"absolute",inset:0,background:"white",opacity:flash,pointerEvents:"none"}}/>}
  {scene.kind==="hook" && <div style={{position:"absolute",top:"18%",left:60,right:60,textAlign:"center",fontFamily:"Georgia,serif",fontSize:78,color:"#fff3c4",textShadow:"0 0 28px #ffb63e,0 0 65px #9b73ff",zIndex:7}}>{scene.line}</div>}
  <HUD scene={scene}/>
  {scene.kind!=="hook" && <Caption scene={scene} progress={progress}/>}
  <div style={{position:"absolute",bottom:54,left:70,right:70,height:5,background:"rgba(255,255,255,.18)",zIndex:8}}>
   <div style={{height:"100%",width:`${progress*100}%`,background:scene.accent,boxShadow:`0 0 16px ${scene.accent}`}}/>
  </div>
 </AbsoluteFill>;
};
