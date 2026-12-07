import React from "react";
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame} from "remotion";

const starts=[0,6,12,18,25,33,39], step=1120;
const names=["DID YOU KNOW?","DID YOU KNOW? #1","DID YOU KNOW? #2","DID YOU KNOW? #3","DID YOU KNOW? #4","DID YOU KNOW? #5","DID YOU KNOW? #6"];
const facts=[
 ["6 FACTS","ABOUT WOMEN MEN DON'T KNOW","BIOLOGY","#4B2D73"],
 ["SMELL","OLFACTORY BULB CELLS","+40–50% IN ONE SMALL STUDY","#F2E7D5"],
 ["HEART RATE","AVERAGES VARY BY STUDY","76 vs 73 BPM","#172B2B"],
 ["COLOUR VISION","TETRACHROMACY IS RARE","A POSSIBLE 4TH CONE","#1D263E"],
 ["COLD SENSATION","SKIN TEMPERATURE CAN DIFFER","COOLER SKIN","#E7E8E8"],
 ["IMMUNITY","STRONGER ISN'T ALWAYS BETTER","AUTOIMMUNE RISK ALSO RISES","#183A35"],
 ["LIFESPAN","GLOBAL ESTIMATE • 2021","+5.4 YEARS","#4B2D73"]
];
const captions=[
 "SIX FACTS ABOUT WOMEN MEN DON'T KNOW",
 "ONE SMALL STUDY FOUND MORE CELLS IN FEMALE OLFACTORY BULBS",
 "IN ONE STUDY WOMEN AVERAGED 76 BPM MEN 73",
 "SOME PEOPLE MAY HAVE A FOURTH CONE TYPE",
 "WOMEN OFTEN FEEL COLDER IN COOL ENVIRONMENTS",
 "WOMEN OFTEN MOUNT STRONGER IMMUNE RESPONSES",
 "GLOBALLY WOMEN LIVE ABOUT FIVE YEARS LONGER"
];
const Badge:React.FC<React.PropsWithChildren<{bg?:string;color?:string}>>=({children,bg="#39D7C3",color="#2C2330"})=><div style={{display:"inline-block",padding:"15px 26px",borderRadius:18,background:bg,color,fontSize:23,fontWeight:900,transform:"rotate(-5deg)",boxShadow:"0 8px 0 #0003"}}>{children}</div>;
const Character:React.FC<{f:number;walking:boolean;surprised:boolean}>=({f,walking,surprised})=><svg width="220" height="285" viewBox="0 0 220 285"><g transform={"translate(0 "+(walking?Math.sin(f*.35)*7:0)+")"}><path d="M65 165 L55 260 L95 260 L112 195 L135 260 L175 260 L155 160Z" fill="#343640"/><path d="M55 260h40v15H50z M135 260h40l12 15h-52z" fill="#24252D"/><path d="M55 120 Q110 90 170 120 L185 205 Q110 225 40 205Z" fill="#F07850"/><path d="M55 135 Q20 150 35 205 L60 200 L80 150Z" fill="#F07850"/><path d="M170 135 Q205 105 205 65 L220 72 Q222 150 180 200Z" fill="#F07850"/><circle cx="110" cy="75" r="56" fill="#F4E4C8"/><circle cx="92" cy="70" r="5"/><circle cx="130" cy="70" r="5"/>{surprised?<ellipse cx="111" cy="101" rx="10" ry="14" fill="#33252D"/>:<path d="M92 98 Q110 118 130 98" stroke="#33252D" strokeWidth="5" fill="none" strokeLinecap="round"/>}</g></svg>;

const Art:React.FC<{i:number;local:number}>=({i,local})=>{
 const [title,sub,tag,bg]=facts[i], pop=interpolate(local,[0,15],[.75,1],{extrapolateRight:"clamp"});
 const dark=[0,2,3,5,6].includes(i), ink=dark?"#FFF8E8":"#302631";
 return <div style={{position:"absolute",left:i*step+100,top:370,width:900,height:1010,borderRadius:42,background:bg,border:"12px solid #211B2A",boxShadow:"0 28px 0 #241B2B,0 50px 90px #0005",overflow:"hidden",transform:"scale("+pop+")"}}>
  <div style={{position:"absolute",top:80,left:0,right:0,textAlign:"center",fontSize:76,fontWeight:1000,color:ink}}>{title}</div>
  <div style={{position:"absolute",top:180,left:40,right:40,textAlign:"center",fontSize:24,fontWeight:900,letterSpacing:2,color:ink}}>{sub}</div>
  {i===0&&<><div style={{position:"absolute",top:350,left:0,right:0,textAlign:"center",fontSize:94,fontWeight:1000,color:"#FFE36E"}}>6 FACTS</div><div style={{position:"absolute",top:490,left:70,right:70,textAlign:"center",fontSize:48,fontWeight:900,color:"#fff"}}>ABOUT WOMEN<br/>MEN DON'T KNOW</div></>}
  {i===1&&<><svg style={{position:"absolute",left:190,top:300}} width="520" height="360" viewBox="0 0 520 360"><path d="M80 260 Q120 160 235 155 Q280 75 360 120 Q420 155 370 205 Q320 240 270 220 Q210 285 130 285Z" fill="#E7B99E" stroke="#46313A" strokeWidth="12"/><path d="M370 255 Q390 185 435 190 Q485 205 465 255 Q445 290 405 280Z" fill="#E85F8A"/><path d="M435 190q25-45 40-35m-20 40q40-35 55-22" stroke="#E85F8A" strokeWidth="8" fill="none"/></svg><div style={{position:"absolute",top:700,left:0,right:0,textAlign:"center",fontSize:82,fontWeight:1000,color:"#E95C86"}}>+40–50%</div><div style={{position:"absolute",top:815,left:0,right:0,textAlign:"center",fontSize:24,fontWeight:900,color:ink}}>CELLS IN ONE SMALL STUDY</div></>}
  {i===2&&<><svg style={{position:"absolute",left:240,top:300}} width="420" height="360" viewBox="0 0 420 360"><path d="M210 315 C-10 175 70 20 210 105 C350 20 430 175 210 315Z" fill="#F05D82"/><path d="M0 185h85l35-55 35 110 45-85 35 30h70l35-35 30 35h50" stroke="#5EE0B8" strokeWidth="9" fill="none"/></svg><div style={{position:"absolute",top:710,left:0,right:0,textAlign:"center",fontSize:82,fontWeight:1000,color:"#5EE0B8"}}>76 BPM</div><div style={{position:"absolute",top:815,left:0,right:0,textAlign:"center",fontSize:32,fontWeight:800,color:"#fff"}}>MEN: 73 BPM</div></>}
  {i===3&&<><svg style={{position:"absolute",left:190,top:310}} width="520" height="360" viewBox="0 0 520 360"><path d="M25 160 Q260 -15 495 160 Q260 335 25 160Z" fill="#EEE" stroke="#111827" strokeWidth="12"/><ellipse cx="260" cy="160" rx="95" ry="95" fill="#6BA9D7"/><circle cx="260" cy="160" r="55" fill="#20283B"/><circle cx="280" cy="140" r="20" fill="#fff"/>{["#F05D5D","#61C66A","#5A8BE8","#F2D34E"].map((c,k)=><rect key={k} x={110+k*90} y="285" width="25" height="65" rx="12" fill={c}/>)}</svg><div style={{position:"absolute",top:710,left:0,right:0,textAlign:"center",fontSize:62,fontWeight:1000,color:"#F2D34E"}}>4TH CONE?</div><div style={{position:"absolute",top:820,left:0,right:0,textAlign:"center",fontSize:25,fontWeight:800,color:"#fff"}}>SOME WOMEN MAY HAVE FOUR CONE TYPES</div></>}
  {i===4&&<><svg style={{position:"absolute",left:230,top:280}} width="440" height="500" viewBox="0 0 440 500"><circle cx="220" cy="70" r="55" fill="#F0A16A"/><path d="M170 135Q220 110 270 135L305 300 270 330 250 240 270 445h-50l-15-170-30 170h-50l25-205-20 90-35-30 35-125Z" fill="#E9804B"/><path d="M125 445h50l-5 30h-60z M220 445h50l25 30h-65z" fill="#4F8BCB"/><rect x="340" y="130" width="28" height="240" rx="14" fill="#F6F2EC" stroke="#31313A" strokeWidth="8"/><rect x="348" y="225" width="12" height="135" fill="#4F8BCB"/><circle cx="354" cy="375" r="30" fill="#4F8BCB"/></svg><div style={{position:"absolute",top:820,left:0,right:0,textAlign:"center",fontSize:36,fontWeight:1000,color:"#D65D37"}}>COOLER SKIN IN THE COLD</div></>}
  {i===5&&<><svg style={{position:"absolute",left:220,top:290}} width="460" height="420" viewBox="0 0 460 420"><path d="M230 20L380 80 360 240Q310 340 230 390 150 340 100 240L80 80Z" fill="#34C5A0" stroke="#E6F7E9" strokeWidth="14"/><path d="M145 205l60 60 115-130" fill="none" stroke="#163D37" strokeWidth="28" strokeLinecap="round"/>{Array.from({length:8},(_,k)=><g key={k} transform={"translate("+(45+k*52)+" "+(360+(k%2)*15)+")"}><circle r="17" fill="#89C95E"/>{Array.from({length:6},(_,j)=><path key={j} d="M0 -18V-30" stroke="#89C95E" strokeWidth="5" transform={"rotate("+(j*60)+")"}/>)}</g>)}</svg><div style={{position:"absolute",top:770,left:0,right:0,textAlign:"center",fontSize:58,fontWeight:1000,color:"#75E1B7"}}>STRONGER RESPONSE</div><div style={{position:"absolute",top:875,left:0,right:0,textAlign:"center",fontSize:24,fontWeight:800,color:"#fff"}}>BUT ALSO HIGHER AUTOIMMUNE RISK</div></>}
  {i===6&&<><div style={{position:"absolute",left:160,top:360,width:580}}>{[["MEN","68.4","#68A8E8"],["WOMEN","73.8","#EF78A5"]].map((d,k)=><div key={d[0]} style={{marginBottom:55}}><div style={{fontSize:28,fontWeight:900,color:"#fff",marginBottom:12}}>{d[0]} • {d[1]} YEARS</div><div style={{height:58,width:(Number(d[1])/80*100)+"%",borderRadius:18,background:d[2]}}/></div>)}</div><div style={{position:"absolute",top:760,left:325}}><Badge bg="#EF78A5" color="#fff">+5.4 YEARS</Badge></div><div style={{position:"absolute",top:890,left:0,right:0,textAlign:"center",fontSize:23,fontWeight:800,color:"#fff"}}>GLOBAL LIFE EXPECTANCY AT BIRTH • 2021</div></>}
  <div style={{position:"absolute",bottom:70,left:0,right:0,textAlign:"center"}}><Badge bg={i===0?"#39D7C3":i===6?"#EF78A5":i===1?"#E95C86":"#F07850"} color={i===1||i===6?"#fff":"#2C2330"}>{tag}</Badge></div>
 </div>;
};

export const GalleryFacts:React.FC=()=>{
 const f=useCurrentFrame();
 const points=[0,150,180,330,360,510,540,690,750,960,990,1170,1200,1320];
 const values=[0,0,step,step,step*2,step*2,step*3,step*3,step*4,step*4,step*5,step*5,step*6,step*6];
 const camera=interpolate(f,points,values,{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
 const current=starts.reduce((a,s,i)=>f>=s*30?i:a,0), local=f-starts[current]*30;
 const moving=points.some((p,i)=>i>0&&f>=p&&f<points[i+1]);
 const words=captions[current].split(" "), active=Math.min(words.length-1,Math.floor(local/Math.max(1,180/words.length)));
 return <AbsoluteFill style={{background:"#351E38",fontFamily:"Arial,Helvetica,sans-serif",overflow:"hidden"}}>
  <div style={{position:"absolute",inset:0,background:"repeating-linear-gradient(90deg,#FFFFFF08 0px,#FFFFFF08 3px,transparent 3px,transparent 180px),linear-gradient(90deg,#4A2C4B,#351E38)"}}/>
  <div style={{position:"absolute",left:0,right:0,bottom:0,height:300,background:"linear-gradient(180deg,#65352E,#351E22 80%)",borderTop:"9px solid #281A2B",boxShadow:"inset 0 25px 35px #1D101A"}}/>
  <div style={{position:"absolute",left:0,right:0,bottom:290,height:20,background:"#21151F"}}/>
  <div style={{position:"absolute",left:0,top:0,width:1080,height:1920,transform:"translateX("+(-camera)+"px)"}}>
   {starts.map((_,i)=><React.Fragment key={i}><div style={{position:"absolute",left:i*step+180,top:0,width:550,height:355,background:"linear-gradient(180deg,#FFE5A133,transparent)",clipPath:"polygon(35% 0,65% 0,100% 100%,0 100%)"}}/><div style={{position:"absolute",left:i*step+340,top:260,padding:"12px 28px",borderRadius:40,background:"#211A29",color:"#F7EBD8",fontSize:24,fontWeight:900,letterSpacing:2}}>{names[i]}</div><Art i={i} local={f-starts[i]*30}/><div style={{position:"absolute",left:i*step+5,top:1410}}><Character f={f} walking={moving} surprised={i>0&&local<24}/></div></React.Fragment>)}
  </div>
  <div style={{position:"absolute",left:0,right:0,bottom:78,display:"flex",justifyContent:"center",gap:7,flexWrap:"wrap",padding:"0 70px",fontSize:28,fontWeight:1000,lineHeight:1.25,textAlign:"center",textShadow:"-3px -3px 0 #160F1A,3px -3px 0 #160F1A,-3px 3px 0 #160F1A,3px 3px 0 #160F1A,0 5px 5px #000"}}>{words.map((w,i)=><span key={i} style={{color:i===active?"#FFE36E":"#fff"}}>{w}</span>)}</div>
  <div style={{position:"absolute",top:42,left:55,right:55,display:"flex",justifyContent:"space-between",color:"#F8EEDC",fontSize:20,fontWeight:900,letterSpacing:3}}><span>FACT GALLERY</span><span>{String(Math.floor(f/30)).padStart(2,"0")} / 45</span></div>
  <Audio src={staticFile("voiceover.mp3")} volume={1}/><Audio src={staticFile("ambient.wav")} volume={0.13}/><Audio src={staticFile("sfx.wav")} volume={0.22}/>
 </AbsoluteFill>;
};
