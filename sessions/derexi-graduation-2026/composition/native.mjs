import {text,group,wordmark as sharedWordmark,headline,windowFrame as sharedWindowFrame,cursor,ease,damp,vis,mix,track,setFontOutlines} from '../../../engines/native/motion.mjs';
import fontOutlines from '../../../brand-kits/derexi/font-paths.json' with {type:'json'};
setFontOutlines(fontOutlines);
const windowFrame=(rect,image,id,opacity,t)=>sharedWindowFrame(rect,image,id,opacity,t,'DeRexi · Policy & Governance');
const wordmark=(x,y,size=210,opacity=1)=>sharedWordmark('DeRexi',x,y,size,{opacity,accentIndex:4,color:'#F3EEE4',accent:'#CDB08A'});
export const metadata={title:'DeRexi — A New Standard',width:1920,height:1080,duration:60,fps:60};
export const screenCrops={assistant:[180,75,1080,550],feedback:[245,230,1040,330],messages:[20,80,1390,700],incident:[245,230,1005,680],governance:[190,360,1050,590],dashboard:[185,155,1050,610],pulse:[185,155,1060,610],library:[195,580,1040,490],mobile:[0,260,390,560]};
export function timeForCut(t,cut){if(cut===60)return t;const clips=cut===30?[[7,7],[14,6.5],[30,4.5],[39,3.5],[49,4.5],[56,4]]:[[7,3],[14,4],[49,4],[56,4]];let at=0;for(const [src,d]of clips){if(t<at+d)return src+t-at;at+=d;}return 59.99;}
const states=[['assistant',13.6,20.5,'Policy Assistant'],['library',20.5,27,'Policy Library'],['feedback',27,30.15,'Employee feedback'],['messages',30.15,34.65,'Internal messaging'],['incident',34.65,39.1,'Incident Assistance'],['governance',39.1,42.5,'Role-based governance'],['dashboard',42.5,46.15,'Policy Health Dashboard'],['pulse',46.15,49.55,'Pulse regulatory intelligence'],['library',49.55,56,'Connected platform']];
export function draw(t,images){
 const close=ease(t,55.15,.85),open=ease(t,12.8,1.25),hero=ease(t,49.4,1.5),frag=ease(t,5.55,1.3);
 let s=`<defs><radialGradient id="bg"><stop offset="0" stop-color="#3A281E"/><stop offset="1" stop-color="#100D0B"/></radialGradient><linearGradient id="window-sheen"><stop stop-color="#fff"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="gold"><stop stop-color="#826531"/><stop offset=".5" stop-color="#F1D7AF"/><stop offset="1" stop-color="#B8945E"/></linearGradient></defs><rect width="1920" height="1080" fill="#100D0B"/><ellipse cx="${1040+Math.sin(t/14)*90}" cy="430" rx="1300" ry="850" fill="url(#bg)"/>`;
 for(let i=0;i<5;i++)s+=`<path d="M${-120+i*210+Math.sin(t/16)*18} 1080L${590+i*200} 0H${1030+i*215}L${370+i*210} 1080" fill="none" stroke="#CDB08A" stroke-width=".7" opacity=".12"/>`;
 s+=`<path d="M96 973H${mix(690,960,frag)}Q960 973 960 820V${mix(570,360,open)}" fill="none" stroke="url(#gold)" stroke-width="1.4" stroke-dasharray="1550" stroke-dashoffset="${1550*(1-damp(t,.2,1.2))}" opacity="${.65*(1-close)}"/>`;
 const header=wordmark(96,100,42)+text('A NEW STANDARD · 03 DEC 2026',1824,85,13,{anchor:'end',fill:'#CDB08A',font:'JetBrains Mono',spacing:3});s+=group(header,1-vis(t,6.65,13.75));
 if(t<7.1){
  const fragments=[['Policy v1.0',160,230],['Who owns this?',1220,180],['A decision, waiting.',1100,700],['A question, unanswered.',260,730],['Review required',1230,440]];
  fragments.forEach(([copy,x,y],i)=>{const a=frag,xx=mix(x,820,a),yy=mix(y,475,a),sc=1-a*.9;let c=`<rect width="360" height="130" fill="${i%2?'#39271D':'#211A16'}" stroke="#CDB08A" stroke-opacity=".25"/>`+text('FRAGMENT '+String(i+1).padStart(2,'0'),24,36,12,{fill:'#CDB08A',font:'JetBrains Mono',spacing:2})+text(copy,24,84,28,{spacing:-.4});s+=group(c,(1-a)*damp(t,.2+i*.18,5),`translate(${xx} ${yy+Math.sin(t*.6+i)*9}) rotate(${mix((i-2)*5,0,a)} 180 65) scale(${sc})`);});
  s+=headline(t,.3,6.8,['Policies. People.','Decisions.'],{x:440,y:495,size:112,label:'Clarity begins here'});
 }
 if(t>=6.5&&t<14.3){let b=wordmark(470,570,300)+text('A New Standard',960,690,54,{anchor:'middle',fill:'#CDB08A',opacity:damp(t,9.1,5)})+text('POLICY & GOVERNANCE',960,770,15,{anchor:'middle',font:'JetBrains Mono',spacing:5,opacity:damp(t,10.4,4)});const z=mix(.85,1,damp(t,6.8,6))*(1-open*.7);s+=group(b,vis(t,6.65,13.15,.5),`translate(${960*(1-z)} ${540*(1-z)-open*230}) scale(${z})`);}
 s+=headline(t,13.8,20.6,['A question.','A clear','next step.'],{y:405,size:88,label:'Policy Assistant'});
 s+=group(text('AI-assisted guidance.',124,715,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0})+text('Grounded in your policies.',124,753,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0}),vis(t,15.3,20.4));
 s+=headline(t,20.6,27.05,['The governing ledger.'],{x:170,y:275,size:100,label:'Policy Library'});
 s+=headline(t,27.1,34.7,['People','stay','connected.'],{y:405,size:88,label:'Feedback · Messages'});
 s+=headline(t,34.7,39.1,['Review.','Then route.'],{y:425,size:88,label:'Incident Assistance'});
 s+=group(text('Employee confirmation.',124,675,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0})+text('Approved destinations.',124,713,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0}),vis(t,35.4,39.05));
 s+=headline(t,39.15,46.15,['Accountability, built in.'],{x:170,y:275,size:96,label:t<42.5?'Role-based governance':'Policy Health Dashboard'});
 s+=headline(t,46.2,49.55,['See what','changes.'],{y:435,size:92,label:'Pulse'});
 s+=group(text('Regulatory intelligence.',125,680,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0})+text('Linked to original sources.',125,718,22,{font:'Plus Jakarta Sans',fill:'#CDB08A',spacing:0}),vis(t,46.8,49.5));
 const r={x:track(t,[[0,960],[12.8,610],[20.2,170],[26.8,700],[34.4,620],[38.8,170],[45.9,650],[49.3,510]],1),y:track(t,[[0,568],[12.8,255],[20.2,335],[26.8,265],[34.4,270],[38.8,335],[45.9,270],[49.3,390]],1),w:track(t,[[0,2],[12.8,1190],[20.2,1580],[26.8,1070],[34.4,1150],[38.8,1580],[45.9,1100],[49.3,900]],1),h:track(t,[[0,2],[12.8,650],[20.2,580],[26.8,630],[34.4,660],[38.8,580],[45.9,640],[49.3,480]],1)};
 const state=states.find(a=>t>=a[1]&&t<a[2]);
 if(open>.001){
  let image=state?images[state[0]]:images.assistant;
  s+=windowFrame(r,image,'main',open*(1-close),t);
  // Source UI changes inside a persistent shell; the preceding state exits before the next enters.
  if(state){const v=1-ease(t,state[1],.22);if(v>.001&&state[1]>14){const previous=states[Math.max(0,states.indexOf(state)-1)];s+=group(`<rect x="${r.x+1}" y="${r.y+40}" width="${r.w-2}" height="${r.h-41}" fill="#F3EEE4"/><image href="${images[previous[0]]}" x="${r.x}" y="${r.y+40}" width="${r.w}" height="${r.h-40}" preserveAspectRatio="xMidYMid meet"/>`,v*(1-close));}}
 }
 if(t>28&&t<29.8)s+=`<rect x="${r.x+36}" y="${r.y+r.h*.68}" width="${r.w*.80}" height="82" rx="12" stroke="#CDB08A" stroke-width="2" fill="none" opacity="${vis(t,28,29.8,.3)}"/>`;
 if(t>14.3&&t<49.5)s+=group(cursor(t,[[0,1640,800],[15,1630,680],[18,1410,675],[20,1630,450],[23,1170,665],[27,1560,735],[29,1280,705],[30,1560,725],[33,1540,730],[35,1480,750],[38,1490,775],[40,1450,790],[43,1250,605],[46,1460,690]],[18.5,23.5,28.9,32.8,37.8,41.5,47.5]),vis(t,14.3,49.5));
 s+=group(text('ONE CONNECTED PLATFORM',960,190,15,{anchor:'middle',font:'JetBrains Mono',fill:'#CDB08A',spacing:4})+text('Clarity, at every connection.',960,305,100,{anchor:'middle',spacing:-4}),vis(t,49.6,55.9,.7));
 if(hero>.001){s+=windowFrame({x:mix(510,80,hero),y:480,w:510,h:300},images.messages,'left',hero*(1-close));s+=windowFrame({x:mix(900,1330,hero),y:480,w:510,h:300},images.governance,'right',hero*(1-close));s+=text('EMPLOYEE · POLICY OWNER · SYSTEM ADMIN',960,940,15,{anchor:'middle',font:'JetBrains Mono',fill:'#CDB08A',spacing:4,opacity:hero*(1-close)});}
 let closing=wordmark(570,540,230)+text('Clarity meets governance.',960,655,64,{anchor:'middle',spacing:-2,opacity:damp(t,56.5,7)})+`<path d="M${960-185*damp(t,57,4)} 720H${960+185*damp(t,57,4)}" stroke="#CDB08A"/>`+text('KIONA WILSON · GRADUATION · DECEMBER 3, 2026',960,780,14,{anchor:'middle',font:'JetBrains Mono',fill:'#CDB08A',spacing:3,opacity:damp(t,57.3,6)});s+=group(closing,damp(t,55.65,6));
 s+=group(text((state?.[3]||'').toUpperCase(),96,1025,12,{font:'JetBrains Mono',fill:'#AFA294',spacing:2})+text(t>46&&t<49.7?'HISTORICAL PUBLIC FEED · NOV 18, 2026':'AUTHENTIC PRODUCT UI · DEMONSTRATION DATA',1824,1025,12,{anchor:'end',font:'JetBrains Mono',fill:'#AFA294',spacing:2}),vis(t,13.7,55.7));
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">${s}</svg>`;
}
