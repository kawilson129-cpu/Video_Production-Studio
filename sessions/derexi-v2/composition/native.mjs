import {text, group, ease, mix, cursor, setFontOutlines, wordmark} from '../../../engines/native/motion.mjs';
import fonts from '../../../brand-kits/derexi/font-paths.json' with {type:'json'};
setFontOutlines(fonts);
export const screenCrops={assistant:[180,75,1080,550],library:[195,580,1040,490],dashboard:[185,155,1050,610]};
const gold='#dfba81', ivory='#f3eee4';
const label=(s,x,y)=>text(s,x,y,19,{font:'JetBrains Mono',fill:gold,spacing:4});
const brand=(x,y,size)=>wordmark('DeRexi',x,y,size,{accentIndex:4});
function panel(image,x,y,w,h){
 return `<rect x="${x-10}" y="${y-10}" width="${w+20}" height="${h+20}" rx="9" fill="#1e1511" stroke="#9b784f"/><image href="${image}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
}
function archive(t,images){
 const settle=ease(t,2.1,2), zoom=ease(t,5.1,2.3);
 let panels='';
 for(let i=4;i>=0;i--){
  const x= 880+i*142-settle*i*62, y=250-i*36;
  panels+=group(panel(images[i%2?'library':'assistant'],x,y,850,433),1-i*.13);
 }
 return group(panels,1,`translate(${-680*zoom} ${160*zoom}) scale(${1+.32*zoom})`)
  +group(label('THE POLICY ASSISTANT',110,320)+text('Find the',110,460,116)+text('source.',110,593,116),1-ease(t,4.9,.6),`translate(${-180*zoom} 0)`)
  +group(brand(110,153,72)+label('DEMONSTRATION DATA',110,1008),1)
  +group(cursor(t,[[0,1500,740],[5.4,1100,790],[6.7,1050,760]],[7.4]),ease(t,5.2,.6));
}
function lens(t,images){
 const open=ease(t,2.5,2.4), close=ease(t,7.1,1.2);
 const rx=mix(250,790,open), ry=mix(250,430,open);
 const angle=mix(-24,0,open);
 return `<defs><clipPath id="lens"><ellipse cx="960" cy="540" rx="${rx}" ry="${ry}"/></clipPath></defs>
 <g transform="rotate(${angle} 960 540)">${Array.from({length:9},(_,i)=>`<ellipse cx="960" cy="540" rx="${rx+i*18}" ry="${ry+i*12}" fill="none" stroke="${gold}" opacity="${.53-i*.049}"/>`).join('')}</g>`
 +group(`<g clip-path="url(#lens)">${panel(images.dashboard,220,110,1480,860)}</g>`,open*(1-close))
 +group(text('x',960,665,355,{anchor:'middle',fill:gold}),1-open)
 +group(brand(665,605,225)+text('Clarity meets governance.',960,738,45,{anchor:'middle'}),close)
 +label('POLICY HEALTH',95,126)+label('DEMONSTRATION DATA',95,1015);
}
function answer(t,images){
 const slide=ease(t,1.8,1.35), focus=ease(t,5.4,1.6);
 const x=mix(1970,260,slide)-90*focus, y=225-55*focus, w=1400+140*focus;
 const reveal=ease(t,3.52,.7);
 return group(text('What does the policy say?',960,580,110,{anchor:'middle'}),1-slide,`translate(${-650*slide} 0)`)
 +group(panel(images.assistant,x,y,w,w*550/1080),slide)
 +group(brand(105,150,75)+label('FROM QUESTION TO POLICY OWNER',900,143),slide)
 +group(cursor(t,[[0,1560,780],[2.8,1290,720],[3.9,1230,710]],[3.52]),ease(t,2.4,.6)*(1-focus))
 +group(`<path d="M100 1017 H${100+1720*reveal}" stroke="${gold}" stroke-width="2"/>`,1)
 +label('AUTHENTIC ASSISTANT UI / DEMONSTRATION DATA',100,1048);
}
const scenes={archive,lens,answer};
export function draw(t,images){
 const scene=scenes[process.env.DEREXI_CONCEPT || 'archive'];
 return `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080"><defs><radialGradient id="stage"><stop stop-color="#3d281d"/><stop offset="1" stop-color="#0e0a09"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#stage)"/>${scene(t,images)}</svg>`;
}
