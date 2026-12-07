import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
} from "remotion";

const FPS = 30;
const DURATION = 45;
const STEP = 1080;
const TRANSITION_FRAMES = 42;

const scenes = [
  {at:0, title:"THE BIOLOGY EDIT", kicker:"SIX SCIENCE-BACKED FACTS", headline:"WOMEN AREN'T\nONE-SIZE-FITS-ALL", detail:"A closer look at the averages — and the important caveats.", accent:"#D7A7FF", type:"intro"},
  {at:3.03, title:"01 / THE SENSE OF SMELL", kicker:"A SMALL STUDY", headline:"MORE CELLS IN THE\nOLFACTORY BULBS", detail:"Female samples had roughly 40–50% more cells in one study. That does not prove everyone has a stronger sense of smell.", accent:"#F6B8A5", type:"smell"},
  {at:12.98, title:"02 / THE HEART", kicker:"ONE LARGE DATASET", headline:"A SMALL DIFFERENCE\nIN RESTING PULSE", detail:"The dataset averaged about 76 BPM for women and 73 BPM for men. Averages vary by age, fitness and context.", accent:"#FF7E9F", type:"heart"},
  {at:18.39, title:"03 / COLOUR VISION", kicker:"A RARE POSSIBILITY", headline:"A FOURTH CONE TYPE?", detail:"Some people — often women — may have an extra cone type. It does not automatically mean better colour vision.", accent:"#8FD5FF", type:"eye"},
  {at:28.10, title:"04 / TEMPERATURE", kicker:"AVERAGE SENSATION", headline:"COOL ROOMS CAN\nFEEL DIFFERENT", detail:"Women tend to report feeling colder in cool environments on average. Individual differences are substantial.", accent:"#8CC9E8", type:"cold"},
  {at:32.30, title:"05 / IMMUNITY", kicker:"A TRADE-OFF", headline:"STRONGER RESPONSE.\nMORE AUTOIMMUNE RISK.", detail:"Stronger immune responses can help fight infection — but are also linked with greater autoimmune susceptibility.", accent:"#8BE0C1", type:"immune"},
  {at:37.10, title:"06 / LONGEVITY", kicker:"GLOBAL ESTIMATE · 2021", headline:"WOMEN LIVE LONGER\nON AVERAGE", detail:"Global life expectancy was about 73.8 years for women and 68.4 for men — a gap of roughly 5.4 years.", accent:"#E5B7FF", type:"life"},
];

const narration = [
  {start:0,end:3.03,text:"Here are six science-backed facts about women."},
  {start:3.03,end:12.98,text:"A small study found around forty to fifty percent more cells in the olfactory bulbs of its female participants. That does not mean every woman has a stronger sense of smell."},
  {start:12.98,end:18.39,text:"In one large heart-rate dataset, women's average resting pulse was a few beats higher."},
  {start:18.39,end:28.10,text:"Some people, often women, may have a fourth cone type involved in colour vision. This is rare, and it does not guarantee enhanced colour perception."},
  {start:28.10,end:32.30,text:"Women tend to feel colder in cool environments, on average."},
  {start:32.30,end:37.10,text:"Their immune responses can be stronger, but that can also raise autoimmune risk."},
  {start:37.10,end:45,text:"And globally, women live about five years longer than men. Biology is complicated, and averages never describe everyone."},
];

const clamp = (n:number) => Math.max(0,Math.min(1,n));
const mix = (a:number,b:number,p:number) => a+(b-a)*p;

const cameraAt = (frame:number) => {
  const t=frame/FPS;
  const index=scenes.reduce((a,s,i)=>t>=s.at?i:a,0);
  if(index===0) return 0;
  const transitionStart=scenes[index].at*FPS;
  const progress=spring({
    frame:Math.max(0,frame-transitionStart),
    fps:FPS,
    config:{damping:21,stiffness:76,mass:1.05},
    durationInFrames:TRANSITION_FRAMES,
  });
  return (index-1)*STEP+progress*STEP;
};

const Atmosphere:React.FC<{frame:number;accent:string}> = ({frame,accent}) => {
  const specks=Array.from({length:30},(_,i)=>{
    const x=(i*137.5+Math.sin(frame*.012+i)*23)%1080;
    const y=(i*83+frame*(.35+(i%4)*.12))%1920;
    const opacity=.14+.22*(.5+.5*Math.sin(frame*.045+i));
    const size=2+(i%3);
    return <circle key={i} cx={x} cy={y} r={size} fill={i%4===0?accent:"#FFFFFF"} opacity={opacity}/>;
  });
  return <svg style={{position:"absolute",inset:0,pointerEvents:"none"}} width="1080" height="1920" viewBox="0 0 1080 1920">
    <defs>
      <radialGradient id="ambientGlow"><stop offset="0" stopColor={accent} stopOpacity=".18"/><stop offset="1" stopColor={accent} stopOpacity="0"/></radialGradient>
    </defs>
    <ellipse cx={180+Math.sin(frame*.008)*100} cy="420" rx="420" ry="620" fill="url(#ambientGlow)"/>
    <ellipse cx={910+Math.cos(frame*.009)*90} cy="1300" rx="330" ry="510" fill="url(#ambientGlow)"/>
    {specks}
  </svg>;
};

const Illustration:React.FC<{type:string;accent:string;frame:number}> = ({type,accent,frame}) => {
  const stroke="#F6F1EA";
  const beat=1+Math.sin(frame*.24)*.035;
  const drift=Math.sin(frame*.055)*8;
  if(type==="smell") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <path d="M110 260 C145 120 265 70 390 125 C470 160 455 255 365 280 C300 300 240 355 155 330Z" fill="#F0C6B7" stroke={stroke} strokeWidth="10"/>
    <path d="M155 290 C215 220 280 185 380 185" stroke="#9B667D" strokeWidth="12" fill="none" strokeLinecap="round"/>
    {Array.from({length:14},(_,i)=><circle key={i} cx={190+(i%5)*45} cy={190+Math.floor(i/5)*48+Math.sin(frame*.08+i)*4} r={6+2*Math.sin(frame*.1+i)} fill={accent}/>)}
    <g transform={"translate(0 "+drift+")"} stroke={accent} strokeWidth="9" fill="none" strokeLinecap="round"><path d="M410 100q60-45 95 0M420 145q55-32 80 5M430 190q40-20 62 8"/></g>
  </svg>;
  if(type==="heart") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <g transform={"translate(280 220) scale("+beat+") translate(-280 -220)"}>
      <path d="M280 350 C60 220 105 55 220 85 C270 98 280 150 280 150 C280 150 300 95 355 85 C475 55 510 220 280 350Z" fill={accent} stroke={stroke} strokeWidth="10"/>
    </g>
    <path d="M75 220h95l35-70 50 145 50-100 35 25h145" stroke="#1B1B2A" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="720" strokeDashoffset={Math.max(0,720-(frame%90)*9)}/>
  </svg>;
  if(type==="eye") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <path d="M55 220 Q280 -5 505 220 Q280 445 55 220Z" fill="#F4F2ED" stroke={stroke} strokeWidth="10"/>
    <circle cx="280" cy="220" r="112" fill="#83B9D7"/>
    <g transform={"translate("+Math.sin(frame*.06)*13+" "+Math.cos(frame*.06)*5+")"}>
      <circle cx="280" cy="220" r="68" fill="#25283C"/><circle cx="305" cy="190" r="24" fill="#fff"/>
    </g>
    <g>{["#F28B82","#F6C76A","#8BD4B7","#9C9BFA"].map((c,i)=><rect key={c} x={125+i*85} y="365" width="38" height="22" rx="11" fill={c} opacity={.65+.35*Math.sin(frame*.08+i)}/>)}</g>
  </svg>;
  if(type==="cold") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <rect x="110" y="48" width="340" height="340" rx="42" fill="#29364C" stroke={stroke} strokeWidth="8"/>
    <g transform={"rotate("+Math.sin(frame*.025)*12+" 280 205)"} stroke={accent} strokeWidth="18" strokeLinecap="round"><path d="M280 95v220M170 205h220M202 127l156 156M358 127L202 283"/></g>
    <circle cx="280" cy="205" r="38" fill={stroke}/><path d="M280 205v-76" stroke="#29364C" strokeWidth="12" strokeLinecap="round"/>
  </svg>;
  if(type==="immune") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <g transform={"translate(0 "+drift+")"}>
      <path d="M280 35L430 95 410 260Q360 350 280 395 200 350 150 260L130 95Z" fill="#3B786D" stroke={stroke} strokeWidth="10"/>
      <path d="M210 220l48 50 100-120" stroke={accent} strokeWidth="24" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </g>
    {[[110,130,24],[450,300,18],[440,100,12],[90,320,10],[480,180,13]].map((v,i)=><circle key={i} cx={v[0]+Math.sin(frame*.05+i)*10} cy={v[1]+Math.cos(frame*.045+i)*10} r={v[2]} fill={accent} opacity=".8"/>)}
  </svg>;
  if(type==="life") return <svg viewBox="0 0 560 440" width="100%" height="100%">
    <text x="65" y="95" fill={stroke} fontSize="28" fontWeight="700">MEN</text>
    <rect x="65" y="120" width={330*clamp((frame%80)/48)} height="54" rx="18" fill="#6F8FC9"/>
    <text x="65" y="240" fill={stroke} fontSize="28" fontWeight="700">WOMEN</text>
    <rect x="65" y="265" width={365*clamp((frame%80)/48)} height="54" rx="18" fill={accent}/>
    <text x="420" y="160" fill={stroke} fontSize="28" fontWeight="800">68.4</text><text x="450" y="305" fill={stroke} fontSize="28" fontWeight="800">73.8</text>
  </svg>;
  return <svg viewBox="0 0 560 440" width="100%" height="100%"><circle cx="280" cy="180" r={110+Math.sin(frame*.08)*5} fill={accent}/><path d="M205 180h150M280 105v150" stroke="#242337" strokeWidth="18" strokeLinecap="round"/><circle cx="280" cy="180" r="160" fill="none" stroke={stroke} strokeWidth="3" opacity=".4"/></svg>;
};

const Character:React.FC<{frame:number;accent:string}> = ({frame,accent}) => {
  const bob=Math.sin(frame*.22)*6;
  const armA=Math.sin(frame*.22)*13;
  const armB=-armA;
  const legA=Math.sin(frame*.22)*9;
  const legB=-legA;
  const blink=frame%173<5;
  return <svg width="170" height="240" viewBox="0 0 170 240" style={{overflow:"visible",filter:"drop-shadow(0 12px 14px #0006)"}}>
    <g transform={"translate(0 "+bob+")"}>
      <path d="M48 204l-4 22M113 204l4 22" stroke="#D8D7E4" strokeWidth="17" strokeLinecap="round"/>
      <g transform={"rotate("+legA+" 58 184)"}><path d="M58 175l-8 42M50 217h-20" stroke="#D8D7E4" strokeWidth="17" strokeLinecap="round"/></g>
      <g transform={"rotate("+legB+" 108 184)"}><path d="M108 175l8 42M116 217h20" stroke="#D8D7E4" strokeWidth="17" strokeLinecap="round"/></g>
      <path d="M42 82Q77 67 112 82L125 160H30Z" fill="#9C7AC6"/>
      <g transform={"rotate("+armA+" 43 92)"}><path d="M43 92L18 146" stroke="#E8C7AE" strokeWidth="15" strokeLinecap="round"/></g>
      <g transform={"rotate("+armB+" 111 92)"}><path d="M111 92l25 54" stroke="#E8C7AE" strokeWidth="15" strokeLinecap="round"/></g>
      <circle cx="77" cy="42" r="30" fill="#E8C7AE"/>
      <path d="M47 40Q42 2 78 8Q115 4 108 50L98 34Q72 24 48 52Z" fill="#242334"/>
      <path d={blink?"M62 44h9M83 44h9":"M64 44q3 -4 6 0M84 44q3 -4 6 0"} stroke="#242334" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M70 60q8 8 16 0" stroke="#9E6670" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <circle cx="135" cy="106" r="5" fill={accent} opacity=".8"/>
    </g>
  </svg>;
};

const Scene:React.FC<{i:number;frame:number}> = ({i,frame}) => {
  const s=scenes[i];
  const local=frame-s.at*FPS;
  const enter=spring({frame:Math.max(0,local),fps:FPS,config:{damping:17,stiffness:95,mass:.85},durationInFrames:34});
  const lift=mix(70,0,enter);
  const rotate=mix(5,0,enter);
  const scale=mix(.90,1,enter);
  const blur=mix(12,0,enter);
  const shimmer=(frame%150)/150;
  return <div style={{
    position:"absolute",left:i*STEP+90,top:270,width:900,height:1320,
    opacity:enter,
    transform:"perspective(1600px) translate3d(0,"+lift+"px,0) rotateY("+rotate+"deg) scale("+scale+")",
    filter:"blur("+blur+"px)",
    transformOrigin:"center center",
  }}>
    <div style={{position:"absolute",inset:0,borderRadius:38,background:"linear-gradient(145deg,#29283C,#222235)",border:"1px solid #FFFFFF22",boxShadow:"0 32px 80px #0008,0 0 65px "+s.accent+"22",overflow:"hidden"}}>
      <div style={{position:"absolute",top:0,left:0,right:0,height:10,background:"linear-gradient(90deg,"+s.accent+",#FFFFFF,"+s.accent+")",backgroundSize:"240% 100%",backgroundPosition:(shimmer*100)+"% 50%"}}/>
      <div style={{position:"absolute",top:52,left:62,right:62,display:"flex",justifyContent:"space-between",alignItems:"center",color:"#AFAFC1",fontSize:19,fontWeight:800,letterSpacing:3}}><span>FIELD NOTES / 2026</span><span>{String(i).padStart(2,"0")} — 06</span></div>
      <div style={{position:"absolute",top:142,left:62,right:62,color:s.accent,fontSize:23,fontWeight:900,letterSpacing:3,transform:"translateX("+mix(32,0,enter)+"px)",opacity:enter}}>{s.title}</div>
      <div style={{position:"absolute",top:205,left:62,right:62,color:"#F6F1EA",fontSize:56,fontWeight:900,lineHeight:1.08,letterSpacing:-1.5,whiteSpace:"pre-line",transform:"translateY("+mix(30,0,enter)+"px)"}}>{s.headline}</div>
      <div style={{position:"absolute",top:390,left:65,width:770,height:420,display:"flex",alignItems:"center",justifyContent:"center",transform:"translateY("+Math.sin(frame*.035)*7+"px) scale("+mix(.88,1,enter)+")"}}><Illustration type={s.type} accent={s.accent} frame={local}/></div>
      <div style={{position:"absolute",top:840,left:62,right:62,height:2,background:"#FFFFFF24"}}/>
      <div style={{position:"absolute",top:880,left:62,right:62,color:s.accent,fontSize:20,fontWeight:900,letterSpacing:2,opacity:enter}}>{s.kicker}</div>
      <div style={{position:"absolute",top:930,left:62,right:62,color:"#E1DFE9",fontSize:29,fontWeight:500,lineHeight:1.38,opacity:interpolate(enter,[0,.8,1],[0,0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"}),transform:"translateY("+mix(18,0,enter)+"px)"}}>{s.detail}</div>
      <div style={{position:"absolute",bottom:48,left:62,right:62,display:"flex",justifyContent:"space-between",color:"#9D9CAF",fontSize:17,fontWeight:700,letterSpacing:2}}><span>THE HUMAN BODY · EXPLAINED</span><span>SCROLL TO EXPLORE</span></div>
    </div>
  </div>;
};

export const GalleryFacts:React.FC=()=>{
  const frame=useCurrentFrame();
  const t=frame/FPS;
  const idx=scenes.reduce((a,s,i)=>t>=s.at?i:a,0);
  const current=narration[idx];
  const p=clamp((t-current.start)/(current.end-current.start));
  const words=current.text.split(" ");
  const active=Math.min(words.length-1,Math.floor(p*words.length));
  const camera=cameraAt(frame);
  const accent=scenes[idx].accent;
  const transitionStart=scenes[idx].at*FPS;
  const transitionAge=frame-transitionStart;
  const flash=idx>0?Math.max(0,1-transitionAge/12)*.10:0;
  return <AbsoluteFill style={{background:"#171725",fontFamily:"Inter,Arial,sans-serif",overflow:"hidden"}}>
    <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse at 50% 42%,#34324A 0%,#202033 48%,#171725 100%)"}}/>
    <Atmosphere frame={frame} accent={accent}/>
    <div style={{position:"absolute",left:0,right:0,bottom:0,height:210,background:"linear-gradient(180deg,#4B3A38,#241E28)",borderTop:"8px solid #151520",boxShadow:"0 -20px 65px #0005"}}/>
    <div style={{position:"absolute",left:0,top:0,width:STEP*7,height:1920,transform:"translate3d("+(-camera*.84)+"px,0,0)",opacity:.35}}>
      {scenes.map((s,i)=><div key={i} style={{position:"absolute",left:i*STEP+220,top:150,width:630,height:1280,borderRadius:70,border:"2px solid "+s.accent,opacity:.16,transform:"translateY("+Math.sin(frame*.018+i)*22+"px) scale("+(1+Math.sin(frame*.02+i)*.015)+")"}}/>)}
    </div>
    <div style={{position:"absolute",left:0,top:0,width:STEP*7,height:1920,transform:"translate3d("+(-camera)+"px,0,0)"}}>
      {scenes.map((_,i)=><Scene key={i} i={i} frame={frame}/>)}
    </div>
    <div style={{position:"absolute",left:0,top:0,width:STEP*7,height:1920,transform:"translate3d("+(-camera*1.08)+"px,0,0)",pointerEvents:"none"}}>
      {scenes.map((s,i)=><div key={i} style={{position:"absolute",left:i*STEP+45,top:1530,transform:"translateY("+Math.sin(frame*.22)*5+"px)"}}><Character frame={frame} accent={s.accent}/></div>)}
    </div>
    <div style={{position:"absolute",top:55,left:60,right:60,display:"flex",justifyContent:"space-between",color:"#F4F0E8",fontSize:18,fontWeight:800,letterSpacing:3,textShadow:"0 2px 12px #0008"}}><span>THE BIOLOGY EDIT</span><span>{String(Math.floor(t)).padStart(2,"0")} / 45</span></div>
    <div style={{position:"absolute",left:72,right:72,bottom:90,minHeight:140,display:"flex",alignItems:"center",justifyContent:"center",padding:"26px 32px",borderRadius:26,background:"#171725E8",border:"1px solid #FFFFFF25",boxShadow:"0 18px 50px #0006",backdropFilter:"blur(14px)",textAlign:"center"}}>
      <div style={{fontSize:29,fontWeight:800,lineHeight:1.35}}>{words.map((w,i)=><span key={i} style={{color:i===active?accent:"#F6F1EA",marginRight:9,textShadow:i===active?"0 0 18px "+accent:"none",transform:i===active?"translateY(-2px)":"none",display:"inline-block"}}>{w}</span>)}</div>
    </div>
    <div style={{position:"absolute",left:72,right:72,bottom:42,height:5,background:"#FFFFFF2A",borderRadius:5,overflow:"hidden"}}><div style={{height:5,width:(t/DURATION*100)+"%",background:"linear-gradient(90deg,"+accent+",#FFFFFF)",borderRadius:5,boxShadow:"0 0 16px "+accent}}/></div>
    <AbsoluteFill style={{background:"#FFFFFF",opacity:flash,pointerEvents:"none"}}/>
    <Audio src={staticFile("voiceover.mp3")} volume={1}/>
    <Audio src={staticFile("ambient.wav")} volume={0.14}/>
    <Audio src={staticFile("sfx.wav")} volume={0.18}/>
  </AbsoluteFill>;
};
