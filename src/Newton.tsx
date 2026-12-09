import React from "react";
import {
  AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame,
} from "remotion";

type Scene = {
  start:number; end:number; age:string; place:string; fact:string; line:string;
  accent:string; kind:string; pose:string; old?:boolean;
};

const scenes:Scene[] = [
  {start:0,end:2,age:"",place:"",fact:"",line:"What if you were Isaac Newton?",accent:"#f4c76b",kind:"hook",pose:"look"},
  {start:2,end:5,age:"1 MINUTE",place:"WOOLSTHORPE, ENGLAND",fact:"PREMATURE · 1642",line:"Born early and so small, few expected you to survive.",accent:"#dceaff",kind:"birth",pose:"stand"},
  {start:5,end:8,age:"12",place:"GRANTHAM SCHOOL",fact:"BUILDS MINIATURE MACHINES",line:"You build tiny machines, windmills and clever clocks.",accent:"#b9f2dc",kind:"school",pose:"work"},
  {start:8,end:11,age:"18",place:"TRINITY COLLEGE, CAMBRIDGE",fact:"ARRIVES IN 1661",line:"You enter Cambridge, ready to challenge old ideas.",accent:"#d6c9ff",kind:"cambridge",pose:"walk"},
  {start:11,end:14,age:"22",place:"THE GREAT PLAGUE",fact:"CAMBRIDGE CLOSES · 1665",line:"The plague sends you home as Cambridge shuts its doors.",accent:"#a9c5d6",kind:"plague",pose:"walk"},
  {start:14,end:17,age:"22",place:"WOOLSTHORPE MANOR",fact:"YEARS OF PRIVATE STUDY",line:"Away from university, you study motion, light and mathematics.",accent:"#c4d2e3",kind:"study",pose:"write"},
  {start:17,end:20,age:"23",place:"WOOLSTHORPE ORCHARD",fact:"THE FAMOUS APPLE STORY",line:"A falling apple inspires one enormous question: why does everything fall?",accent:"#ffcf64",kind:"apple",pose:"look"},
  {start:20,end:23,age:"23",place:"FROM EARTH TO THE MOON",fact:"ONE FORCE, MANY WORLDS",line:"Could the same force pull an apple down and hold the Moon in orbit?",accent:"#f3d58b",kind:"gravity",pose:"point"},
  {start:23,end:26,age:"23",place:"THE DARKENED ROOM",fact:"EXPERIMENTS IN VISION",line:"You investigate how light enters the eye and creates vision.",accent:"#f3a6d2",kind:"optics",pose:"hold"},
  {start:26,end:29,age:"23",place:"THE PRISM EXPERIMENT",fact:"WHITE LIGHT CONTAINS COLOURS",line:"A prism reveals that white light is made of many colours.",accent:"#a8d9ff",kind:"prism",pose:"hold"},
  {start:29,end:32,age:"24",place:"A NEW MATHEMATICS",fact:"DEVELOPS THE METHOD OF FLUXIONS",line:"You develop a new mathematics for describing change: calculus.",accent:"#f1c66c",kind:"calculus",pose:"write"},
  {start:32,end:36,age:"44",place:"PRINCIPIA · 1687",fact:"LAWS OF MOTION & GRAVITY",line:"Your book connects the movement of falling objects and planets.",accent:"#f6d47a",kind:"principia",pose:"present"},
  {start:36,end:39,age:"50",place:"THE PRIVATE LABORATORY",fact:"DECADES OF ALCHEMY RESEARCH",line:"Away from public view, you devote years to the study of alchemy.",accent:"#a8efb0",kind:"alchemy",pose:"hold",old:true},
  {start:39,end:42,age:"53",place:"THE ROYAL MINT · 1696",fact:"WARDEN, THEN MASTER",line:"You take charge of England's coinage and fight counterfeiting.",accent:"#f4d39a",kind:"mint",pose:"present",old:true},
  {start:42,end:46,age:"60",place:"ROYAL SOCIETY · 1703",fact:"PRESIDENT FOR 24 YEARS",line:"You become president, after years of fierce scientific disputes.",accent:"#e8a0a8",kind:"society",pose:"present",old:true},
  {start:46,end:50,age:"84",place:"KENSINGTON · 1727",fact:"A SCIENTIFIC LEGACY",line:"You die in Kensington. Your laws reshape our view of the universe.",accent:"#d9d9ef",kind:"ending",pose:"sit",old:true},
];

const palettes:Record<string,{top:string;bottom:string;floor:string;light:string}> = {
  hook:{top:"#111522",bottom:"#33213a",floor:"#241b24",light:"#f4c76b"},
  birth:{top:"#23334a",bottom:"#60483b",floor:"#4a352d",light:"#dceaff"},
  school:{top:"#1f3b35",bottom:"#53634c",floor:"#5a4232",light:"#b9f2dc"},
  cambridge:{top:"#26344e",bottom:"#66536a",floor:"#3e3542",light:"#d6c9ff"},
  plague:{top:"#202d3b",bottom:"#3d4a51",floor:"#343b3d",light:"#a9c5d6"},
  study:{top:"#172b28",bottom:"#4b3b32",floor:"#2c2424",light:"#c4d2e3"},
  apple:{top:"#7caeb4",bottom:"#477e57",floor:"#416242",light:"#ffcf64"},
  gravity:{top:"#111b35",bottom:"#253968",floor:"#151d35",light:"#f3d58b"},
  optics:{top:"#0d1524",bottom:"#273247",floor:"#171f2e",light:"#f3a6d2"},
  prism:{top:"#15253a",bottom:"#344a69",floor:"#1d2739",light:"#a8d9ff"},
  calculus:{top:"#28213e",bottom:"#63506d",floor:"#493547",light:"#f1c66c"},
  principia:{top:"#111a35",bottom:"#333f69",floor:"#202743",light:"#f6d47a"},
  alchemy:{top:"#192723",bottom:"#4c3628",floor:"#302522",light:"#a8efb0"},
  mint:{top:"#283b48",bottom:"#826347",floor:"#4a382e",light:"#f4d39a"},
  society:{top:"#4a222e",bottom:"#80514d",floor:"#493039",light:"#e8a0a8"},
  ending:{top:"#101b33",bottom:"#31334d",floor:"#252438",light:"#d9d9ef"},
};

const Defs:React.FC<{scene:Scene}> = ({scene}) => {
  const p=palettes[scene.kind]||palettes.hook;
  return <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={p.top}/><stop offset="100%" stopColor={p.bottom}/>
    </linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor={p.floor}/><stop offset="100%" stopColor="#11131c"/>
    </linearGradient>
    <linearGradient id="coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#46536b"/><stop offset="100%" stopColor="#151c2d"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stopColor="#f0c39b"/><stop offset="100%" stopColor="#b87962"/>
    </linearGradient>
    <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#fff0b2"/><stop offset="50%" stopColor="#e6b755"/><stop offset="100%" stopColor="#94602c"/>
    </linearGradient>
    <linearGradient id="rainbow" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#fa6e7d"/><stop offset="18%" stopColor="#ffb65f"/>
      <stop offset="36%" stopColor="#f5e777"/><stop offset="54%" stopColor="#7be4a6"/>
      <stop offset="72%" stopColor="#76bafa"/><stop offset="100%" stopColor="#bd8aff"/>
    </linearGradient>
    <radialGradient id="spot">
      <stop offset="0%" stopColor={scene.accent} stopOpacity=".6"/>
      <stop offset="100%" stopColor={scene.accent} stopOpacity="0"/>
    </radialGradient>
    <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="15" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
      <feGaussianBlur in="SourceAlpha" stdDeviation="18" result="blur"/>
      <feOffset dy="16" result="offset"/>
      <feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer>
      <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>;
};

const Background:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
  const kind=scene.kind;
  const drift=progress*55;
  const wall=kind==="apple"||kind==="gravity";
  return <g>
    <rect width="1080" height="1920" fill="url(#sky)"/>
    <circle cx="780" cy="520" r="390" fill="url(#spot)" opacity=".5"/>
    <path d="M0 1290 Q270 1210 540 1280 T1080 1255 V1920 H0Z" fill="url(#floor)"/>
    <path d="M0 1290 L1080 1255" stroke="#fff" strokeOpacity=".18" strokeWidth="4"/>
    {![ "apple","gravity","hook"].includes(kind) && <g opacity=".16" stroke="#fff" strokeWidth="3" fill="none">
      <path d="M0 330 H1080 M0 690 H1080 M0 1050 H1080"/>
      <path d="M90 250 V1260 M360 250 V1260 M720 250 V1260 M990 250 V1260"/>
    </g>}
    <g opacity=".18" stroke="#d8c5a5" strokeWidth="5">
      {Array.from({length:9},(_,i)=><path key={i} d={"M"+(i*140-350)+" 1920 L540 1280"}/>)}
    </g>
    {kind==="hook" && <g>
      <rect x="60" y="250" width="960" height="950" fill="#201d2a" stroke="#765a46" strokeWidth="22"/>
      {[0,1,2,3].map(i=><g key={i}><rect x={100+i*225} y="330" width="175" height="710" fill="#302633" stroke="#765a46" strokeWidth="12"/><path d={"M"+(115+i*225)+" 540 H260 M"+(115+i*225)+" 770 H260"} stroke="#a07a55" strokeWidth="12"/></g>)}
      <path d="M0 500 L1080 980" stroke="#fff4be" strokeOpacity=".08" strokeWidth="260"/>
      <g transform={"rotate("+(progress*55)+" 540 770)"} fill="none" stroke="#e6b85c" strokeWidth="6" opacity=".8">
        <ellipse cx="540" cy="770" rx="410" ry="130"/><ellipse cx="540" cy="770" rx="410" ry="130" transform="rotate(60 540 770)"/>
      </g>
    </g>}
    {kind==="birth" && <g>
      <rect x="90" y="260" width="900" height="930" fill="#654734" stroke="#332b2b" strokeWidth="28"/>
      <rect x="680" y="390" width="240" height="380" fill="#91a9c1"/>
      <path d="M800 390 V770 M680 580 H920" stroke="#433b3a" strokeWidth="22"/>
      <path d="M690 390 L920 770 M920 390 L690 770" stroke="#d5e8ef" strokeOpacity=".12" strokeWidth="9"/>
      <rect x="120" y="1050" width="840" height="36" fill="#9c744d"/>
      <ellipse cx="540" cy="1160" rx="420" ry="100" fill="#1a1519" opacity=".28"/>
      <path d="M130 1140 Q540 940 950 1140" fill="none" stroke="#b17c56" strokeWidth="44"/>
    </g>}
    {kind==="school" && <g>
      <rect x="100" y="260" width="880" height="940" fill="#345047" stroke="#1d2f2e" strokeWidth="20"/>
      <rect x="175" y="390" width="730" height="110" fill="#523a2e"/>
      <path d="M190 500 V1040 M890 500 V1040" stroke="#7b5b43" strokeWidth="24"/>
      <rect x="170" y="1070" width="740" height="44" fill="#9b7049"/>
      <path d="M220 1100 V1340 M860 1100 V1340" stroke="#4c362a" strokeWidth="28"/>
      <g transform={"translate("+(690+Math.sin(progress*6)*8)+" 760)"} stroke="#d7e9d8" fill="none" strokeWidth="8" opacity=".85">
        <circle r="95"/><circle r="24"/><path d="M0 -95 V95 M-95 0 H95 M-70 -70L70 70 M70 -70L-70 70"/>
      </g>
    </g>}
    {kind==="cambridge" && <g>
      <path d="M70 1000 V590 Q70 370 260 370 Q450 370 450 590 V1000 M630 1000 V590 Q630 370 820 370 Q1010 370 1010 590 V1000" fill="#5e586c" stroke="#d1b99a" strokeOpacity=".4" strokeWidth="24"/>
      <rect x="0" y="1000" width="1080" height="200" fill="#4a4050"/>
      <path d="M540 280 L540 900 M500 350 L580 350" stroke="#d6c8b9" strokeWidth="12"/>
      <circle cx="540" cy="520" r="110" fill="#343146" stroke="#cbb99b" strokeWidth="15"/>
      <path d="M0 1180 L1080 1180" stroke="#d7c2a6" strokeWidth="10"/>
    </g>}
    {kind==="plague" && <g>
      <rect x="80" y="330" width="920" height="880" fill="#414c51"/>
      {[0,1,2,3].map(i=><g key={i}><rect x={125+i*215} y="500" width="165" height="560" fill="#222b32"/><path d={"M"+(135+i*215)+" 510 L280 1040 M280 510 L135 1040"} stroke="#6a5b54" strokeWidth="10"/></g>)}
      <rect x="775" y="650" width="210" height="440" fill="#60473a"/>
      <path d="M775 650 L880 560 L985 650" fill="#60473a"/>
      <path d="M810 700 L950 1030 M950 700 L810 1030" stroke="#ad4d51" strokeWidth="28"/>
      <g fill="#c0cbd0" opacity=".18">{Array.from({length:18},(_,i)=><circle key={i} cx={(i*181+drift*2)%1100} cy={720+(i*71)%600} r={22+(i%3)*14}/>)}</g>
    </g>}
    {kind==="study" && <g>
      <rect x="120" y="280" width="840" height="920" fill="#293b36" stroke="#151f20" strokeWidth="28"/>
      <rect x="180" y="380" width="720" height="460" fill="#171f22"/>
      <path d="M210 800 L870 800" stroke="#8c704f" strokeWidth="18"/>
      <rect x="120" y="1120" width="840" height="44" fill="#79583e"/>
      <path d="M185 1160 V1420 M900 1160 V1420" stroke="#4d392c" strokeWidth="32"/>
      <circle cx="815" cy="460" r="170" fill="#f5d998" opacity=".12"/>
      <path d="M815 300 V620 M650 460 H980" stroke="#e8d2a5" strokeWidth="8" opacity=".35"/>
    </g>}
    {kind==="apple" && <g>
      <path d="M150 1280 Q180 800 260 350 M260 690 Q100 530 40 470 M245 800 Q450 570 600 530" fill="none" stroke="#60432d" strokeWidth="85"/>
      <path d="M260 580 Q120 270 360 300 Q560 230 580 500 Q560 750 320 730 Q160 750 260 580Z" fill="#427849"/>
      <path d="M690 610 Q600 300 820 310 Q1040 300 1030 560 Q1000 820 760 790Z" fill="#3a6c46"/>
      {Array.from({length:28},(_,i)=><circle key={i} cx={(i*139)%1080} cy={300+(i*73)%530} r={18+(i%4)*8} fill={i%2?"#5c9658":"#4e8750"}/>)}
      <path d="M0 1250 Q540 1130 1080 1250" fill="none" stroke="#9ac56d" strokeWidth="28" opacity=".2"/>
    </g>}
    {kind==="gravity" && <g>
      <circle cx="540" cy="830" r="250" fill="#234c62" stroke="#95c7d4" strokeWidth="12"/>
      <path d="M390 700 Q480 560 590 660 Q750 720 690 870 Q610 1030 440 970 Q320 900 390 700Z" fill="#4a875e"/>
      <path d="M210 800 Q540 310 870 800" fill="none" stroke="#f3d58b" strokeWidth="5" strokeDasharray="16 18"/>
      <ellipse cx="540" cy="820" rx="410" ry="165" fill="none" stroke="#e7d6a1" strokeWidth="5" transform="rotate(-20 540 820)"/>
      <circle cx={540+390*Math.cos(progress*6.28)} cy={820+155*Math.sin(progress*6.28)} r="64" fill="#d5d1c8" stroke="#fff" strokeWidth="5"/>
      <circle cx="540" cy="820" r="310" fill="none" stroke="#f1d58a" strokeOpacity=".15" strokeWidth="28"/>
    </g>}
    {kind==="optics" && <g>
      <rect x="120" y="270" width="840" height="920" fill="#141c2a" stroke="#4a5260" strokeWidth="16"/>
      <rect x="170" y="450" width="55" height="440" fill="#050a12"/>
      <path d="M225 660 L610 660" stroke="#fff4c1" strokeWidth="22" opacity=".72" filter="url(#softGlow)"/>
      <circle cx="620" cy="660" r="18" fill="#fff" filter="url(#softGlow)"/>
      <path d="M225 660 L610 660 L920 1010" stroke="#fff5d0" strokeWidth="8" opacity=".65" fill="none"/>
    </g>}
    {kind==="prism" && <g>
      <rect x="130" y="300" width="820" height="840" fill="#171e2c" stroke="#3d4c61" strokeWidth="14"/>
      <path d="M180 690 L520 690" stroke="#fff" strokeWidth="30" opacity=".7" filter="url(#softGlow)"/>
      <polygon points="520,490 700,690 520,890 340,690" fill="#c4e8ff" fillOpacity=".15" stroke="#e2f7ff" strokeWidth="9"/>
      <path d="M700 690 L980 440 M700 690 L1000 570 M700 690 L1020 690 M700 690 L1000 820 M700 690 L980 950" stroke="url(#rainbow)" strokeWidth="18" filter="url(#softGlow)" opacity=".9"/>
    </g>}
    {kind==="calculus" && <g>
      <rect x="120" y="320" width="840" height="880" fill="#463a48" stroke="#a07a57" strokeWidth="18"/>
      <rect x="150" y="1100" width="780" height="46" fill="#a17a52"/>
      <path d="M190 1140 V1400 M890 1140 V1400" stroke="#684a35" strokeWidth="32"/>
      <g stroke="#e8c878" strokeWidth="4" fill="none" opacity=".32">
        <path d="M180 550 Q350 240 520 550 T900 550 M180 700 Q400 950 900 680"/>
        <path d="M220 850 L850 380 M220 380 L850 850"/>
      </g>
    </g>}
    {kind==="principia" && <g>
      <circle cx="540" cy="720" r="125" fill="#ffdc88" filter="url(#softGlow)"/>
      <ellipse cx="540" cy="720" rx="430" ry="165" fill="none" stroke="#e8c56e" strokeWidth="10" transform="rotate(-20 540 720)"/>
      <ellipse cx="540" cy="720" rx="320" ry="290" fill="none" stroke="#e8c56e" strokeWidth="7" transform="rotate(47 540 720)"/>
      {[0,1,2].map(i=><circle key={i} cx={540+430*Math.cos(progress*6.28+i*2.1)} cy={720+165*Math.sin(progress*6.28+i*2.1)} r={i===0?38:26} fill={i===0?"#86c7ee":"#d7a879"} stroke="#fff" strokeWidth="4"/>)}
      <rect x="230" y="1130" width="620" height="180" fill="#3d2d2c" stroke="#c89c5e" strokeWidth="12"/>
      <rect x="260" y="1155" width="560" height="130" fill="#684536"/>
      <path d="M285 1175 V1265 M795 1175 V1265" stroke="#d6b16b" strokeWidth="5"/>
    </g>}
    {kind==="alchemy" && <g>
      <rect x="120" y="300" width="840" height="870" fill="#2e332c" stroke="#604334" strokeWidth="20"/>
      <path d="M390 1050 Q390 900 540 900 Q690 900 690 1050 L640 1200 H440Z" fill="#294b3b" stroke="#c17f4c" strokeWidth="14"/>
      <path d="M435 1100 Q540 1000 645 1100" stroke="#a6edb0" strokeWidth="24" fill="none" filter="url(#softGlow)"/>
      <path d="M430 1260 Q540 1120 650 1260" stroke="#ff8647" strokeWidth="30" fill="none" filter="url(#softGlow)"/>
      <circle cx="540" cy="790" r="250" fill="none" stroke="#8adb9b" strokeWidth="5" strokeDasharray="12 14" opacity=".7" transform={"rotate("+(progress*30)+" 540 790)"}/>
    </g>}
    {kind==="mint" && <g>
      <rect x="100" y="300" width="880" height="880" fill="#58606a" stroke="#c2a77e" strokeWidth="20"/>
      <path d="M300 470 H780 L720 590 H360Z" fill="#c7ad84" stroke="#725f49" strokeWidth="12"/>
      <rect x="490" y="580" width="100" height="360" fill="#8e785b"/>
      <rect x="330" y="930" width="420" height="50" fill="#b4a17f"/>
      <circle cx={540+Math.sin(progress*6.28)*90} cy="840" r="68" fill="url(#gold)" stroke="#f8e0a0" strokeWidth="8"/>
      <circle cx={540+Math.sin(progress*6.28)*90} cy="840" r="46" fill="none" stroke="#8d6735" strokeWidth="5"/>
    </g>}
    {kind==="society" && <g>
      <rect x="70" y="280" width="940" height="920" fill="#683942" stroke="#b18b64" strokeWidth="24"/>
      {[0,1,2,3].map(i=><g key={i}><rect x={120+i*220} y="390" width="170" height="360" fill="#a47a54"/><rect x={136+i*220} y="406" width="138" height="328" fill="#2a2932"/><circle cx={205+i*220} cy="520" r="50" fill="#c39a7e"/><path d={"M160 "+600+" Q205 570 250 600 V710 H160Z"} fill="#e3d9ca"/></g>)}
      <rect x="100" y="1050" width="880" height="75" fill="#4a2934"/>
      <path d="M0 1150 H1080" stroke="#ddc69c" strokeWidth="12"/>
    </g>}
    {kind==="ending" && <g>
      <rect x="115" y="250" width="850" height="980" fill="#292b43" stroke="#55516b" strokeWidth="24"/>
      <rect x="640" y="390" width="235" height="400" fill="#efc88a" opacity=".75"/>
      <path d="M640 590 H875 M760 390 V790" stroke="#4c4356" strokeWidth="22"/>
      <g fill="#fff" opacity=".85">{Array.from({length:30},(_,i)=><circle key={i} cx={(i*137)%1080} cy={180+(i*89)%420} r={2+(i%3)}/>)}</g>
      <rect x="0" y="1250" width="1080" height="670" fill="#151827" opacity=".5"/>
    </g>}
  </g>;
};

const Character:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
  const kind=scene.kind;
  const old=!!scene.old;
  const bob=Math.sin(progress*Math.PI*2)*12;
  const walk=Math.sin(progress*Math.PI*4)*16;
  const rightPose=scene.pose==="point" ? -65 : scene.pose==="present" ? -12 : scene.pose==="hold" ? -35 : scene.pose==="write" ? 34 : scene.pose==="walk" ? -5 : 18;
  const leftPose=scene.pose==="present" ? -38 : scene.pose==="write" ? 18 : scene.pose==="walk" ? 30 : 16;
  const hair=old?"#e5dfd2":kind==="school"?"#664538":"#59453c";
  const coat=old?"#282d42":"#202b42";
  const sitting=scene.pose==="sit";
  if(kind==="birth") return <g transform={"translate(0 "+(Math.sin(progress*Math.PI*2)*5)+")"}>
    <g transform="translate(255 930)">
      <path d="M-85 210 L-135 470 L135 470 L85 210Z" fill="#4a3b37"/>
      <circle cx="0" cy="125" r="76" fill="#a97961"/>
      <path d="M-92 130 Q-115 8 0 5 Q115 8 92 130 L65 88 L-65 88Z" fill="#47362f"/>
      <path d="M-120 205 L-190 440 L190 440 L120 205Z" fill="#554c55"/>
      <path d="M-65 185 L0 250 L65 185" fill="none" stroke="#c9bca9" strokeWidth="12"/>
    </g>
    <g transform="translate(825 930)">
      <path d="M-85 210 L-135 470 L135 470 L85 210Z" fill="#51404a"/>
      <circle cx="0" cy="125" r="76" fill="#bd8d70"/>
      <path d="M-98 130 Q-110 0 0 0 Q110 0 98 130 L70 78 L-70 78Z" fill="#e1d6c9"/>
      <path d="M-120 205 L-190 440 L190 440 L120 205Z" fill="#68616a"/>
      <path d="M-65 185 L0 250 L65 185" fill="none" stroke="#dfd0ba" strokeWidth="12"/>
    </g>
    <ellipse cx="540" cy="1210" rx="270" ry="88" fill="#1a1419" opacity=".25"/>
    <path d="M310 1135 Q540 990 770 1135 L735 1280 Q540 1370 345 1280Z" fill="#e7e1d4" stroke="#b6a892" strokeWidth="12"/>
    <path d="M370 1160 Q540 1080 710 1160 Q680 1270 540 1295 Q400 1270 370 1160Z" fill="#c6d0d3"/>
    <circle cx="540" cy="1110" r="58" fill="url(#skin)" stroke="#875e52" strokeWidth="5"/>
    <path d="M492 1085 Q510 1020 570 1045 Q600 1070 588 1110" fill="#684d41"/>
    <path d="M525 1114 L535 1118 M550 1114 L560 1118" stroke="#49342e" strokeWidth="6"/>
  </g>;
  return <g transform={"translate("+(540+walk)+" "+(1400+bob)+") scale(1.13)"}>
    <ellipse cx="0" cy="390" rx="185" ry="34" fill="#090d16" opacity=".42"/>
    {sitting && <g><path d="M-175 140 H175 L205 210 H-200Z" fill="#795b40"/><path d="M-150 200 V390 M150 200 V390" stroke="#493329" strokeWidth="24"/></g>}
    <path d="M-70 150 L-88 330 L-22 360 L0 330 L22 360 L88 330 L70 150Z" fill="#171d2d"/>
    <path d="M-80 310 L-140 370 L-42 375 L-10 345Z M80 310 L140 370 L42 375 L10 345Z" fill="#121827"/>
    <path d="M-130 350 H-35 L-30 385 H-165Z M35 350 H130 L165 385 H30Z" fill="#0d1320"/>
    <path d="M-102 -160 L-132 -65 L-100 190 Q0 250 100 190 L132 -65 L102 -160Z" fill="url(#coat)" stroke="#101827" strokeWidth="9" filter="url(#shadow)"/>
    <path d="M-52 -148 L0 -112 L52 -148 L30 80 L0 150 L-30 80Z" fill="#e5dfd1"/>
    <path d="M-18 -130 L18 -130 L13 105 L0 145 L-13 105Z" fill="#b5a58f" opacity=".65"/>
    <path d="M-118 -125 L-182 -55 L-164 28" stroke="#3e4c66" strokeWidth="58" strokeLinecap="round" fill="none"/>
    <path d="M118 -125 L182 -55 L164 28" stroke="#3e4c66" strokeWidth="58" strokeLinecap="round" fill="none"/>
    <g transform={"rotate("+leftPose+" -160 20)"}><path d="M-164 15 L-176 110 L-134 145" stroke="#394863" strokeWidth="52" strokeLinecap="round" fill="none"/><rect x="-158" y="118" width="42" height="54" rx="9" fill="url(#skin)"/></g>
    <g transform={"rotate("+rightPose+" 164 20)"}><path d="M164 15 L185 105 L145 145" stroke="#394863" strokeWidth="52" strokeLinecap="round" fill="none"/><rect x="126" y="128" width="42" height="54" rx="9" fill="url(#skin)"/></g>
    {scene.pose==="write" && <g transform={"translate("+(120+Math.sin(progress*22)*9)+" 165) rotate(-25)"}><path d="M0 0 L100 -115" stroke="#e2d8c5" strokeWidth="8"/><path d="M90 -110 L111 -142" stroke="#a87c47" strokeWidth="4"/><path d="M0 10 L130 10" stroke="#f2d48b" strokeWidth="3"/></g>}
    {scene.pose==="hold" && <g transform="translate(205 -25)"><polygon points="0,-90 70,-15 0,60 -70,-15" fill="#bfeaff" fillOpacity=".23" stroke="#e5f8ff" strokeWidth="8" filter="url(#softGlow)"/><path d="M-45 -15 H45 M0 -90 V60" stroke="#fff" strokeOpacity=".55" strokeWidth="3"/></g>}
    {scene.pose==="point" && <g transform="translate(185 -70)"><path d="M0 0 L80 -170" stroke="url(#skin)" strokeWidth="30" strokeLinecap="round"/><path d="M80 -170 L94 -215" stroke="#f0c39b" strokeWidth="24" strokeLinecap="round"/></g>}
    <rect x="-26" y="-260" width="52" height="70" fill="url(#skin)"/>
    <g transform={"rotate("+(-5+Math.sin(progress*4)*4)+" 0 -340)"}>
      <rect x="-78" y="-430" width="156" height="174" rx="10" fill="url(#skin)" stroke="#754f45" strokeWidth="5"/>
      <path d="M-70 -430 Q-120 -510 -48 -540 L30 -542 Q115 -510 75 -425 L60 -452 L-60 -452Z" fill={hair}/>
      {old && <g fill="#eee9df"><path d="M-82 -448 Q-145 -440 -116 -345 L-84 -350 L-62 -420Z"/><path d="M82 -448 Q145 -440 116 -345 L84 -350 L62 -420Z"/></g>}
      <path d="M-55 -510 L-35 -570 L0 -535 L35 -575 L65 -505" fill={hair}/>
      <path d="M-52 -375 L-18 -383 L-10 -372 L-48 -362Z M12 -372 L22 -383 L55 -375 L48 -362Z" fill="#4a332e"/>
      <rect x="-43" y="-372" width="29" height="20" fill="#f6f1e8"/><rect x="14" y="-372" width="29" height="20" fill="#f6f1e8"/>
      <circle cx="-29" cy="-362" r="8" fill="#211f25"/><circle cx="29" cy="-362" r="8" fill="#211f25"/>
      <path d="M-8 -345 L0 -315 L10 -345" stroke="#a36c5c" strokeWidth="7" fill="none"/>
      <path d="M-20 -290 Q0 -278 20 -290" stroke="#75463f" strokeWidth="7" fill="none"/>
      {old && <g fill="#e3dfd8"><path d="M-55 -315 Q-25 -275 0 -310 Q25 -275 55 -315 L45 -260 L-45 -260Z"/></g>}
    </g>
  </g>;
};

const Particles:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
  const count=scene.kind==="apple"||scene.kind==="prism"||scene.kind==="principia"||scene.kind==="alchemy"?46:28;
  return <g pointerEvents="none">
    {Array.from({length:count},(_,i)=>{
      const x=(i*173+91)%1080;
      const baseY=(i*257+43)%1800;
      const speed=scene.kind==="plague"?22:scene.kind==="alchemy"?32:14;
      const y=(baseY-progress*speed*(1+i%3)+1920)%1920;
      const size=1.8+(i%4)*1.2;
      const opacity=.12+((i*13)%55)/100;
      return <circle key={i} cx={x} cy={y} r={size} fill={i%5===0?scene.accent:"#fff"} opacity={opacity}/>;
    })}
  </g>;
};

const SceneFX:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
  const spin=progress*360;
  return <g>
    <circle cx="540" cy="820" r={250+Math.sin(progress*6.28)*18} fill="none" stroke={scene.accent} strokeOpacity=".12" strokeWidth="3"/>
    {scene.kind==="hook" && <g filter="url(#softGlow)">
      <circle cx="540" cy="750" r="95" fill="#c93c35" stroke="#f4ca79" strokeWidth="9"/>
      <path d="M540 650 L560 620" stroke="#527a46" strokeWidth="14"/>
      <g transform={"rotate("+spin+" 540 750)"} fill="none" stroke="#f3d58b" strokeWidth="5"><ellipse cx="540" cy="750" rx="360" ry="112"/><ellipse cx="540" cy="750" rx="360" ry="112" transform="rotate(60 540 750)"/></g>
      <path d="M20 300 L460 700" stroke="#fff5cb" strokeWidth="16" opacity=".28"/>
    </g>}
    {scene.kind==="apple" && <g>
      <path d={"M600 "+(400+progress*470)+" L600 1110"} stroke="#fff4c1" strokeWidth="5" strokeDasharray="12 17" opacity=".75"/>
      <circle cx="600" cy={420+progress*390} r="48" fill="#d94439" stroke="#ffb7a6" strokeWidth="5"/>
      <path d="M600 370 L615 345" stroke="#527d47" strokeWidth="10"/>
      <circle cx="600" cy={420+progress*390} r="76" fill="none" stroke="#ffd98d" strokeWidth="4" opacity=".45"/>
    </g>}
    {scene.kind==="gravity" && <g transform={"rotate("+spin+" 540 820)"} fill="none" stroke="#f6d68b" strokeWidth="4" opacity=".75"><ellipse cx="540" cy="820" rx="460" ry="185"/><ellipse cx="540" cy="820" rx="460" ry="185" transform="rotate(65 540 820)"/></g>}
    {scene.kind==="prism" && <path d="M650 700 L1030 410 M650 700 L1040 545 M650 700 L1060 700 M650 700 L1040 855 M650 700 L1030 990" stroke="url(#rainbow)" strokeWidth="14" filter="url(#softGlow)" opacity=".9"/>}
    {scene.kind==="calculus" && <g fill="#f8d987" fontFamily="Georgia" opacity=".82">
      <text x="150" y={560+Math.sin(progress*9)*24} fontSize="110">∫</text>
      <text x="760" y={690+Math.cos(progress*7)*22} fontSize="58">dy / dx</text>
      <text x="180" y={900+Math.sin(progress*8)*18} fontSize="72">Σ</text>
      <path d="M170 1020 Q360 600 550 820 T930 540" stroke="#f3d58b" strokeWidth="5" fill="none" strokeDasharray="14 16"/>
    </g>}
    {scene.kind==="principia" && <g transform={"rotate("+spin+" 540 720)"} fill="none" stroke="#f5d687" strokeWidth="5"><ellipse cx="540" cy="720" rx="430" ry="165"/><ellipse cx="540" cy="720" rx="320" ry="290" transform="rotate(45 540 720)"/></g>}
    {scene.kind==="alchemy" && <g transform={"rotate("+(-spin)+" 540 790)"} fill="none" stroke="#a8efb0" strokeWidth="5" strokeDasharray="12 12" opacity=".8"><circle cx="540" cy="790" r="240"/><polygon points="540,520 770,920 310,920"/></g>}
    {scene.kind==="mint" && <g filter="url(#softGlow)"><circle cx={540+Math.sin(progress*6.28)*220} cy={690+Math.cos(progress*6.28)*55} r="48" fill="url(#gold)" stroke="#fff0c0" strokeWidth="7"/></g>}
    {scene.kind==="ending" && <g fill="#fff" opacity=".8">{Array.from({length:50},(_,i)=><circle key={i} cx={(i*191)%1080} cy={(i*113)%900} r={1.5+(i%3)} />)}</g>}
  </g>;
};

const HUD:React.FC<{scene:Scene;index:number}> = ({scene,index}) => {
  if(scene.kind==="hook") return null;
  return <div style={{position:"absolute",top:92,left:62,width:610,boxSizing:"border-box",padding:"22px 28px 24px 32px",borderLeft:"5px solid "+scene.accent,borderRadius:"0 18px 18px 0",background:"linear-gradient(105deg,rgba(9,14,24,.83),rgba(9,14,24,.38))",boxShadow:"0 12px 38px rgba(0,0,0,.2)",color:"#fff",fontFamily:"Arial,sans-serif",zIndex:8}}>
    <div style={{display:"flex",alignItems:"center",gap:14}}>
      <div style={{fontSize:17,fontWeight:800,letterSpacing:5,opacity:.65}}>AGE</div>
      <div style={{fontSize:58,lineHeight:1,fontFamily:"Georgia,serif",color:"#fff0ce",textShadow:"0 0 18px "+scene.accent}}>{scene.age}</div>
    </div>
    <div style={{fontSize:23,fontWeight:900,letterSpacing:1.8,marginTop:14,textShadow:"0 2px 8px #000"}}>{scene.place}</div>
    <div style={{fontSize:16,fontWeight:700,letterSpacing:1.4,marginTop:10,color:"#dce8f7"}}><span style={{color:"#68caff",paddingRight:8}}>●</span>{scene.fact}</div>
    <div style={{position:"absolute",right:18,top:16,fontSize:13,letterSpacing:2,opacity:.4}}>0{index+1}/16</div>
  </div>;
};

const Caption:React.FC<{scene:Scene;progress:number}> = ({scene,progress}) => {
  const opacity=interpolate(progress,[0,.1,.83,1],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const lift=interpolate(progress,[0,.18],[28,0],{extrapolateRight:"clamp"});
  return <div style={{position:"absolute",top:"26%",left:58,right:58,textAlign:"center",opacity,transform:"translateY("+lift+"px)",zIndex:9}}>
    <div style={{display:"inline-block",maxWidth:920,padding:"22px 30px 26px",borderRadius:18,background:"linear-gradient(180deg,rgba(8,12,21,.2),rgba(8,12,21,.72))",borderTop:"1px solid rgba(255,255,255,.22)"}}>
      <div style={{fontFamily:"Georgia,serif",fontSize:48,lineHeight:1.2,fontWeight:600,color:"#fff",textShadow:"0 3px 18px rgba(0,0,0,.9)"}}>{scene.line}</div>
    </div>
  </div>;
};

const SceneFrame:React.FC<{scene:Scene;index:number}> = ({scene,index}) => {
  const frame=useCurrentFrame();
  const duration=(scene.end-scene.start)*30;
  const progress=frame/Math.max(1,duration);
  const zoom=interpolate(progress,[0,.55,1],[1.035,1.12,1.17]);
  const panX=Math.sin(progress*Math.PI*1.2+index)*22;
  const panY=interpolate(progress,[0,1],[14,-20]);
  const rotation=Math.sin(progress*Math.PI)*((index%2===0)?1.25:-1.25);
  const introFlash=interpolate(frame,[0,5,13],[.55,0,0],{extrapolateRight:"clamp"});
  const exitFlash=interpolate(frame,[duration-5,duration-1],[0,.24],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <AbsoluteFill style={{backgroundColor:"#111522",overflow:"hidden"}}>
    <div style={{position:"absolute",inset:-60,transform:"translate("+panX+"px,"+panY+"px) scale("+zoom+") rotate("+rotation+"deg)",transformOrigin:"50% 48%"}}>
      <svg viewBox="0 0 1080 1920" width="100%" height="100%">
        <Defs scene={scene}/>
        <Background scene={scene} progress={progress}/>
        <SceneFX scene={scene} progress={progress}/>
        <Character scene={scene} progress={progress}/>
        <Particles scene={scene} progress={progress}/>
      </svg>
    </div>
    <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 42%,transparent 34%,rgba(0,0,0,.42) 100%)"}}/>
    <div style={{position:"absolute",left:0,right:0,top:0,height:"27%",background:"linear-gradient(180deg,rgba(0,0,0,.35),transparent)"}}/>
    {scene.kind==="hook" && <div style={{position:"absolute",left:54,right:54,top:"14%",textAlign:"center",fontFamily:"Georgia,serif",fontSize:76,lineHeight:1.08,fontWeight:700,color:"#fff1ca",textShadow:"0 0 24px #e9ae50,0 0 58px #a777ee,0 5px 12px #000",zIndex:10}}>{scene.line}</div>}
    <HUD scene={scene} index={index}/>
    {scene.kind!=="hook" && <Caption scene={scene} progress={progress}/>}
    <div style={{position:"absolute",bottom:46,left:58,right:58,zIndex:12}}>
      <div style={{display:"flex",justifyContent:"space-between",fontFamily:"Arial,sans-serif",fontSize:12,fontWeight:800,letterSpacing:2,color:"rgba(255,255,255,.58)",marginBottom:9}}>
        <span>ISAAC NEWTON · A LIFE IN MOTION</span><span>{String(index+1).padStart(2,"0")} / 16</span>
      </div>
      <div style={{height:5,background:"rgba(255,255,255,.22)",borderRadius:8,overflow:"hidden"}}>
        <div style={{height:"100%",width:(progress*100)+"%",background:scene.accent,boxShadow:"0 0 16px "+scene.accent,borderRadius:8}}/>
      </div>
    </div>
    <div style={{position:"absolute",inset:0,background:"white",opacity:Math.max(introFlash,exitFlash),pointerEvents:"none",zIndex:20}}/>
  </AbsoluteFill>;
};

export const Newton:React.FC = () => (
  <AbsoluteFill style={{backgroundColor:"#101522",overflow:"hidden"}}>
    {scenes.map((scene,index)=><Sequence key={scene.kind} from={scene.start*30} durationInFrames={(scene.end-scene.start)*30}>
      <SceneFrame scene={scene} index={index}/>
    </Sequence>)}
    <Audio src={staticFile("ambient.wav")} volume={0.78}/>
    <Audio src={staticFile("sfx.wav")} volume={0.72}/>
  </AbsoluteFill>
);
