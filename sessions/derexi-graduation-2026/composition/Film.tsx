import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {EditorialBackground,Wordmark,Headline,ProductWindow,Cursor,FeatureHighlight,Camera,clamp,ease,damp,visibility,mix,track,type Screen,type Brand} from '../../../engines/remotion/motion';
import tokens from '../../../brand-kits/derexi/tokens.json';

const p=tokens.primitive;
const brand:Brand={ink:p.nearBlack,ivory:p.ivory,gold:p.champagne,muted:p.muted,serif:'Fraunces',sans:'Plus Jakarta Sans',mono:'JetBrains Mono'};
const fontCSS=`@font-face{font-family:Fraunces;src:url('${staticFile('fonts/fraunces-400.ttf')}')}@font-face{font-family:'Plus Jakarta Sans';src:url('${staticFile('fonts/plus-jakarta-sans-400.ttf')}')}@font-face{font-family:'JetBrains Mono';src:url('${staticFile('fonts/jetbrains-mono-400.ttf')}')}`;
const screens:Screen[]=[
 {file:'assistant.png',label:'Policy Assistant',at:13.6,until:20.65,crop:[180,75,1080,550]},
 {file:'library.png',label:'Policy Library',at:20.4,until:27.15,crop:[195,580,1040,490],native:[1440,1080]},
 {file:'assistant.png',label:'Employee feedback',at:26.9,until:30.25,crop:[245,230,1040,330]},
 {file:'messages.png',label:'Internal messaging',at:30,until:34.8,crop:[20,80,1390,700]},
 {file:'incident.png',label:'Incident assistance',at:34.55,until:39.2,crop:[245,230,1005,680]},
 {file:'governance.png',label:'Role-based governance',at:38.95,until:42.6,crop:[190,360,1050,590],native:[1440,1050]},
 {file:'dashboard.png',label:'Policy Health Dashboard',at:42.35,until:46.25,crop:[185,155,1050,610],native:[1440,1050]},
 {file:'pulse.png',label:'Pulse regulatory intelligence',at:46,until:49.7,crop:[185,155,1060,610]},
 {file:'library.png',label:'Connected platform',at:49.45,until:56,crop:[195,580,1040,490],native:[1440,1080]},
];
// Editorial cuts preserve reading windows by selecting scenes, rather than speeding up text.
function filmTime(t:number,cut:number){
 if(cut===30){const clips=[[7,7],[14,6.5],[30,4.5],[39,3.5],[49,4.5],[56,4]];let at=0;for(const [src,len]of clips){if(t<at+len)return src+t-at;at+=len;}return 59.99;}
 if(cut===15){const clips=[[7,3],[14,4],[49,4],[56,4]];let at=0;for(const [src,len]of clips){if(t<at+len)return src+t-at;at+=len;}return 59.99;}
 return t;
}

function Picture({cut,title,tagline}:{cut:number;title:string;tagline:string}){
 const frame=useCurrentFrame(),{fps}=useVideoConfig();const t=filmTime(frame/fps,cut);
 const hero=ease(t,49.4,1.5),close=ease(t,55.15,.85),open=ease(t,12.8,1.25);
 const rect={x:track(t,[[0,960],[12.8,610],[20.2,170],[26.8,700],[34.4,620],[38.8,170],[45.9,650],[49.3,510]],1),
  y:track(t,[[0,568],[12.8,255],[20.2,335],[26.8,265],[34.4,270],[38.8,335],[45.9,270],[49.3,390]],1),
  w:track(t,[[0,2],[12.8,1190],[20.2,1580],[26.8,1070],[34.4,1150],[38.8,1580],[45.9,1100],[49.3,900]],1),
  h:track(t,[[0,2],[12.8,650],[20.2,580],[26.8,630],[34.4,660],[38.8,580],[45.9,640],[49.3,480]],1)};
 const fragOut=ease(t,5.55,1.3);
 const active=screens.find(s=>t>=s.at&&t<s.until)?.label||'';
 return <AbsoluteFill style={{background:brand.ink,color:brand.ivory,fontFamily:brand.sans,overflow:'hidden'}}>
  <style>{fontCSS}</style><EditorialBackground t={t} brand={brand}/>
  <Camera x={Math.sin(t/14)*3} y={Math.cos(t/15)*2}>
   {/* One continuous gold route survives from fragmentation to platform rim. */}
   <svg width="1920" height="1080" style={{position:'absolute',opacity:(1-close)*.65}}><path d={`M 96 973 H ${mix(690,960,fragOut)} Q 960 973 960 820 V ${mix(570,360,open)}`} fill="none" stroke={brand.gold} strokeWidth="1.3" strokeDasharray="1550" strokeDashoffset={1550*(1-damp(t,.2,1.2))}/></svg>
   <div style={{position:'absolute',left:96,right:96,top:57,display:'flex',justifyContent:'space-between',alignItems:'center',opacity:1-visibility(t,6.65,13.75)}}>
    <Wordmark name="DeRexi" accentIndex={4} size={40} color={brand.ivory} accent={brand.gold}/>
    <span style={{fontSize:12,letterSpacing:3,fontFamily:brand.mono,color:brand.gold}}>A NEW STANDARD · 03 DEC 2026</span>
   </div>
   {t<7.1&&<>
    {['Policy v1.0','Who owns this?','A decision, waiting.','A question, unanswered.','Review required'].map((text,i)=>{
     const positions=[[160,230],[1220,180],[1100,700],[260,730],[1230,440]];const [x,y]=positions[i];const a=fragOut;return <div key={text} style={{position:'absolute',left:mix(x,820,a),top:mix(y,475,a),width:360,height:130,padding:24,background:i%2?'#39271d88':'#211a16cc',border:`1px solid ${brand.gold}35`,transform:`rotate(${mix((i-2)*5,0,a)}deg) scale(${1-a*.9}) translateY(${Math.sin(t*.6+i)*9}px)`,opacity:(1-a)*damp(t,.2+i*.18,5),boxShadow:'0 30px 80px #0006'}}><span style={{fontFamily:brand.mono,fontSize:12,color:brand.gold,letterSpacing:2}}>FRAGMENT {String(i+1).padStart(2,'0')}</span><div style={{fontFamily:brand.serif,fontSize:29,marginTop:18}}>{text}</div></div>;
    })}
    <Headline t={t} start={.3} end={6.8} lines={['Policies. People.','Decisions.']} label="Clarity begins here" brand={brand} x={440} y={385} width={1080} size={112}/>
   </>}
   {/* The wordmark recedes into the same window that carries every workflow. */}
   {t>=6.5&&t<14.3&&<div style={{position:'absolute',left:0,right:0,top:mix(340,110,open),textAlign:'center',opacity:visibility(t,6.65,13.15,.5),transform:`scale(${mix(.85,1,damp(t,6.8,6))*(1-open*.7)})`}}>
    <Wordmark name="DeRexi" accentIndex={4} size={300} color={brand.ivory} accent={brand.gold}/>
    <div style={{fontFamily:brand.serif,color:brand.gold,fontSize:54,letterSpacing:'-.025em',marginTop:22,opacity:damp(t,9.1,5)}}>{title}</div>
    <div style={{fontFamily:brand.mono,fontSize:14,letterSpacing:5,marginTop:46,opacity:damp(t,10.4,4)}}>POLICY &amp; GOVERNANCE</div>
   </div>}
   <Headline t={t} start={13.8} end={20.6} lines={['A question.','A clear','next step.']} label="Policy Assistant" brand={brand} y={310} width={470} size={88}/>
   <div style={{position:'absolute',left:124,top:660,width:420,fontSize:22,lineHeight:1.6,color:brand.gold,opacity:visibility(t,15.3,20.4)}}>AI-assisted guidance.<br/>Grounded in your policies.</div>
   <Headline t={t} start={20.6} end={27.05} lines={['The governing ledger.']} label="Policy Library" brand={brand} x={170} y={160} width={1550} size={100}/>
   <Headline t={t} start={27.1} end={34.7} lines={['People','stay','connected.']} label="Feedback · Messages" brand={brand} y={305} size={88}/>
   <Headline t={t} start={34.7} end={39.1} lines={['Review.','Then route.']} label="Incident Assistance" brand={brand} y={330} width={480} size={88}/>
   <div style={{position:'absolute',left:124,top:620,width:425,fontSize:22,lineHeight:1.6,color:brand.gold,opacity:visibility(t,35.4,39.05)}}>Employee confirmation.<br/>Approved destinations.</div>
   <Headline t={t} start={39.15} end={46.15} lines={['Accountability, built in.']} label={t<42.4?'Role-based governance':'Policy Health Dashboard'} brand={brand} x={170} y={160} width={1600} size={96}/>
   <Headline t={t} start={46.2} end={49.55} lines={['See what','changes.']} label="Pulse" brand={brand} y={335} width={510} size={92}/>
   <div style={{position:'absolute',left:125,top:625,width:455,fontSize:22,lineHeight:1.6,color:brand.gold,opacity:visibility(t,46.8,49.5)}}>Regulatory intelligence.<br/>Linked to original sources.</div>
   {/* Continuous, time-derived window geometry. Every view is a real source screen. */}
   {open>.001&&<ProductWindow label="DeRexi · Policy & Governance" t={t} rect={rect} brand={brand} screens={screens} opacity={open*(1-close)} tilt={mix(-2,0,hero)}/>} 
   <FeatureHighlight x={rect.x+40} y={rect.y+rect.h*.66} w={rect.w*.82} h={84} opacity={visibility(t,28.05,29.85,.3)*.8} color={brand.gold}/>
   {t>14.3&&t<49.5&&<div style={{opacity:visibility(t,14.3,49.5)}}><Cursor t={t} color={brand.gold} points={[[0,1640,800],[15,1630,680],[18,1410,675],[20,1630,450],[23,1170,665],[27,1560,735],[29,1280,705],[30,1560,725],[33,1540,730],[35,1480,750],[38,1490,775],[40,1450,790],[43,1250,605],[46,1460,690]]} clicks={[18.5,23.5,28.9,32.8,37.8,41.5,47.5]}/></div>}
   {/* Hero pulls back to reveal a connected system, with the original central window retained. */}
   <div style={{position:'absolute',left:0,right:0,top:165,textAlign:'center',opacity:visibility(t,49.6,55.9,.7)}}>
    <div style={{fontFamily:brand.mono,fontSize:14,color:brand.gold,letterSpacing:4,marginBottom:20}}>ONE CONNECTED PLATFORM</div>
    <div style={{fontFamily:brand.serif,fontSize:100,letterSpacing:'-.045em'}}>Clarity, at every connection.</div>
   </div>
   {hero>.001&&<div style={{opacity:hero*(1-close)}}>
    <ProductWindow label="DeRexi · Policy & Governance" t={t} rect={{x:mix(510,80,hero),y:480,w:510,h:300}} brand={brand} screens={[{file:'messages.png',label:'Messages',at:49,until:56,crop:[20,80,1390,700]}]} tilt={5}/>
    <ProductWindow label="DeRexi · Policy & Governance" t={t} rect={{x:mix(900,1330,hero),y:480,w:510,h:300}} brand={brand} screens={[{file:'governance.png',label:'Governance',at:49,until:56,crop:[190,360,1050,590],native:[1440,1050]}]} tilt={-5}/>
    <div style={{position:'absolute',left:0,right:0,top:926,textAlign:'center',fontFamily:brand.mono,fontSize:15,color:brand.gold,letterSpacing:4}}>EMPLOYEE · POLICY OWNER · SYSTEM ADMIN</div>
   </div>}
   <div style={{position:'absolute',left:0,right:0,top:310,textAlign:'center',opacity:damp(t,55.65,6)}}>
    <Wordmark name="DeRexi" accentIndex={4} size={230} color={brand.ivory} accent={brand.gold}/>
    <div style={{fontFamily:brand.serif,fontSize:64,letterSpacing:'-.035em',marginTop:35,opacity:damp(t,56.5,7)}}>{tagline}</div>
    <div style={{margin:'47px auto 0',height:1,width:370*damp(t,57,4),background:brand.gold}}/>
    <div style={{fontFamily:brand.mono,fontSize:14,letterSpacing:3,color:brand.gold,marginTop:35,opacity:damp(t,57.3,6)}}>KIONA WILSON · GRADUATION · DECEMBER 3, 2026</div>
   </div>
   <div style={{position:'absolute',left:96,right:96,bottom:52,display:'flex',justifyContent:'space-between',fontFamily:brand.mono,fontSize:12,letterSpacing:2,color:brand.muted,opacity:visibility(t,13.7,55.7)}}>
    <span>{active.toUpperCase()}</span><span>{t>46&&t<49.7?'HISTORICAL PUBLIC FEED · NOV 18, 2026':'AUTHENTIC PRODUCT UI · DEMONSTRATION DATA'}</span>
   </div>
  </Camera>
 </AbsoluteFill>;
}
export type FilmProps={cut:number;title:string;tagline:string;silent:boolean};
export const Film=({cut=60,title='A New Standard',tagline='Clarity meets governance.',silent=false}:FilmProps)=>{
 const {fps}=useVideoConfig();
 return <AbsoluteFill>
  <Picture cut={cut} title={title} tagline={tagline}/>
  {!silent&&<Sequence name="Original score & sound design" durationInFrames={cut*fps}><Audio src={staticFile('audio/score-'+cut+'.wav')} volume={1}/></Sequence>}
 </AbsoluteFill>;
};
