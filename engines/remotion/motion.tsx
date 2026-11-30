import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';

export const clamp=(x:number,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const smooth=(x:number)=>{const p=clamp(x);return p*p*(3-2*p);};
export const ease=(t:number,start:number,duration=0.8)=>smooth((t-start)/duration);
export const damp=(t:number,start:number,w=12)=>{const p=Math.max(0,t-start)*w;return 1-Math.exp(-p)*(1+p);};
export const visibility=(t:number,start:number,end:number,fade=0.42)=>ease(t,start,fade)*(1-ease(t,end-fade,fade));
export const mix=(a:number,b:number,p:number)=>a+(b-a)*p;
export function track(t:number,keys:[number,number][],duration=0.8){let v=keys[0][1];for(let i=1;i<keys.length;i++)v+=(keys[i][1]-keys[i-1][1])*ease(t,keys[i][0],duration);return v;}
export type Brand={ink:string;ivory:string;gold:string;muted:string;serif:string;sans:string;mono:string};
export const EditorialBackground=({t,brand}:{t:number;brand:Brand})=><AbsoluteFill style={{background:brand.ink,overflow:'hidden'}}>
  <div style={{position:'absolute',inset:0,background:`radial-gradient(ellipse at ${55+8*Math.sin(t/13)}% ${25+6*Math.cos(t/12)}%, #39271d88, transparent 65%)`}}/>
  <svg width="1920" height="1080" style={{position:'absolute',opacity:.22}}>
    {[0,1,2,3,4].map(i=><path key={i} d={`M ${-120+i*210} 1080 L ${590+i*200} 0 L ${1030+i*215} 0 L ${370+i*210} 1080`} fill="none" stroke={brand.gold} strokeWidth=".7" transform={`translate(${Math.sin(t/16)*18} 0)`}/>)}
    <ellipse cx="980" cy="1100" rx="900" ry="500" fill="none" stroke={brand.gold} strokeWidth=".7"/>
  </svg>
  <svg width="100%" height="100%" style={{position:'absolute',opacity:.045,mixBlendMode:'screen'}}><filter id="studio-grain"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="2" seed="12"/></filter><rect width="100%" height="100%" filter="url(#studio-grain)"/></svg>
  <div style={{position:'absolute',inset:0,boxShadow:'inset 0 0 180px 90px #09070680'}}/>
</AbsoluteFill>;

export function Wordmark({name,accentIndex,color,accent,size=160,style={}}:{name:string;accentIndex?:number;color:string;accent:string;size?:number;style?:React.CSSProperties}){
 return <div aria-label={name} style={{fontFamily:'Fraunces',fontSize:size,fontWeight:400,letterSpacing:'-.065em',lineHeight:1.17,color,whiteSpace:'nowrap',...style}}>{[...name].map((c,i)=><span key={i} style={{color:i===accentIndex?accent:color}}>{c}</span>)}</div>;
}
export function Headline({t,start,end,lines,label,brand,x=120,y=275,size=88,width=520}:{t:number;start:number;end:number;lines:string[];label?:string;brand:Brand;x?:number;y?:number;size?:number;width?:number}){
 const v=visibility(t,start,end);
 return <div style={{position:'absolute',left:x,top:y,width,color:brand.ivory,opacity:v,transform:`translateY(${(1-damp(t,start))*35}px)`}}>
  {label&&<div style={{fontFamily:brand.mono,color:brand.gold,fontSize:17,letterSpacing:3,marginBottom:25,textTransform:'uppercase'}}>{label}</div>}
  {lines.map((line,i)=><div key={line} style={{fontFamily:brand.serif,fontSize:size,lineHeight:1.12,letterSpacing:'-.045em',transform:`translateY(${(1-damp(t,start+i*.12))*20}px)`,opacity:damp(t,start+i*.12)}}>{line}</div>)}
 </div>;
}
export type Screen={file:string;label:string;at:number;until:number;crop:[number,number,number,number];native?:[number,number]};
export function ProductWindow({t,rect,brand,screens,opacity=1,tilt=0,label="Product preview"}:{t:number;rect:{x:number;y:number;w:number;h:number};brand:Brand;screens:Screen[];opacity?:number;tilt?:number;label?:string}){
 return <div style={{position:'absolute',left:rect.x,top:rect.y,width:rect.w,height:rect.h,border:`1px solid ${brand.gold}88`,borderRadius:22,overflow:'hidden',background:'#f3eee4',opacity,boxShadow:'0 40px 95px #0009',transform:`perspective(2200px) rotateY(${tilt}deg) rotateX(${tilt*.3}deg)`,transformOrigin:'50% 55%'}}>
  <div style={{position:'absolute',height:42,top:0,left:0,right:0,background:'#211a15',display:'flex',alignItems:'center',gap:9,padding:'0 22px',zIndex:4}}>
   {[0,1,2].map(n=><span key={n} style={{width:7,height:7,borderRadius:9,background:n===0?brand.gold:'#64574c'}}/>)}
   <span style={{position:'absolute',left:0,right:0,textAlign:'center',fontFamily:brand.mono,fontSize:12,letterSpacing:1.8,color:brand.gold}}>{label}</span>
  </div>
  <div style={{position:'absolute',top:42,bottom:0,left:0,right:0,overflow:'hidden'}}>
   {screens.map(s=>{const v=visibility(t,s.at,s.until,.25);return v>.001&&<div key={s.file+s.at} style={{position:'absolute',inset:0,opacity:v,transform:`translateX(${(1-damp(t,s.at,18))*30}px)`}}>
    <svg width="100%" height="100%" viewBox={s.crop.join(' ')} preserveAspectRatio="xMidYMid meet"><image href={staticFile('screens/'+s.file)} width={s.native?.[0]||1440} height={s.native?.[1]||1000}/></svg>
   </div>;})}
  </div>
  <div style={{position:'absolute',inset:0,pointerEvents:'none',background:`linear-gradient(112deg, transparent ${-60+(t%9)*24}%, #fff1 ${-40+(t%9)*24}%, transparent ${-20+(t%9)*24}%)`}}/>
 </div>;
}
export function Cursor({t,points,color,clicks=[]}:{t:number;points:[number,number,number][];color:string;clicks?:number[]}){
 const x=track(t,points.map(p=>[p[0],p[1]]),.65),y=track(t,points.map(p=>[p[0],p[2]]),.65);
 const press=clicks.reduce((v,c)=>v-.12*Math.exp(-Math.pow((t-c)/.08,2)),1);
 return <div style={{position:'absolute',left:x,top:y,transform:`scale(${press})`,pointerEvents:'none'}}>
  {clicks.map(c=>{const d=t-c;return d>=0&&d<.55&&<div key={c} style={{position:'absolute',width:20+90*d,height:20+90*d,border:`2px solid ${color}`,borderRadius:'50%',left:-10-45*d,top:-10-45*d,opacity:1-d/.55}}/>;})}
  <svg width="30" height="40" viewBox="0 0 30 40" style={{filter:'drop-shadow(0 3px 4px #0007)'}}><path d="M3 2L27 24L16 25L11 37Z" fill={color} stroke="#251a12" strokeWidth="1.5"/></svg>
 </div>;
}
export const FeatureHighlight=({x,y,w,h,opacity,color}:{x:number;y:number;w:number;h:number;opacity:number;color:string})=><div style={{position:'absolute',left:x,top:y,width:w,height:h,border:`2px solid ${color}`,borderRadius:12,opacity,boxShadow:`0 0 0 5px ${color}18`,pointerEvents:'none'}}/>;
export const Camera=({children,x=0,y=0,scale=1}:{children:React.ReactNode;x?:number;y?:number;scale?:number})=><AbsoluteFill style={{transform:`translate(${x}px,${y}px) scale(${scale})`,transformOrigin:'50% 50%'}}>{children}</AbsoluteFill>;
