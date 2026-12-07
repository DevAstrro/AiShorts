import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

const C = { bg: "#080B16", panel: "#11182A", panel2: "#17223A", white: "#F6F8FF", muted: "#98A6C4", red: "#FF5368", cyan: "#53E5D5", yellow: "#FFD166" };

const pop = (f: number, fps: number, delay = 0) => spring({ frame: Math.max(0, f-delay), fps, config: { damping: 14, stiffness: 120, mass: 0.7 } });
const fade = (f: number, start: number, end: number) => interpolate(f, [start, end], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Label: React.FC<{children: React.ReactNode; color?: string}> = ({children,color=C.cyan}) => <div style={{fontSize:22,fontWeight:800,letterSpacing:5,color,textTransform:"uppercase"}}>{children}</div>;
const Big: React.FC<{children: React.ReactNode; size?: number; color?: string}> = ({children,size=76,color=C.white}) => <div style={{fontSize:size,fontWeight:900,lineHeight:1.02,letterSpacing:-2,color}}>{children}</div>;

const Browser: React.FC<{frame:number;fps:number;reset:boolean}> = ({frame,fps,reset}) => {
  const t = reset ? "04:59" : (() => { const s = Math.max(0,299-Math.floor(Math.max(0,frame-95)/30)); return `0${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`; })();
  const refresh = frame >= 355 && frame < 405;
  const spin = refresh ? interpolate(frame,[355,405],[0,360]) : 0;
  return <div style={{width:820,background:"#F7F8FC",borderRadius:30,overflow:"hidden",boxShadow:"0 35px 100px #0009",border:"2px solid #FFFFFF22"}}>
    <div style={{height:76,background:"#E8EBF2",display:"flex",alignItems:"center",padding:"0 28px",gap:14}}>
      {["#FF6B70","#FFC45C","#4CCB8A"].map((x,i)=><div key={i} style={{width:17,height:17,borderRadius:20,background:x}}/>)}
      <div style={{marginLeft:24,background:"#FFFFFF",borderRadius:12,height:42,flex:1,display:"flex",alignItems:"center",paddingLeft:18,color:"#65708A",fontSize:18}}>🔒  example-store.com / deal</div>
      <div style={{fontSize:31,color:"#59647B",transform:`rotate(${spin}deg)`}}>↻</div>
    </div>
    <div style={{padding:"44px 48px 54px",textAlign:"center",color:"#17213A"}}>
      <div style={{fontSize:20,fontWeight:900,letterSpacing:4,color:"#68738A"}}>FLASH SALE • LIMITED TIME</div>
      <div style={{fontSize:46,fontWeight:900,marginTop:22}}>Today’s special offer</div>
      <div style={{fontSize:22,color:"#7C879C",marginTop:10}}>Your deal is reserved for:</div>
      <div style={{margin:"26px auto 24px",padding:"24px 20px",width:500,borderRadius:22,background:"#FFF0F1",border:"3px solid #FFD4D9"}}>
        <div style={{fontSize:18,fontWeight:900,color:"#D94359",letterSpacing:3}}>OFFER ENDS IN</div>
        <div style={{fontSize:100,fontWeight:950,color:"#E53E55",fontVariantNumeric:"tabular-nums",letterSpacing:3,marginTop:6}}>{t}</div>
      </div>
      <div style={{height:66,borderRadius:15,background:"#235BEA",color:"white",fontSize:25,fontWeight:900,display:"flex",alignItems:"center",justifyContent:"center"}}>CLAIM MY OFFER</div>
      <div style={{fontSize:17,color:"#8993A7",marginTop:24}}>Hurry! Don’t miss this deal.</div>
    </div>
  </div>;
};

export const OfferTimer: React.FC = () => {
  const f = useCurrentFrame(); const {fps} = useVideoConfig();
  const scene = (start:number,end:number) => f>=start && f<end;
  const cursorX = interpolate(f,[315,350,370,410,445],[780,780,430,430,780],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const cursorY = interpolate(f,[315,350,370,410,445],[1120,1120,420,420,1120],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const refreshFlash = f>=390 && f<410;
  const showBrowser = f>=65 && f<535;
  return <AbsoluteFill style={{background:C.bg,color:C.white,fontFamily:"Arial, Helvetica, sans-serif",overflow:"hidden"}}>
    <AbsoluteFill style={{background:"radial-gradient(circle at 50% 35%, #18294A 0%, #080B16 65%)"}}/>
    <div style={{position:"absolute",top:70,left:70,right:70,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
      <div style={{fontSize:24,fontWeight:900,letterSpacing:4}}>SHORTS<span style={{color:C.cyan}}>LAB</span></div>
      <div style={{fontSize:18,color:C.muted,letterSpacing:3}}>INTERNET EXPLAINED</div>
    </div>
    {scene(0,65) && <div style={{position:"absolute",top:360,left:70,right:70,textAlign:"center",opacity:fade(f,0,12),transform:`translateY(${interpolate(pop(f,fps),[0,1],[55,0])}px)`}}>
      <Label color={C.red}>HOLD UP…</Label><div style={{height:30}}/><Big size={88}>THAT TIMER</Big><Big size={88} color={C.yellow}>SAYS 04:59.</Big><div style={{fontSize:35,color:C.muted,marginTop:38}}>What happens when you refresh?</div>
      <div style={{margin:"70px auto 0",width:390,height:210,border:"3px solid #FFFFFF22",borderRadius:26,background:"#FFFFFF0A",display:"flex",alignItems:"center",justifyContent:"center",flexDirection:"column"}}><div style={{fontSize:22,color:C.red,fontWeight:900,letterSpacing:3}}>OFFER ENDS IN</div><div style={{fontSize:104,fontWeight:900,color:C.white,fontVariantNumeric:"tabular-nums"}}>04:59</div></div>
    </div>}
    {showBrowser && <div style={{position:"absolute",top:390,left:130,transform:`scale(${interpolate(pop(f,fps,65),[0,1],[.78,1])})`,opacity:fade(f,65,85)}}><Browser frame={f} fps={fps} reset={f>=405}/></div>}
    {scene(250,535) && <>
      <div style={{position:"absolute",top:270,left:80,right:80,textAlign:"center",opacity:fade(f,250,265)}}><Label color={C.yellow}>LET’S TEST IT</Label><div style={{fontSize:43,fontWeight:900,marginTop:18}}>Watch the countdown…</div></div>
      {f>=335 && f<450 && <div style={{position:"absolute",left:cursorX,top:cursorY,fontSize:74,filter:"drop-shadow(0 5px 8px #000)"}}>👆</div>}
      {refreshFlash && <AbsoluteFill style={{background:"#FFFFFF",opacity:interpolate(f,[390,395,405,410],[0,.9,.9,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"})}}/>}
      {f>=420 && <div style={{position:"absolute",bottom:235,left:0,right:0,textAlign:"center",opacity:fade(f,420,440)}}><div style={{fontSize:30,color:C.cyan,fontWeight:900,letterSpacing:4}}>PAGE RELOADED</div><div style={{fontSize:72,fontWeight:950,color:C.red,marginTop:15}}>04:59 AGAIN?!</div></div>}
    </>}
    {scene(535,720) && <div style={{position:"absolute",top:420,left:90,right:90,textAlign:"center",opacity:fade(f,535,550),transform:`translateY(${interpolate(pop(f,fps,535),[0,1],[35,0])}px)`}}>
      <Label color={C.yellow}>HERE’S THE CLUE</Label><div style={{height:32}}/><Big size={70}>THE TIMER</Big><Big size={70} color={C.red}>RESET.</Big><div style={{fontSize:34,lineHeight:1.4,color:C.muted,marginTop:42}}>That can mean the countdown is running in your browser — not being saved as a real deadline.</div>
      <div style={{margin:"55px auto 0",padding:28,borderRadius:22,background:C.panel,border:"1px solid #FFFFFF20",fontSize:28,fontWeight:800,color:C.cyan}}>Refresh → timer starts over</div>
    </div>}
    {scene(720,900) && <div style={{position:"absolute",top:390,left:85,right:85,textAlign:"center",opacity:fade(f,720,735)}}>
      <Label color={C.cyan}>THE TAKEAWAY</Label><div style={{height:34}}/><Big size={70}>NOT PROOF</Big><Big size={70}>OF A FAKE DEAL.</Big><div style={{fontSize:32,lineHeight:1.45,color:C.muted,marginTop:38}}>Some sites use real server-side expiry. Others show a local countdown.</div>
      <div style={{marginTop:54,fontSize:34,fontWeight:900,color:C.yellow}}>Check the actual offer terms.</div>
      <div style={{marginTop:105,fontSize:27,color:C.white,fontWeight:900,letterSpacing:3}}>FOLLOW FOR MORE INTERNET MYTHS</div>
      <div style={{marginTop:22,fontSize:22,color:C.muted}}>Would you trust that timer?</div>
    </div>}
    <div style={{position:"absolute",bottom:62,left:70,right:70,height:5,background:"#FFFFFF18",borderRadius:9}}><div style={{height:5,width:`${(f/899)*100}%`,background:C.cyan,borderRadius:9}}/></div>
  </AbsoluteFill>;
};
