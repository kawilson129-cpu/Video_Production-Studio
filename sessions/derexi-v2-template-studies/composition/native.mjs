import {text, ease, mix, group, wordmark, setFontOutlines} from '../../../engines/native/motion.mjs';
import fonts from '../../../brand-kits/derexi/font-paths.json' with {type:'json'};
import {orbit, planeScale, sendAt, typedQuestion} from './upstream-motion.mjs';
setFontOutlines(fonts);
export const screenCrops = process.env.DEREXI_CONCEPT==='approved'
  ? {assistant:[195,75,1065,472], library:[188,584,1020,488], dashboard:[188,165,1050,815]}
  : {assistant:[180,75,1080,550],library:[195,580,1040,490],dashboard:[185,155,1050,610]};
const gold='#ddb985', ivory='#f3eee4';
const label=(s,x,y)=>text(s,x,y,21,{font:'JetBrains Mono',fill:gold,spacing:2});
const title=(s,x,y,size)=>text(s,x,y,size,{fill:ivory});
const brand=(x,y,size)=>wordmark('DeRexi',x,y,size,{accentIndex:4});
function image(href,x,y,w,h,fit="slice"){
  return `<image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid ${fit}"/>`;
}
function dolly(t, screens){
  const move=ease(t,3.3,2.3), z=planeScale(t-.3,350);
  const layers=[[-410,'dashboard'],[-220,'library'],[350,'assistant']];
  let planes='';
  for(const [depth,key] of layers){
    const scale=planeScale(t-.3,depth);
    const x=key==='assistant'?mix(1180,960,move):1180-depth*.85;
    const y=540+depth*.38*(1-move);
    planes+=group(`<rect x="-510" y="-276" width="1020" height="552" fill="#241711" stroke="${gold}"/>`+image(screens[key],-500,-255,1000,510),key==='assistant'?1:.64*(1-move),`translate(${x} ${y}) scale(${key==='assistant'?mix(scale*.52,1.49,move):scale*.9})`);
  }
  return planes+group(title('Policy, in focus.',100,545,98)+label('POLICY ASSISTANT',105,420),1-move,`translate(${-(z-1)*90} 0)`)+brand(100,130,78);
}
function ring(t,screens){
  const [x,y]=orbit(t,290), expand=ease(t,2,2.4);
  const rx=mix(290,745,expand),ry=mix(290,408,expand);
  return `<defs><clipPath id="iris"><ellipse cx="960" cy="536" rx="${rx}" ry="${ry}"/></clipPath></defs>`
   +group(`<g clip-path="url(#iris)">${image(screens.dashboard,213,105,1494,860)}</g>`,expand)
   +`<ellipse cx="960" cy="536" rx="${rx}" ry="${ry}" fill="none" stroke="${gold}" stroke-width="2"/>`
   +group(`<circle cx="${960+x}" cy="${536+y}" r="8" fill="${gold}"/>`,1-expand)
   +group(text('x',960,645,350,{anchor:'middle',fill:gold}),1-expand)
   +brand(92,131,77)+label('POLICY HEALTH',1550,118);
}
function workflow(t,screens){
  const question=typedQuestion(t), morph=ease(t,sendAt,.95);
  const x=mix(294,150,morph), y=mix(430,169,morph);
  const width=mix(1332,1620,morph), height=mix(104,817,morph);
  return `<defs><clipPath id="reply"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="14"/></clipPath></defs>`
   +`<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="14" fill="#221710" stroke="${gold}"/>`
   +group(`<g clip-path="url(#reply)">${image(screens.assistant,150,169,1620,817,process.env.DEREXI_CONCEPT==='approved'?'meet':'slice')}</g>`,morph)
   +group(title(question,324,497,43)+label('ASK A POLICY QUESTION',316,398),1-morph)
   +brand(100,126,78)+label('POLICY ASSISTANT',1505,118);
}
export function draw(t, screens){
  if(process.env.DEREXI_CONCEPT==="approved")return drawApproved(t,screens);
  const scenes={dolly,ring,workflow};
  const scene=scenes[process.env.DEREXI_CONCEPT||'dolly'];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><radialGradient id="stage"><stop stop-color="#493224"/><stop offset="1" stop-color="#100b09"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#stage)"/>${scene(t,screens)}${label('DEMONSTRATION DATA',100,1030)}</svg>`;
}

// Approved C sequence. Keep the product surface in motion through the handoffs.
export function drawApproved(t,screens){
  const handoff=ease(t,8.5,1.6), library=ease(t,10.1,1.35), health=ease(t,16.8,1.45);
  const finish=ease(t,24.3,1.7);
  const questionIn=ease(t,.85,.6);
  const opening=group(label('A POLICY EXCEPTION',114,292)+title('Who makes',106,518,154)+title('the call?',106,689,154),1-questionIn,`translate(${-510*questionIn} 0)`);
  const question=opening+group(workflow(Math.max(0,t-1.25)*1.9,screens),questionIn,`translate(${360*(1-questionIn)} 0)`);
  const x=mix(1580,690,handoff), y=285, w=1110, h=568;
  const proof=image(screens.library,x,y,w,h,"meet");
  const metrics=image(screens.dashboard,x,y,w,h,"meet");
  const swipe=(asset,amount,id)=>`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w*amount}" height="${h}"/></clipPath></defs><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#21170f"/>${asset}</g>`;
  const reading=health>=1
    ? title('See what’s due.',110,535,58)+label('CLARIFICATION REQUESTS',112,614)+label('INCIDENTS IN FLIGHT',112,657)+label('REVIEWS DUE',112,700)
    : title('Find the policy.',110,535,58)+label('INFORMATION HANDLING',112,614)
      +title('Verify authorization before',112,674,34)+title('sharing customer information.',112,718,34);
  const stage=group(question,1-handoff,`translate(${-460*handoff} 0)`)
    +group(`<rect x="${x-9}" y="${y-9}" width="${w+18}" height="${h+18}" fill="#21170f" stroke="${gold}"/>`
      +image(screens.assistant,x,y,w,h,"meet")+swipe(proof,library,'library-wipe')+swipe(metrics,health,'health-wipe')
      +label(health>=1?'POLICY HEALTH':'POLICY LIBRARY',112,440)+reading
      +brand(100,126,78)+label('DEMONSTRATION DATA',100,1030),handoff,`translate(${-460*finish} 0) scale(${1-.13*finish})`);
  const close=group(brand(575,548,240)+text('Clarity meets governance.',960,648,61,{anchor:'middle'})+text('DECEMBER 3, 2026',960,746,20,{anchor:'middle',font:'JetBrains Mono',fill:gold,spacing:4}),finish);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><radialGradient id="approved-bg"><stop stop-color="#422c20"/><stop offset="1" stop-color="#100b09"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#approved-bg)"/>${group(stage,1-finish)}${close}</svg>`;
}
