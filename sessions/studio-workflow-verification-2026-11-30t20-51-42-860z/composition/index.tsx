import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame,useVideoConfig} from 'remotion';
import content from '../content.json';
import {EditorialBackground,Headline,ease,type Brand} from '../../../engines/remotion/motion';
const Main=()=>{
 const {fps,width,height}=useVideoConfig(),t=useCurrentFrame()/fps;
 const brand=content.palette as Brand;const beat=Math.min(content.beats.length-1,Math.floor(t/content.duration*content.beats.length));
 // A starter, intentionally explicit about unverified content. Replace with the session's storyboard.
 return <AbsoluteFill style={{background:brand.ink,overflow:'hidden'}}>
  <div style={{width:1920,height:1080,transform:`scale(${Math.min(width/1920,height/1080)})`,transformOrigin:'top left',position:'absolute',top:(height-1080*Math.min(width/1920,height/1080))/2}}>
   <EditorialBackground t={t} brand={brand}/>
   <div style={{position:'absolute',left:140,top:210,color:brand.gold,fontFamily:brand.mono,fontSize:22}}>{content.type.toUpperCase()}</div>
   <Headline t={t} start={0} end={content.duration+.5} lines={[content.beats[beat].title]} brand={brand} width={1600} x={140} y={360} size={120}/>
   <div style={{position:'absolute',left:145,top:620,width:1450,color:brand.ivory,fontFamily:brand.sans,fontSize:38,lineHeight:1.5}}>{content.beats[beat].detail}</div>
   <div style={{position:'absolute',left:145,bottom:170,width:1630*ease(t,0,content.duration),height:2,background:brand.gold}}/>
  </div>
 </AbsoluteFill>;
};
const Root=()=> <Composition id="Main" component={Main} width={content.width} height={content.height} fps={content.fps} durationInFrames={Math.round(content.duration*content.fps)}/>;
registerRoot(Root);
