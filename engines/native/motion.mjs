// Independent deterministic SVG adapter. No browser, React renderer or cross-engine import contract.
let outlines={};
export function setFontOutlines(fonts){outlines=fonts;}
export const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
export const ease=(t,s,d=.8)=>{const p=clamp((t-s)/d);return p*p*(3-2*p)};
export const damp=(t,s,w=12)=>{const p=Math.max(0,t-s)*w;return 1-Math.exp(-p)*(1+p)};
export const mix=(a,b,p)=>a+(b-a)*p;
export const vis=(t,a,b,d=.4)=>ease(t,a,d)*(1-ease(t,b-d,d));
export function track(t,keys,d=.9){let v=keys[0][1];for(let i=1;i<keys.length;i++)v+=(keys[i][1]-keys[i-1][1])*ease(t,keys[i][0],d);return v;}
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
export function textWidth(s,size=80,font='Fraunces',spacing=-2){const f=outlines[font]||Object.values(outlines)[0];if(!f)return String(s).length*size*.55;return [...String(s)].reduce((w,c)=>w+(f.glyphs[c]?.advance||f.unitsPerEm*.4)*size/f.unitsPerEm+spacing,0)-spacing;}
export function text(s,x,y,size=80,{fill='#F3EEE4',font='Fraunces',anchor='start',spacing=-2,opacity=1,weight=400}={}){
 const f=outlines[font]||Object.values(outlines)[0];if(!f)return `<text x="${x}" y="${y}" fill="${fill}" font-family="${font}" font-size="${size}" text-anchor="${anchor}" letter-spacing="${spacing}" opacity="${opacity}">${esc(s)}</text>`;
 const scale=size/f.unitsPerEm,w=textWidth(s,size,font,spacing);let cursor=anchor==='middle'?-w/2:anchor==='end'?-w:0,body='';
 for(const c of String(s)){const g=f.glyphs[c]||f.glyphs['?'];if(g.path)body+=`<path d="${g.path}" transform="translate(${cursor} 0) scale(${scale} ${-scale})"/>`;cursor+=g.advance*scale+spacing;}
 return `<g transform="translate(${x} ${y})" fill="${fill}" opacity="${opacity}" aria-label="${esc(s)}">${body}</g>`;
}
export const group=(body,opacity=1,transform='')=>`<g opacity="${Math.max(0,Math.min(1,opacity))}" transform="${transform}">${body}</g>`;
export function wordmark(name,x,y,size=210,{opacity=1,accentIndex=-1,color='#F3EEE4',accent='#CDB08A',font='Fraunces'}={}){const spacing=-size*.045;let offset=0,body='';for(const [i,c]of [...name].entries()){body+=text(c,x+offset,y,size,{spacing,font,fill:i===accentIndex?accent:color});offset+=textWidth(c,size,font,spacing)+spacing;}return group(body,opacity);}
export function headline(t,start,end,lines,{x=120,y=375,size=88,label='',width=500}={}){let body='';if(label)body+=text(label.toUpperCase(),x,y-70,16,{fill:'#CDB08A',font:'JetBrains Mono',spacing:3});lines.forEach((s,i)=>body+=text(s,x,y+i*size*1.1+(1-damp(t,start+i*.1))*24,size,{opacity:damp(t,start+i*.1)}));return group(body,vis(t,start,end),`translate(0 ${(1-damp(t,start))*25})`);}
export function windowFrame({x,y,w,h},image,id='window',opacity=1,t=0,label='Product preview'){if(w<5||h<5)return '';return group(`<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20"/></clipPath></defs><rect x="${x+6}" y="${y+22}" width="${w}" height="${h}" rx="22" fill="#000" opacity=".3"/><g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#F3EEE4"/>${image?`<image href="${image}" x="${x}" y="${y+40}" width="${w}" height="${Math.max(1,h-40)}" preserveAspectRatio="xMidYMid meet"/>`:''}<rect x="${x}" y="${y}" width="${w}" height="40" fill="#211A15"/>${[0,1,2].map(n=>`<circle cx="${x+22+n*15}" cy="${y+20}" r="3.5" fill="${n?'#64574C':'#CDB08A'}"/>`).join('')}${text(label,x+w/2,y+25,12,{anchor:'middle',fill:'#CDB08A',font:'JetBrains Mono',spacing:1.5})}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#window-sheen)" opacity=".05"/></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" stroke="#CDB08A" stroke-opacity=".65" stroke-width="1.2" fill="none"/>`,opacity);}
export function cursor(t,points,clicks=[]){const x=track(t,points.map(p=>[p[0],p[1]]),.65),y=track(t,points.map(p=>[p[0],p[2]]),.65);let body='';for(const c of clicks){const d=t-c;if(d>=0&&d<.5)body+=`<circle cx="0" cy="0" r="${12+d*80}" fill="none" stroke="#CDB08A" stroke-width="2" opacity="${1-d*2}"/>`;}body+='<path d="M0 0L25 23L14 24L9 36Z" fill="#CDB08A" stroke="#211A15" stroke-width="1.4"/>';return group(body,1,`translate(${x} ${y})`);}
