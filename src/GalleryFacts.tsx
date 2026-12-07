import React from "react";
import {AbsoluteFill, Audio, interpolate, spring, staticFile, useCurrentFrame} from "remotion";

const FPS=30;
const BEAT=54; // change framing every 1.8 seconds
const scenes=[
 {at:0,title:"THE BIOLOGY EDIT",heading:"SIX FACTS.\nONE BODY.",accent:"#D9A16E",bg:"#50392F",pose:"present",kind:"intro"},
 {at:3.03,title:"THE SENSE OF SMELL",heading:"THE NOSE\nHAS A STORY.",accent:"#E7A09A",bg:"#5B403C",pose:"sniff",kind:"smell"},
 {at:12.98,title:"THE HEART",heading:"A HEARTBEAT\nIS NEVER STILL.",accent:"#F17C83",bg:"#542F43",pose:"hand",kind:"heart"},
 {at:18.39,title:"COLOUR VISION",heading:"SEEING IS A\nTEAM EFFORT.",accent:"#88C6DB",bg:"#344B60",pose:"look",kind:"eye"},
 {at:28.10,title:"TEMPERATURE",heading:"YOUR SKIN\nFEELS THE COLD.",accent:"#9ACFE0",bg:"#344D5D",pose:"shiver",kind:"cold"},
 {at:32.30,title:"IMMUNITY",heading:"DEFENCE HAS\nA TRADE-OFF.",accent:"#91D6B7",bg:"#294D45",pose:"guard",kind:"immune"},
 {at:37.10,title:"LONGEVITY",heading:"TIME CHANGES\nTHE AVERAGE.",accent:"#D7ACD4",bg:"#4C3B55",pose:"walk",kind:"life"},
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
const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
const sceneFrame=(i:number)=>scenes[i].at*FPS;

/* Floating dust, soft blooms and subtle depth haze. */
const Atmosphere:React.FC<{frame:number;accent:string;cold?:boolean}> = ({frame,accent,cold})=>{
 const particles=Array.from({length:36},(_,i)=>{
  const x=(i*139+Math.sin(frame*.012+i)*26+1080)%1080;
  const y=(i*91+frame*(cold?1.15:.32+i%4*.1))%1920;
  return <circle key={i} cx={x} cy={y} r={1.5+i%3*.7} fill={cold?"#DDF5FF":"#FFF0D9"} opacity={.14+.22*(.5+.5*Math.sin(frame*.05+i))}/>;
 });
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
  <defs><radialGradient id="sceneBloom"><stop offset="0" stopColor={accent} stopOpacity=".32"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient></defs>
  <ellipse cx={180+Math.sin(frame*.008)*70} cy="370" rx="400" ry="620" fill="url(#sceneBloom)"/>
  <ellipse cx={900+Math.cos(frame*.009)*70} cy="1360" rx="350" ry="540" fill="url(#sceneBloom)"/>
  {particles}
 </svg>;
};

/* A cut-out puppet built from independent SVG joints, not a static character image. */
const Puppet:React.FC<{frame:number;pose:string;accent:string}> = ({frame,pose,accent})=>{
 const gait=Math.sin(frame*.22);
 const bob=Math.sin(frame*.22)*7;
 const leftArm=pose==="sniff"?-48+Math.sin(frame*.13)*6:pose==="present"?-35+gait*10:pose==="shiver"?-58+Math.sin(frame*.75)*8:pose==="guard"?-38:pose==="walk"?gait*25:10+Math.sin(frame*.12)*8;
 const rightArm=pose==="sniff"?52+Math.sin(frame*.17)*6:pose==="present"?38-gait*9:pose==="shiver"?52-Math.sin(frame*.75)*8:pose==="guard"?40:pose==="walk"?-gait*25:-18+Math.sin(frame*.14)*8;
 const tilt=pose==="sniff"?-8+Math.sin(frame*.12)*3:pose==="look"?9+Math.sin(frame*.09)*4:pose==="shiver"?-5+Math.sin(frame*.8)*3:Math.sin(frame*.08)*4;
 const blink=frame%169<5;
 const mouth=pose==="sniff"?"M151 146q10 7 20 0":pose==="shiver"?"M151 146q10 -3 20 0":"M151 145q10 11 20 0";
 return <svg width="440" height="720" viewBox="0 0 340 550" style={{position:"absolute",left:18,top:1015,overflow:"visible",filter:"drop-shadow(0 26px 24px #100B1680)"}}>
  <g transform={"translate(0 "+bob+")"}>
   {/* legs: hip, knee, ankle and shoe pivots */}
   <g transform={"translate(125 370) rotate("+(-gait*22)+")"}>
    <path d="M0 0q-10 48 -7 95l-7 28q2 15 42 12l8-15-11-13-3-107Z" fill="#D0D1D9"/>
    <path d="M-15 487h52q14 0 17 12l-5 11h-67q-12-8 3-23Z" fill="#423844"/>
   </g>
   <g transform={"translate(195 370) rotate("+(gait*22)+")"}>
    <path d="M0 0q10 48 7 95l7 28q-2 15-42 12l-8-15 11-13 3-107Z" fill="#D0D1D9"/>
    <path d="M-15 487h52q14 0 17 12l-5 11h-67q-12-8 3-23Z" fill="#423844"/>
   </g>
   {/* torso */}
   <path d="M105 210Q160 182 215 210L234 378Q160 402 86 378Z" fill="#A96F64"/>
   <path d="M105 210Q160 190 215 210L208 285Q160 315 112 285Z" fill="#D49A7D" opacity=".55"/>
   <path d="M125 235q35 30 70 0" stroke="#F0C7AC" strokeWidth="7" opacity=".6" fill="none"/>
   {/* left shoulder / elbow / wrist */}
   <g transform={"translate(108 226) rotate("+leftArm+")"}>
    <path d="M0 0Q-30 20 -37 79L-24 104Q-4 100 8 83L17 30Z" fill="#E7BEA1"/>
    <g transform={"translate(-24 95) rotate("+(-leftArm*.42)+")"}>
     <path d="M0 0q-7 30 -9 53l12 18q15 -1 18 -17l-5-54Z" fill="#E7BEA1"/>
     <path d="M0 60q-13 5 -14 18q2 13 14 10l14-13q3-12-14-15Z" fill="#E7BEA1"/>
    </g>
   </g>
   {/* right shoulder / elbow / wrist */}
   <g transform={"translate(213 226) rotate("+rightArm+")"}>
    <path d="M0 0Q30 20 37 79L24 104Q4 100 -8 83L-17 30Z" fill="#E7BEA1"/>
    <g transform={"translate(24 95) rotate("+(-rightArm*.38)+")"}>
     <path d="M0 0q7 30 9 53l-12 18q-15-1-18-17l5-54Z" fill="#E7BEA1"/>
     <path d="M0 60q13 5 14 18q-2 13-14 10L-14 75q-3-12 14-15Z" fill="#E7BEA1"/>
    </g>
   </g>
   <path d="M142 178h36v52q-18 18-36 0Z" fill="#DDAF91"/>
   {/* face and hair are a separate head puppet */}
   <g transform={"translate(160 123) rotate("+tilt+")"}>
    <ellipse cx="0" cy="0" rx="63" ry="73" fill="#EBC9AA"/>
    <path d="M-62-15Q-68-78 0-82Q72-78 63-4L43-34Q2-53-45-20L-54 20Z" fill="#382D37"/>
    <path d="M-59-17Q-58-74 0-78Q55-78 61-20Q43-49 13-47Q-20-20-59-17Z" fill="#4B3740"/>
    <ellipse cx="-23" cy="7" rx="8" ry={blink?1:11} fill="#FFFDF8"/>
    <ellipse cx="23" cy="7" rx="8" ry={blink?1:11} fill="#FFFDF8"/>
    <circle cx="-22" cy="8" r="5" fill="#526E80"/><circle cx="24" cy="8" r="5" fill="#526E80"/>
    <circle cx="-20" cy="6" r="2.4" fill="#fff"/><circle cx="26" cy="6" r="2.4" fill="#fff"/>
    <ellipse cx="-42" cy="35" rx="12" ry="7" fill="#D98E83" opacity=".42"/><ellipse cx="42" cy="35" rx="12" ry="7" fill="#D98E83" opacity=".42"/>
    <path d={mouth} stroke="#995D5B" strokeWidth="4" fill="none" strokeLinecap="round"/>
    <path d="M-27-13q7-7 15-2M13-15q9-5 16 1" stroke="#59414A" strokeWidth="4" fill="none" strokeLinecap="round"/>
   </g>
   <path d="M144 235l16 25 16-25-8 118h-16Z" fill="#EBD5B8" opacity=".9"/>
   <path d="M140 340h40" stroke="#F6DDBE" strokeWidth="5" opacity=".75"/>
   <circle cx="160" cy="290" r="5" fill={accent}/>
  </g>
 </svg>;
};

/* Nose-to-brain pathway with animated receptor signals. */
const SmellAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 return <svg width="620" height="690" viewBox="0 0 620 690" style={{position:"absolute",right:-40,top:440,overflow:"visible",filter:"drop-shadow(0 22px 24px #15101A70)"}}>
  <defs><radialGradient id="brainFill"><stop offset="0" stopColor="#F4D5C8"/><stop offset="1" stopColor="#D88F91"/></radialGradient></defs>
  <path d="M95 275Q45 220 92 165Q96 92 169 111Q218 45 274 101Q341 47 383 120Q462 99 470 183Q534 222 482 286Q493 349 417 365Q364 424 305 383Q242 424 206 366Q116 382 95 275Z" fill="url(#brainFill)"/>
  <path d="M145 169q-40 52 8 84m38-104q-36 52 4 88m48-107q-23 51 10 87m51-73q-33 48 5 89m61-47q-25 43 13 77M170 282q-28 47 15 76m57-75q-28 43 7 83m61-77q-24 39 10 63" fill="none" stroke="#AC6977" strokeWidth="10" strokeLinecap="round" opacity=".58"/>
  <path d="M270 371Q269 427 309 450L350 430Q380 394 378 364" fill="#D98F8A"/>
  <path d="M320 438Q350 470 385 450Q411 440 436 457" stroke="#F5D5C5" strokeWidth="15" fill="none" strokeLinecap="round"/>
  {Array.from({length:8},(_,i)=><circle key={i} cx={128+i*43} cy={210+Math.sin(frame*.13+i)*13} r={5+i%3*2} fill={accent} opacity={.4+.6*Math.sin(frame*.08+i)**2}/>)}
  {Array.from({length:4},(_,i)=><circle key={"signal"+i} cx={440+((frame*2+i*70)%110)} cy={230+i*32+Math.sin(frame*.09+i)*5} r="8" fill="#FFE3A8" opacity=".9"/>)}
  <text x="300" y="535" textAnchor="middle" fill="#FFF1E6" fontSize="22" fontWeight="900" letterSpacing="4">OLFACTORY BULB</text>
  <text x="300" y="570" textAnchor="middle" fill="#F3C5B6" fontSize="17" fontWeight="700" letterSpacing="3">SMELL SIGNALS</text>
 </svg>;
};

const HeartAnatomy:React.FC<{frame:number}> = ({frame})=>{
 const beat=1+Math.pow(Math.max(0,Math.sin(frame*.22)),8)*.1;
 return <svg width="650" height="690" viewBox="0 0 650 690" style={{position:"absolute",right:-30,top:440,filter:"drop-shadow(0 22px 26px #100A18)"}}>
  <g transform={"translate(310 300) scale("+beat+") translate(-310 -300)"}>
   <path d="M310 530C240 470 100 365 125 228C147 90 270 97 310 203C352 95 490 98 505 230C518 360 390 470 310 530Z" fill="#C94F68"/>
   <path d="M310 200Q270 110 248 43M360 205Q400 105 430 70M260 215Q185 145 154 110" stroke="#F39BA0" strokeWidth="36" strokeLinecap="round" fill="none"/>
   <path d="M280 205Q240 288 285 362Q320 413 358 465M342 206Q410 274 384 350" stroke="#EF9AA0" strokeWidth="18" fill="none" strokeLinecap="round"/>
  </g>
  <path d="M20 320h115l38-65 49 140 47-95 38 20h90l42-50 35 50h106" fill="none" stroke="#F5D3C8" strokeWidth="9" strokeLinecap="round" strokeDasharray="800" strokeDashoffset={Math.max(0,800-(frame%82)*11)}/>
  <text x="315" y="620" textAnchor="middle" fill="#FFF1E6" fontSize="22" fontWeight="900" letterSpacing="4">HEART IN MOTION</text>
 </svg>;
};

const EyeAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const look=Math.sin(frame*.055)*12;
 return <svg width="680" height="650" viewBox="0 0 680 650" style={{position:"absolute",right:-50,top:460,filter:"drop-shadow(0 22px 25px #101629)"}}>
  <path d="M45 265Q330 -5 625 265Q330 535 45 265Z" fill="#F3E6D8"/>
  <path d="M85 265Q330 45 585 265Q330 485 85 265Z" fill="#BADCD7"/>
  <circle cx="330" cy="265" r="155" fill="#76ADC1"/>
  <g transform={"translate("+look+" "+Math.sin(frame*.05)*5+")"}>
   <circle cx="330" cy="265" r="98" fill="#475D79"/><circle cx="330" cy="265" r="58" fill="#20283B"/><circle cx="364" cy="225" r="27" fill="#fff" opacity=".86"/>
  </g>
  {["#EEA4A5","#E8C46F","#83D0B0","#91B7ED"].map((c,i)=><g key={c} opacity={.5+.5*Math.sin(frame*.08+i)}><path d={"M"+(150+i*100)+" 95L"+(240+i*35)+" 190"} stroke={c} strokeWidth="12" strokeLinecap="round"/><circle cx={150+i*100} cy="95" r="11" fill={accent}/></g>)}
  <text x="335" y="560" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900" letterSpacing="4">CONE CELLS · COLOUR SIGNALS</text>
 </svg>;
};

const ColdAnatomy:React.FC<{frame:number}> = ({frame})=>{
 const pulse=.5+.5*Math.sin(frame*.13);
 return <svg width="680" height="670" viewBox="0 0 680 670" style={{position:"absolute",right:-65,top:460,filter:"drop-shadow(0 22px 25px #101629)"}}>
  <path d="M55 155Q330 75 625 155V285Q330 350 55 285Z" fill="#E7B1A3"/>
  <path d="M55 285Q330 350 625 285V410Q330 480 55 410Z" fill="#D58B85"/>
  <path d="M55 410Q330 480 625 410V535H55Z" fill="#A76570"/>
  <path d="M95 380Q180 340 245 382T390 380T540 375" fill="none" stroke="#729EB8" strokeWidth={mix(8,25,pulse)} strokeLinecap="round"/>
  {Array.from({length:10},(_,i)=><g key={i} transform={"translate("+(100+i*52)+" "+(200+Math.sin(frame*.08+i)*9)+")"}><ellipse rx="16" ry="23" fill="#F8E4CF"/><circle cy="-5" r="8" fill="#C37C83"/></g>)}
  {Array.from({length:6},(_,i)=><path key={"ice"+i} d={"M"+(145+i*75)+" 85l-20 -35m20 35l22 -34"} stroke="#C7EDFA" strokeWidth="9" strokeLinecap="round" opacity={.4+.55*pulse}/>)}
  <text x="340" y="605" textAnchor="middle" fill="#FFF1E6" fontSize="21" fontWeight="900" letterSpacing="4">SKIN · BLOOD VESSELS</text>
 </svg>;
};

const ImmuneAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const x=95+(frame%155)/155*440;
 const y=265+Math.sin(frame*.14)*65;
 return <svg width="700" height="680" viewBox="0 0 700 680" style={{position:"absolute",right:-70,top:450,filter:"drop-shadow(0 22px 24px #10221E)"}}>
  <path d="M360 78L550 155 528 365Q465 500 360 560Q255 500 192 365L170 155Z" fill="#4B947D" opacity=".7"/>
  <path d="M360 127L500 190 480 350Q430 455 360 495Q290 455 240 350L220 190Z" fill="#2D5A53"/>
  <g transform={"translate("+x+" "+y+")"}>
   <circle r="62" fill="#F1D9C9"/><circle cx="-18" cy="-9" r="24" fill="#9C7D9B"/><circle cx="18" cy="17" r="19" fill="#9C7D9B"/>
   {Array.from({length:10},(_,i)=><path key={i} d={"M0 0L"+Math.cos(i*Math.PI/5)*88+" "+Math.sin(i*Math.PI/5)*88} stroke="#C7E7D7" strokeWidth="8" strokeLinecap="round"/>)}
   <circle cx="-25" cy="-27" r="5" fill="#FFF"/>
  </g>
  {Array.from({length:9},(_,i)=><g key={"pathogen"+i} transform={"translate("+(570+Math.sin(frame*.07+i)*16)+" "+(135+i*44)+")"}><circle r="17" fill="#E9A4A2"/><circle cx="-5" cy="-4" r="5" fill="#A95B75"/><circle cx="6" cy="6" r="4" fill="#A95B75"/></g>)}
  <path d="M55 315q35-90 74 0t74 0" stroke={accent} strokeWidth="9" fill="none"/>
  <text x="360" y="625" textAnchor="middle" fill="#E7F7E9" fontSize="21" fontWeight="900" letterSpacing="4">IMMUNE CELL · PATHOGEN</text>
 </svg>;
};

const LifeAnatomy:React.FC<{frame:number;accent:string}> = ({frame,accent})=>{
 const p=clamp((frame%100)/75);
 return <svg width="680" height="680" viewBox="0 0 680 680" style={{position:"absolute",right:-55,top:450,filter:"drop-shadow(0 20px 24px #160D1C)"}}>
  {[{x:95,c:"#849CCB"},{x:390,c:accent}].map((a,i)=><g key={i} transform={"translate("+a.x+" 60)"}><circle cx="100" cy="75" r="38" fill="#E8C5A6"/><path d="M65 115Q100 95 135 115L160 280 128 300 100 208 75 300 42 280Z" fill={a.c}/><path d="M68 132l-45 100M132 132l47 100" stroke="#E8C5A6" strokeWidth="19" strokeLinecap="round"/><path d="M78 290l-17 112M125 290l20 112" stroke="#D9D9E4" strokeWidth="20" strokeLinecap="round"/></g>)}
  <path d="M75 535h535" stroke="#FFFFFF" strokeWidth="4" opacity=".28"/>
  <rect x="95" y="470" width={220*p} height="23" rx="11" fill="#849CCB"/>
  <rect x="380" y="450" width={245*p} height="23" rx="11" fill={accent}/>
  <text x="190" y="445" textAnchor="middle" fill="#FFF1E6" fontSize="22" fontWeight="900">68.4 YEARS</text>
  <text x="500" y="425" textAnchor="middle" fill="#FFF1E6" fontSize="22" fontWeight="900">73.8 YEARS</text>
 </svg>;
};

const Anatomy:React.FC<{kind:string;frame:number;accent:string}> = ({kind,frame,accent})=>{
 if(kind==="smell") return <SmellAnatomy frame={frame} accent={accent}/>;
 if(kind==="heart") return <HeartAnatomy frame={frame}/>;
 if(kind==="eye") return <EyeAnatomy frame={frame} accent={accent}/>;
 if(kind==="cold") return <ColdAnatomy frame={frame}/>;
 if(kind==="immune") return <ImmuneAnatomy frame={frame} accent={accent}/>;
 if(kind==="life") return <LifeAnatomy frame={frame} accent={accent}/>;
 return <svg width="630" height="670" viewBox="0 0 630 670" style={{position:"absolute",right:-5,top:455}}>
  <path d={Array.from({length:30},(_,i)=>{const x=70+i*17;const y=95+Math.sin(i*.4+frame*.035)*105;return (i?"L":"M")+x+" "+y;}).join(" ")} stroke="#F0D5AB" strokeWidth="17" fill="none" opacity=".85"/>
  <path d={Array.from({length:30},(_,i)=>{const x=70+i*17;const y=470-Math.sin(i*.4+frame*.035)*105;return (i?"L":"M")+x+" "+y;}).join(" ")} stroke="#D58C82" strokeWidth="17" fill="none" opacity=".75"/>
  {Array.from({length:9},(_,i)=><circle key={i} cx={100+i*50} cy={280+Math.sin(frame*.07+i)*35} r="13" fill="#F2D7AE"/>)}
  <text x="315" y="575" fill="#FFF1E6" textAnchor="middle" fontSize="24" fontWeight="900" letterSpacing="5">BIOLOGY · NOT MYTH</text>
 </svg>;
};

const SceneStage:React.FC<{index:number;frame:number}> = ({index,frame})=>{
 const s=scenes[index];
 const local=frame-sceneFrame(index);
 const beat=Math.floor(Math.max(0,local)/BEAT)%3;
 const phase=Math.max(0,local)%BEAT;
 const move=spring({frame:phase,fps:FPS,config:{damping:21,stiffness:74,mass:1},durationInFrames:34});
 const zoom=mix([1,1.12,1.23][(beat+2)%3],[1,1.12,1.23][beat],move);
 const panX=mix([0,-30,32][(beat+2)%3],[0,-30,32][beat],move);
 const panY=mix([0,14,-22][(beat+2)%3],[0,14,-22][beat],move);
 const inFrame=spring({frame:Math.max(0,local),fps:FPS,config:{damping:18,stiffness:105},durationInFrames:28});
 return <AbsoluteFill style={{overflow:"hidden",background:"linear-gradient(155deg,"+s.bg+",#1E202E 78%)"}}>
  <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 30% 20%,#FFFFFF18,transparent 50%)"}}/>
  <div style={{position:"absolute",left:-120,top:-150,width:720,height:950,borderRadius:"50%",background:s.accent,opacity:.14,filter:"blur(100px)",transform:"translate("+Math.sin(frame*.01)*35+"px,"+Math.cos(frame*.013)*25+"px)"}}/>
  <div style={{position:"absolute",right:-170,bottom:140,width:660,height:740,borderRadius:"50%",background:"#F6CBA2",opacity:.09,filter:"blur(110px)"}}/>
  <Atmosphere frame={frame} accent={s.accent} cold={s.kind==="cold"}/>
  {/* Background silhouettes drift at a slower rate than foreground. */}
  <div style={{position:"absolute",left:0,top:0,width:"100%",height:"100%",transform:"translateX("+Math.sin(frame*.018)*18+"px)",opacity:.13}}>
   <div style={{position:"absolute",right:80,top:270,width:210,height:650,borderRadius:"50% 50% 18% 18%",background:"#F5D8B4",filter:"blur(25px)"}}/>
   <div style={{position:"absolute",left:370,top:410,width:145,height:450,borderRadius:"50%",background:s.accent,filter:"blur(35px)"}}/>
  </div>
  <div style={{position:"absolute",left:0,right:0,bottom:0,height:260,background:"linear-gradient(180deg,#8E604D44,#231E2B)",borderTop:"5px solid #F7D2A122"}}/>
  <div style={{position:"absolute",inset:0,transform:"translate("+panX+"px,"+panY+"px) scale("+zoom+")",transformOrigin:"50% 48%"}}>
   <div style={{position:"absolute",left:56,top:250,color:s.accent,fontSize:23,fontWeight:900,letterSpacing:5,opacity:inFrame,transform:"translateY("+mix(25,0,inFrame)+"px)"}}>{s.title}</div>
   <div style={{position:"absolute",left:55,top:310,width:520,color:"#FFF1E4",fontSize:55,fontWeight:900,lineHeight:1.04,letterSpacing:-1.5,whiteSpace:"pre-line",opacity:inFrame,transform:"translateY("+mix(34,0,inFrame)+"px)"}}>{s.heading}</div>
   <Puppet frame={local} pose={s.pose} accent={s.accent}/>
   <Anatomy kind={s.kind} frame={local} accent={s.accent}/>
   {index>0&&<div style={{position:"absolute",left:68,top:920,padding:"12px 18px",borderRadius:14,background:"#211F2BCC",border:"1px solid "+s.accent+"77",color:"#F8EBDD",fontSize:20,fontWeight:900,letterSpacing:1,transform:"translateY("+Math.sin(frame*.09)*8+"px)"}}>
    {index===1?"SMELL → SIGNAL":index===2?"PULSE → RHYTHM":index===3?"LIGHT → RETINA":index===4?"COLD → VESSELS":index===5?"CELLS → RESPONSE":"LIFE EXPECTANCY"}
   </div>}
  </div>
  {/* Foreground haze moves independently, adding a 2.5D parallax layer. */}
  <div style={{position:"absolute",left:-100,bottom:175,width:1280,height:145,background:"linear-gradient(180deg,#F2C49A10,#151521A8)",filter:"blur(28px)",transform:"translateX("+Math.sin(frame*.026)*20+"px)"}}/>
 </AbsoluteFill>;
};

const TornEdge:React.FC<{progress:number}> = ({progress})=>{
 const x=progress*1080;
 const path=Array.from({length:24},(_,i)=>"L"+(x+Math.sin(i*2.1)*10)+" "+(i*84)).join(" ");
 return <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0,pointerEvents:"none"}}>
  <path d={"M"+x+" 0"+path} stroke="#F1DFC5" strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(progress*Math.PI)}/>
  <path d={"M"+x+" 0"+path} stroke="#FFFFFF" strokeWidth="3" fill="none" opacity={.45*Math.sin(progress*Math.PI)}/>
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
  {/* Parchment caption strip: compact phrases, one word highlighted in brick red. */}
  <div style={{position:"absolute",left:70,right:70,bottom:84,minHeight:112,padding:"23px 28px",display:"flex",alignItems:"center",justifyContent:"center",background:"#F0DEC1",boxShadow:"0 14px 30px #100D17AA",clipPath:"polygon(1% 4%,4% 1%,9% 4%,14% 1%,20% 3%,26% 1%,33% 4%,40% 1%,47% 4%,54% 1%,61% 3%,68% 1%,75% 4%,82% 1%,89% 4%,95% 1%,99% 4%,100% 94%,96% 98%,91% 95%,84% 99%,77% 96%,70% 99%,63% 96%,56% 99%,49% 96%,42% 99%,35% 96%,28% 99%,21% 96%,14% 99%,7% 96%,2% 99%,0 92%)"}}>
   <div style={{fontSize:35,fontWeight:900,display:"flex",gap:12,flexWrap:"wrap",justifyContent:"center",textAlign:"center"}}>
    {visible.map((word,i)=><span key={first+i} style={{color:first+i===active?"#B8483B":"#46383B"}}>{word}</span>)}
   </div>
  </div>
  <div style={{position:"absolute",top:58,left:64,right:64,display:"flex",justifyContent:"space-between",fontSize:18,fontWeight:900,letterSpacing:4,color:"#F6E9D7",textShadow:"0 2px 10px #0008"}}>
   <span>THE BIOLOGY EDIT</span><span>{String(Math.floor(time)).padStart(2,"0")} / 45</span>
  </div>
  <div style={{position:"absolute",left:70,right:70,bottom:46,height:4,background:"#FFFFFF33",borderRadius:4,overflow:"hidden"}}>
   <div style={{height:4,width:(time/45*100)+"%",background:"#D88970",borderRadius:4}}/>
  </div>
  <Audio src={staticFile("voiceover.mp3")} volume={1}/>
  <Audio src={staticFile("ambient.wav")} volume={0.14}/>
  <Audio src={staticFile("sfx.wav")} volume={0.18}/>
 </AbsoluteFill>;
};
