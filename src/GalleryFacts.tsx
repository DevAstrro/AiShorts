import React from "react";
import {AbsoluteFill, Audio, Img, interpolate, spring, staticFile, useCurrentFrame} from "remotion";

const FPS=30;
const scenes=[
 {at:0,title:"THE BIOLOGY EDIT",heading:"SIX FACTS.\nONE BODY.",detail:"A closer look at six fascinating differences — and the science behind them.",metric:"6 SCIENCE-BACKED FACTS",accent:"#D9B887",bg:"#243447",pose:"present",kind:"intro"},
 {at:3.03,title:"01 / THE SENSE OF SMELL",heading:"THE NOSE\nHAS A STORY.",detail:"One small study found more cells in female olfactory bulbs. That does not prove a stronger sense of smell in every woman.",metric:"≈40–50% MORE CELLS · ONE STUDY",accent:"#D6A7A0",bg:"#26394A",pose:"sniff",kind:"smell"},
 {at:12.98,title:"02 / THE HEART",heading:"A HEARTBEAT\nIS NEVER STILL.",detail:"One large dataset found a small difference in average resting pulse. Individual results vary.",metric:"76 BPM vs 73 BPM · ONE DATASET",accent:"#D98D91",bg:"#2B354B",pose:"hand",kind:"heart"},
 {at:18.39,title:"03 / COLOUR VISION",heading:"SEEING IS A\nTEAM EFFORT.",detail:"A possible fourth cone type is rare. It does not automatically mean richer colour perception.",metric:"A POSSIBLE 4TH CONE",accent:"#8CB9C9",bg:"#263E52",pose:"look",kind:"eye"},
 {at:28.10,title:"04 / TEMPERATURE",heading:"YOUR SKIN\nFEELS THE COLD.",detail:"Average cold sensitivity can differ, but the range between individuals is wide.",metric:"SKIN · BLOOD VESSELS · HEAT",accent:"#91B8C8",bg:"#294454",pose:"shiver",kind:"cold"},
 {at:32.30,title:"05 / IMMUNITY",heading:"DEFENCE HAS\nA TRADE-OFF.",detail:"Stronger immune responses can help fight infection and can also increase autoimmune susceptibility.",metric:"IMMUNE RESPONSE ≠ ALWAYS BETTER",accent:"#8FC3AC",bg:"#263F42",pose:"guard",kind:"immune"},
 {at:37.10,title:"06 / LONGEVITY",heading:"TIME CHANGES\nTHE AVERAGE.",detail:"In a 2021 global estimate, women lived about 5.4 years longer at birth, on average.",metric:"73.8 YEARS vs 68.4 YEARS · 2021",accent:"#B9A5C7",bg:"#34384F",pose:"walk",kind:"life"},
];
const narration=[
 {start:0,end:3.03,text:"Here are six science-backed facts about women."},
 {start:3.03,end:12.98,text:"A small study found around forty to fifty percent more cells in the olfactory bulbs of its female participants. That does not mean every woman has a stronger sense of smell."},
 {start:12.98,end:18.39,text:"In one large heart-rate dataset, women's average resting pulse was a few beats higher."},
 {start:18.39,end:28.10,text:"Some people, often women, may have a fourth cone type involved in colour vision. This is rare, and it does not guarantee enhanced colour perception."},
 {start:28.10,end:32.30,text:"Women tend to feel colder in cool environments, on average."},
 {start:32.30,end:37.10,text:"Their immune responses can be stronger, but that can also raise autoimmune risk."},
 {start:37.10,end:45,text:"And globally, women live about five years longer than men. Biology is complicated, and averages never describe everyone."},
];
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const sceneFrame=(i:number)=>scenes[i].at*FPS;

/* Quiet animated atmosphere; motion stays in the environment, not on the copy. */
const Atmosphere:React.FC<{frame:number;accent:string;cold?:boolean}> = ({frame,accent,cold})=>{
 const dots=Array.from({length:28},(_,i)=>{
  const x=(i*151+Math.sin(frame*.012+i)*17+1080)%1080;
  const y=(i*103+frame*(cold?1.0:.24+i%3*.07))%1920;
  return <circle key={i} cx={x} cy={y} r={1.4+i%3*.65} fill={cold?"#DDF5FF":"#FFF0D9"} opacity={.12+.16*(.5+.5*Math.sin(frame*.045+i))}/>;
 });
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
  <ellipse cx={170+Math.sin(frame*.006)*35} cy="420" rx="360" ry="520" fill={accent} opacity=".08"/>
  <ellipse cx={890+Math.cos(frame*.007)*35} cy="1330" rx="300" ry="490" fill="#F6CBA2" opacity=".055"/>
  {dots}
 </svg>;
};

/* A clean, proportioned storybook puppet. Arms, forearms, legs and head pivot independently. */
const ScientistPuppet:React.FC<{frame:number;pose:string;accent:string}> = ({frame,pose,accent})=>{
 const gait=pose==="walk"?Math.sin(frame*.16):Math.sin(frame*.035)*.12;
 const breath=Math.sin(frame*.075)*2.5;
 const bob=pose==="walk"?Math.abs(Math.sin(frame*.16))*5:Math.sin(frame*.15)*2.2;
 const aL=pose==="sniff"?-62+Math.sin(frame*.11)*4:pose==="present"?-48+Math.sin(frame*.09)*4:pose==="shiver"?-36+Math.sin(frame*.6)*8:pose==="guard"?-42:pose==="look"?-24+Math.sin(frame*.09)*3:pose==="walk"?gait*24:8;
 const aR=pose==="sniff"?18:pose==="present"?42+Math.sin(frame*.09)*4:pose==="shiver"?36-Math.sin(frame*.6)*8:pose==="guard"?42:pose==="look"?-55+Math.sin(frame*.1)*3:pose==="walk"?-gait*24:-8;
 const headTilt=pose==="sniff"?-7:pose==="look"?7:pose==="shiver"?-4+Math.sin(frame*.6)*2:Math.sin(frame*.07)*2;
 const blink=frame%181<5;
 const talk=(frame%13<5);
 const mouthOpen=talk?5:1.5;
 return <svg width="430" height="690" viewBox="0 0 390 620" style={{position:"absolute",left:-12,top:940,overflow:"visible",filter:"drop-shadow(0 20px 20px #100B1666)"}}>
  <defs><linearGradient id="skinTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#F4D8BC"/><stop offset="1" stopColor="#D7A486"/></linearGradient><linearGradient id="coatTone" x1="0" y1="0" x2="0.9" y2="1"><stop offset="0" stopColor="#F8F5EE"/><stop offset="1" stopColor="#D7D8E0"/></linearGradient><linearGradient id="hairTone" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#554451"/><stop offset="1" stopColor="#2C2938"/></linearGradient><linearGradient id="shirtTone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9B86A8"/><stop offset="1" stopColor="#655D7A"/></linearGradient></defs><g transform={"translate(0 "+bob+")"}>
   {/* legs - hip, knee and ankle pivots */}
   <g transform={"translate(145 390) rotate("+(-gait*20)+")"}>
    <path d="M-3 0Q-12 40 -9 82" stroke="#BFC3D1" strokeWidth="34" strokeLinecap="round" fill="none"/>
    <g transform={"translate(-9 78) rotate("+(-gait*12)+")"}>
     <path d="M0 0Q-3 42 -7 76" stroke="#D5D6DF" strokeWidth="29" strokeLinecap="round" fill="none"/>
     <path d="M-23 76Q-28 92 -9 96H42Q53 91 42 80L15 72Z" fill="#F0DCC6"/>
     <path d="M-23 88h64" stroke="#C48D75" strokeWidth="5" opacity=".7"/>
    </g>
   </g>
   <g transform={"translate(240 390) rotate("+(gait*20)+")"}>
    <path d="M3 0Q12 40 9 82" stroke="#BFC3D1" strokeWidth="34" strokeLinecap="round" fill="none"/>
    <g transform={"translate(9 78) rotate("+(gait*12)+")"}>
     <path d="M0 0Q3 42 7 76" stroke="#D5D6DF" strokeWidth="29" strokeLinecap="round" fill="none"/>
     <path d="M-15 76Q-24 92 -7 96H44Q55 91 44 80L17 72Z" fill="#F0DCC6"/>
     <path d="M-18 88h64" stroke="#C48D75" strokeWidth="5" opacity=".7"/>
    </g>
   </g>
   {/* torso and jacket */}
   <path d="M125 205Q190 180 255 205L270 397Q190 420 110 397Z" fill="#53647C"/>
   <path d="M125 205Q190 184 255 205L230 314L190 342L150 314Z" fill="url(#coatTone)"/>
   <path d="M150 206L190 255L230 206L218 397H162Z" fill="url(#shirtTone)"/>
   <path d="M126 216Q190 190 254 216" stroke="#D8B6A5" strokeWidth="8" fill="none" opacity=".7"/>
   <path d="M153 337h74v54h-74Z" fill="#E7DDD0" opacity=".92"/>
   <path d="M161 349h58" stroke="#9D9AB0" strokeWidth="4" opacity=".6"/>
   <circle cx="190" cy="365" r="7" fill={accent}/>
   {/* left upper arm and forearm */}
   <g transform={"translate(125 220) rotate("+aL+")"}>
    <path d="M0 0Q-26 25 -27 72" stroke="#E7BE9F" strokeWidth="27" strokeLinecap="round" fill="none"/>
    <g transform={"translate(-27 68) rotate("+(-aL*.35)+")"}>
     <path d="M0 0Q-2 38 3 68" stroke="#E7BE9F" strokeWidth="23" strokeLinecap="round" fill="none"/>
     <path d="M-8 63Q-26 65 -27 82Q-22 94 -4 88L13 77Q14 65 -8 63Z" fill="url(#skinTone)"/>
     <path d="M-19 78l-12 8M-8 88l-3 13M3 87l3 10" stroke="#D9A989" strokeWidth="5" strokeLinecap="round"/>
    </g>
   </g>
   {/* right upper arm and forearm */}
   <g transform={"translate(255 220) rotate("+aR+")"}>
    <path d="M0 0Q26 25 27 72" stroke="#E7BE9F" strokeWidth="27" strokeLinecap="round" fill="none"/>
    <g transform={"translate(27 68) rotate("+(-aR*.35)+")"}>
     <path d="M0 0Q2 38 -3 68" stroke="#E7BE9F" strokeWidth="23" strokeLinecap="round" fill="none"/>
     <path d="M8 63Q26 65 27 82Q22 94 4 88L-13 77Q-14 65 8 63Z" fill="#E7BE9F"/>
     <path d="M19 78l12 8M8 88l3 13M-3 87l-3 10" stroke="#D9A989" strokeWidth="5" strokeLinecap="round"/>
    </g>
   </g>
   {/* neck */}
   <path d="M170 160h40v68h-40Z" fill="url(#skinTone)"/>
   {/* hair behind the face */}
   <path d="M119 113Q109 28 190 25Q273 25 263 130L255 235Q235 265 220 224L225 112Q190 76 151 112L147 228Q124 255 115 224Z" fill="url(#hairTone)"/>
   {/* head, expression and hair fringe */}
   <g transform={"translate(190 110) rotate("+headTilt+")"}>
    <ellipse cx="0" cy="0" rx="65" ry="78" fill="url(#skinTone)"/>
    <path d="M-64-20Q-70-91 -3-91Q61-91 66-24Q37-53 5-47Q-30-29-64-20Z" fill="#40323D"/>
    <path d="M-58-26Q-30-54-3-48Q24-62 54-34Q31-30 18-14Q-7-31-24-12Q-43-27-58-26Z" fill="#594657"/>
    <ellipse cx="-25" cy="9" rx="12" ry={blink?1:15} fill="#FFFEF9"/>
    <ellipse cx="25" cy="9" rx="12" ry={blink?1:15} fill="#FFFEF9"/>
    <circle cx="-22" cy="10" r="7" fill="#526F82"/><circle cx="28" cy="10" r="7" fill="#526F82"/>
    <circle cx="-19" cy="6" r="3" fill="#fff"/><circle cx="31" cy="6" r="3" fill="#fff"/>
    <path d="M-42-12q14-11 27-3M15-15q15-8 29 4" stroke="#59414A" strokeWidth="5" fill="none" strokeLinecap="round"/>
    <ellipse cx="-45" cy="39" rx="14" ry="8" fill="#D98E83" opacity=".42"/><ellipse cx="45" cy="39" rx="14" ry="8" fill="#D98E83" opacity=".42"/>
    <path d={"M-11 48q11 "+mouthOpen+" 22 0"} stroke="#995D5B" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M0 24l-5 11h10" stroke="#D7A58D" strokeWidth="3" fill="none" strokeLinecap="round"/>
   </g>
   {/* simple stethoscope and identity badge */}
   <path d="M153 242q-5 62 37 62t37-62" stroke="#D9D4E3" strokeWidth="6" fill="none" opacity=".85"/>
   <circle cx="190" cy="304" r="8" fill="#D9D4E3"/>
   <rect x="209" y="344" width="25" height="25" rx="6" fill={accent}/>
   <circle cx="221.5" cy="356.5" r="5" fill="#FFF1E4"/>
   {/* small hand prop: anatomy notebook */}
   {pose==="present"&&<g transform={"translate(280 294) rotate("+Math.sin(frame*.07)*3+")"}><rect x="0" y="0" width="63" height="78" rx="7" fill="#E7D2B0"/><path d="M13 19h37M13 32h37M13 45h26" stroke="#9E8176" strokeWidth="4" strokeLinecap="round"/></g>}
  </g>
 </svg>;
};

/* Anatomy diagrams are kept on their own layer and animate internally; no camera scaling. */
const SmellAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=><svg width="600" height="660" viewBox="0 0 600 660" style={{position:"absolute",right:-18,top:455,filter:"drop-shadow(0 20px 24px #15101A66)"}}>
 <path d="M95 275Q45 220 92 165Q96 92 169 111Q218 45 274 101Q341 47 383 120Q462 99 470 183Q534 222 482 286Q493 349 417 365Q364 424 305 383Q242 424 206 366Q116 382 95 275Z" fill="#D88F91"/>
 <path d="M145 169q-40 52 8 84m38-104q-36 52 4 88m48-107q-23 51 10 87m51-73q-33 48 5 89m61-47q-25 43 13 77M170 282q-28 47 15 76m57-75q-28 43 7 83m61-77q-24 39 10 63" fill="none" stroke="#A96779" strokeWidth="10" strokeLinecap="round" opacity=".65"/>
 <path d="M270 371Q269 427 309 450L350 430Q380 394 378 364" fill="#D98F8A"/>
 <path d="M320 438Q350 470 385 450Q411 440 436 457" stroke="#F5D5C5" strokeWidth="15" fill="none" strokeLinecap="round"/>
 {Array.from({length:9},(_,i)=><circle key={i} cx={105+i*43} cy={205+Math.sin(frame*.12+i)*12} r={5+i%3*2} fill={accent} opacity={.4+.6*Math.sin(frame*.08+i)**2}/>)}
 {Array.from({length:5},(_,i)=><circle key={"p"+i} cx={445+((frame*1.4+i*50)%105)} cy={210+i*40} r="7" fill="#FFE3A8"/>)}
 <path d="M85 500H515" stroke="#F0D4C6" strokeWidth="2" opacity=".28"/>
 <text x="300" y="545" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900" letterSpacing="3">OLFACTORY BULB</text>
 <text x="300" y="575" textAnchor="middle" fill="#F3C5B6" fontSize="16" fontWeight="700" letterSpacing="2">SMELL SIGNALS</text>
</svg>;

const HeartAnatomy:React.FC<{frame:number}> = ({frame})=>{
 const beat=1+Math.pow(Math.max(0,Math.sin(frame*.21)),8)*.075;
 return <svg width="610" height="670" viewBox="0 0 610 670" style={{position:"absolute",right:-15,top:440,filter:"drop-shadow(0 20px 24px #100A1866)"}}>
  <g transform={"translate(300 305) scale("+beat+") translate(-300 -305)"}>
   <path d="M300 530C240 470 100 365 125 228C147 90 270 97 300 203C352 95 490 98 505 230C518 360 390 470 300 530Z" fill="#C94F68"/>
   <path d="M300 200Q270 110 248 43M360 205Q400 105 430 70M260 215Q185 145 154 110" stroke="#F39BA0" strokeWidth="36" strokeLinecap="round" fill="none"/>
   <path d="M280 205Q240 288 285 362Q320 413 358 465M342 206Q410 274 384 350" stroke="#EF9AA0" strokeWidth="18" fill="none" strokeLinecap="round"/>
  </g>
  <path d="M20 320h115l38-65 49 140 47-95 38 20h90l42-50 35 50h106" fill="none" stroke="#F5D3C8" strokeWidth="9" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={Math.max(0,800-(frame%82)*11)}/>
  <path d="M114 420q65 35 130 0t130 0t130 0" stroke="#F39BA0" strokeWidth="13" fill="none" opacity=".55" strokeLinecap="round"/>
  <text x="305" y="610" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900" letterSpacing="3">HEART · BLOOD VESSELS</text>
 </svg>;
};

const EyeAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const look=Math.sin(frame*.045)*9;
 return <svg width="650" height="650" viewBox="0 0 650 650" style={{position:"absolute",right:-20,top:450,filter:"drop-shadow(0 20px 24px #10162966)"}}>
  <path d="M40 260Q325 -5 610 260Q325 525 40 260Z" fill="#F3E6D8"/>
  <path d="M80 260Q325 45 570 260Q325 475 80 260Z" fill="#BADCD7"/>
  <circle cx="325" cy="260" r="150" fill="#76ADC1"/>
  <g transform={"translate("+look+" "+Math.sin(frame*.04)*4+")"}>
   <circle cx="325" cy="260" r="95" fill="#475D79"/><circle cx="325" cy="260" r="56" fill="#20283B"/><circle cx="359" cy="220" r="26" fill="#fff" opacity=".86"/>
  </g>
  {["#EEA4A5","#E8C46F","#83D0B0","#91B7ED"].map((c,i)=><g key={c} opacity={.5+.5*Math.sin(frame*.06+i)}><path d={"M"+(130+i*100)+" 92L"+(225+i*35)+" 190"} stroke={c} strokeWidth="11" strokeLinecap="round"/><circle cx={130+i*100} cy="92" r="10" fill={accent}/></g>)}
  <path d="M120 490h410" stroke="#FFFFFF" strokeWidth="2" opacity=".25"/>
  <text x="325" y="535" textAnchor="middle" fill="#FFF1E6" fontSize="20" fontWeight="900" letterSpacing="3">CONE CELLS · COLOUR SIGNALS</text>
</svg>;
};

const ColdAnatomy:React.FC<{frame:number}> = ({frame})=>{
 const pulse=.5+.5*Math.sin(frame*.1);
 return <svg width="650" height="650" viewBox="0 0 650 650" style={{position:"absolute",right:-12,top:455,filter:"drop-shadow(0 20px 24px #10162966)"}}>
  <path d="M45 145Q325 65 605 145V270Q325 335 45 270Z" fill="#E7B1A3"/>
  <path d="M45 270Q325 335 605 270V390Q325 460 45 390Z" fill="#D58B85"/>
  <path d="M45 390Q325 460 605 390V505H45Z" fill="#A76570"/>
  <path d="M80 365Q170 330 240 368T390 366T550 360" fill="none" stroke="#729EB8" strokeWidth={8+14*pulse} strokeLinecap="round"/>
  {Array.from({length:9},(_,i)=><g key={i} transform={"translate("+(95+i*58)+" "+(185+Math.sin(frame*.06+i)*7)+")"}><ellipse rx="15" ry="22" fill="#F8E4CF"/><circle cy="-5" r="7" fill="#C37C83"/></g>)}
  {Array.from({length:6},(_,i)=><path key={i} d={"M"+(130+i*75)+" 75l-18 -32m18 32l20 -32"} stroke="#C7EDFA" strokeWidth="8" strokeLinecap="round" opacity={.35+.5*pulse}/>)}
  <text x="325" y="575" textAnchor="middle" fill="#FFF1E6" fontSize="20" fontWeight="900" letterSpacing="3">SKIN · BLOOD VESSELS</text>
</svg>;
};

const ImmuneAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const x=110+((frame%220)/220)*350;
 const y=255+Math.sin(frame*.1)*45;
 return <svg width="650" height="660" viewBox="0 0 650 660" style={{position:"absolute",right:-5,top:455,filter:"drop-shadow(0 20px 24px #10221E66)"}}>
  <path d="M325 70L520 150 500 355Q435 485 325 550Q215 485 150 355L130 150Z" fill="#4B947D" opacity=".7"/>
  <path d="M325 120L470 185 450 345Q405 435 325 485Q245 435 200 345L180 185Z" fill="#2D5A53"/>
  <g transform={"translate("+x+" "+y+")"}>
   <circle r="58" fill="#F1D9C9"/><circle cx="-17" cy="-9" r="22" fill="#9C7D9B"/><circle cx="18" cy="17" r="18" fill="#9C7D9B"/>
   {Array.from({length:10},(_,i)=><path key={i} d={"M0 0L"+Math.cos(i*Math.PI/5)*80+" "+Math.sin(i*Math.PI/5)*80} stroke="#C7E7D7" strokeWidth="7" strokeLinecap="round"/>)}
   <circle cx="-23" cy="-24" r="5" fill="#FFF"/>
  </g>
  {Array.from({length:8},(_,i)=><g key={i} transform={"translate("+(540+Math.sin(frame*.045+i)*12)+" "+(135+i*47)+")"}><circle r="15" fill="#E9A4A2"/><circle cx="-4" cy="-4" r="4" fill="#A95B75"/></g>)}
  <path d="M55 315q35-75 70 0t70 0" stroke={accent} strokeWidth="8" fill="none"/>
  <text x="325" y="605" textAnchor="middle" fill="#E7F7E9" fontSize="20" fontWeight="900" letterSpacing="3">IMMUNE CELL · PATHOGEN</text>
</svg>;
};

const LifeAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const p=clamp((frame%100)/70);
 return <svg width="660" height="660" viewBox="0 0 660 660" style={{position:"absolute",right:-15,top:450,filter:"drop-shadow(0 20px 24px #160D1C66)"}}>
  {[{x:70,c:"#849CCB"},{x:360,c:accent}].map((a,i)=><g key={i} transform={"translate("+a.x+" 45)"}><circle cx="100" cy="75" r="36" fill="#E8C5A6"/><path d="M66 112Q100 95 134 112L155 270 128 292 100 205 74 292 46 270Z" fill={a.c}/><path d="M68 130l-44 93M132 130l44 93" stroke="#E8C5A6" strokeWidth="18" strokeLinecap="round"/><path d="M77 280l-15 105M125 280l18 105" stroke="#D9D9E4" strokeWidth="19" strokeLinecap="round"/></g>)}
  <path d="M55 500h550" stroke="#FFFFFF" strokeWidth="3" opacity=".3"/>
  <rect x="65" y="430" width={220*p} height="23" rx="11" fill="#849CCB"/>
  <rect x="355" y="410" width={240*p} height="23" rx="11" fill={accent}/>
  <text x="165" y="405" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900">68.4 YEARS</text>
  <text x="475" y="385" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900">73.8 YEARS</text>
</svg>;
};

const Anatomy:React.FC<{kind:string;frame:number;accent:string}> = ({kind,frame,accent})=>{
 if(kind==="smell") return <SmellAnatomy frame={frame} accent={accent}/>;
 if(kind==="heart") return <HeartAnatomy frame={frame}/>;
 if(kind==="eye") return <EyeAnatomy frame={frame} accent={accent}/>;
 if(kind==="cold") return <ColdAnatomy frame={frame}/>;
 if(kind==="immune") return <ImmuneAnatomy frame={frame} accent={accent}/>;
 if(kind==="life") return <LifeAnatomy frame={frame} accent={accent}/>;
 return <svg width="590" height="650" viewBox="0 0 590 650" style={{position:"absolute",right:0,top:460}}>
  <path d="M290 65Q175 135 190 285Q200 390 290 460Q380 390 390 285Q405 135 290 65Z" fill="#E6BFA3" opacity=".75"/>
  <path d="M290 115V445M230 195H350M230 285H350M245 375H335" stroke="#FFF0D8" strokeWidth="12" strokeLinecap="round" opacity=".65"/>
  <path d="M150 215Q290 100 430 215M150 330Q290 450 430 330" stroke={accent} strokeWidth="8" fill="none" opacity=".8"/>
  <text x="290" y="535" fill="#FFF1E6" textAnchor="middle" fontSize="23" fontWeight="900" letterSpacing="4">HUMAN BIOLOGY</text>
 </svg>;
};

/* Stable two-column composition: copy and character never sit inside the moving organ layer. */
const SceneStage:React.FC<{index:number;frame:number}> = ({index,frame})=>{
 const s=scenes[index];
 const local=frame-sceneFrame(index);
 const entrance=spring({frame:Math.max(0,local),fps:FPS,config:{damping:22,stiffness:90},durationInFrames:28});
 const titleOpacity=interpolate(entrance,[0,.8,1],[0,.8,1]);
 return <AbsoluteFill style={{overflow:"hidden",background:"linear-gradient(155deg,"+s.bg+",#1E202E 80%)"}}>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 30% 20%,#FFFFFF17,transparent 54%)"}}/>
  <div style={{position:"absolute",left:-110,top:-140,width:660,height:850,borderRadius:"50%",background:s.accent,opacity:.12,filter:"blur(100px)"}}/>
  <div style={{position:"absolute",right:-160,bottom:80,width:580,height:700,borderRadius:"50%",background:"#F6CBA2",opacity:.07,filter:"blur(100px)"}}/>
  <Atmosphere frame={frame} accent={s.accent} cold={s.kind==="cold"}/>
  <div style={{position:"absolute",left:0,right:0,bottom:0,height:250,background:"linear-gradient(180deg,#8E604D35,#231E2B)",borderTop:"5px solid #F7D2A122"}}/>
  {/* Title text is in the fixed safe area. No camera zoom or crop is applied to it. */}
  <div style={{position:"absolute",left:62,top:245,width:470,height:270,opacity:titleOpacity}}>
   <div style={{color:s.accent,fontSize:21,fontWeight:900,letterSpacing:4,marginBottom:25}}>{s.title}</div>
   <div style={{color:"#FFF1E4",fontSize:51,fontWeight:900,lineHeight:1.06,letterSpacing:-1.2,whiteSpace:"pre-line",maxWidth:470}}>{s.heading}</div>
   <div style={{marginTop:26,color:"#E9DED4",fontSize:20,fontWeight:500,lineHeight:1.4,maxWidth:430}}>{s.detail}</div>
  </div>
  {/* Character stays anchored in the left lower third, with readable silhouette. */}
  <div style={{position:"absolute",left:0,top:0,width:450,height:1660,pointerEvents:"none"}}>
   <ScientistPuppet frame={local} pose={s.pose} accent={s.accent}/>
  </div>
  {/* Organ diagrams live in their own right-side viewport; only the illustration itself animates. */}
  <div style={{position:"absolute",left:470,top:430,width:610,height:760,pointerEvents:"none",opacity:entrance,transform:"translateY("+interpolate(entrance,[0,1],[16,0])+"px)"}}>
   <Anatomy kind={s.kind} frame={local} accent={s.accent}/>
  </div>
  {/* Labels / values remain fixed even while cells and vessels move. */}
  <div style={{position:"absolute",left:475,right:60,top:1190,minHeight:76,padding:"17px 20px",borderRadius:16,background:"#211F2BCC",border:"1px solid "+s.accent+"77",color:"#F8EBDD",fontSize:20,fontWeight:900,letterSpacing:.6,display:"flex",alignItems:"center",justifyContent:"center",textAlign:"center"}}>
   {s.metric}
  </div>
  <div style={{position:"absolute",left:65,right:65,top:75,display:"flex",justifyContent:"space-between",color:"#F6E9D7",fontSize:17,fontWeight:900,letterSpacing:3}}>
   <Img src={staticFile("channel-logo.png")} style={{width:255,height:108,objectFit:"contain",objectPosition:"left center",filter:"drop-shadow(0 5px 14px #0008)"}}/><span style={{alignSelf:"center",padding:"12px 18px",border:"1px solid #FFFFFF38",borderRadius:999,background:"#101D2A88",fontSize:16,letterSpacing:2}}>{String(index).padStart(2,"0")} / 06</span>
  </div>
 </AbsoluteFill>;
};

const TornEdge:React.FC<{progress:number}> = ({progress})=>{
 const x=progress*1080;
 const path=Array.from({length:24},(_,i)=>"L"+(x+Math.sin(i*2.1)*9)+" "+(i*84)).join(" ");
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
  <path d={"M"+x+" 0"+path} stroke="#F1DFC5" strokeWidth="22" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(progress*Math.PI)}/>
  <path d={"M"+x+" 0"+path} stroke="#FFFFFF" strokeWidth="3" fill="none" opacity={.4*Math.sin(progress*Math.PI)}/>
 </svg>;
};

export const GalleryFacts:React.FC=()=>{
 const frame=useCurrentFrame();
 const time=frame/FPS;
 const index=scenes.reduce((a,s,i)=>time>=s.at?i:a,0);
 const current=narration[index];
 const speechProgress=clamp((time-current.start)/(current.end-current.start));
 const tokens=current.text.split(" ");
 const active=Math.min(tokens.length-1,Math.floor(speechProgress*tokens.length));
 const first=Math.max(0,Math.min(tokens.length-4,active-1));
 const visible=tokens.slice(first,first+4);
 const local=frame-sceneFrame(index);
 const wipe=index===0?1:clamp(local/18);
 const previous=Math.max(0,index-1);
 return <AbsoluteFill style={{background:"#181725",fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  {index>0&&wipe<1&&<AbsoluteFill><SceneStage index={previous} frame={frame-18}/></AbsoluteFill>}
  <div style={{position:"absolute",inset:0,clipPath:index>0&&wipe<1?"inset(0 "+((1-wipe)*100)+"% 0 0)":"none"}}>
   <SceneStage index={index} frame={frame}/>
  </div>
  {index>0&&wipe<1&&<TornEdge progress={wipe}/>}
  {/* Parchment captions are independent of scene movement and always remain in the safe area. */}
  <div style={{position:"absolute",left:70,right:70,bottom:84,minHeight:112,padding:"23px 28px",display:"flex",alignItems:"center",justifyContent:"center",background:"#F0DEC1",boxShadow:"0 14px 30px #100D17AA",clipPath:"polygon(1% 4%,4% 1%,9% 4%,14% 1%,20% 3%,26% 1%,33% 4%,40% 1%,47% 4%,54% 1%,61% 3%,68% 1%,75% 4%,82% 1%,89% 4%,95% 1%,99% 4%,100% 94%,96% 98%,91% 95%,84% 99%,77% 96%,70% 99%,63% 96%,56% 99%,49% 96%,42% 99%,35% 96%,28% 99%,21% 96%,14% 99%,7% 96%,2% 99%,0 92%)"}}>
   <div style={{fontSize:35,fontWeight:900,display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",textAlign:"center"}}>
    {visible.map((word,i)=><span key={first+i} style={{color:first+i===active?"#B8483B":"#46383B"}}>{word}</span>)}
   </div>
  </div>
  <div style={{position:"absolute",left:70,right:70,bottom:47,height:4,background:"#FFFFFF33",borderRadius:4,overflow:"hidden"}}>
   <div style={{height:4,width:(time/45*100)+"%",background:"#D88970",borderRadius:4}}/>
  </div>
  <Audio src={staticFile("voiceover.mp3")} volume={1}/>
  <Audio src={staticFile("ambient.wav")} volume={0.14}/>
  <Audio src={staticFile("sfx.wav")} volume={0.16}/>
 </AbsoluteFill>;
};
