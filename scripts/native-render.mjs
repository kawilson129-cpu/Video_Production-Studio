// Browser-free rendering of an explicitly authored SVG composition; not a Remotion renderer.
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
const root=path.resolve(import.meta.dirname,'..');process.chdir(root);
const args=process.argv.slice(2),option=(n,d)=>{const i=args.indexOf('--'+n);return i<0?d:args[i+1]};
const slug=option('session','derexi-graduation-2026');if(!/^[a-z0-9][a-z0-9-]*$/.test(slug))throw Error('Invalid session slug');
const session=path.join(root,'sessions',slug),cut=Number(option('cut','60')),fps=Number(option('fps','60')),scale=Number(option('scale','1'));
if(![15,30,60].includes(cut)||![30,60].includes(fps)||scale<=0||scale>1)throw Error('Use cut 15/30/60, fps 30/60, scale 0–1');
const cache=path.join(root,'.cache/fontconfig');fs.mkdirSync(cache,{recursive:true});
const conf=path.join(cache,'fonts.conf');const fontdir=path.join(session,'public/fonts');
const xml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
fs.writeFileSync(conf,`<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "urn:fontconfig:fonts.dtd"><fontconfig><dir>${xml(fontdir)}</dir><dir>/System/Library/Fonts</dir><cachedir>${xml(cache)}</cachedir></fontconfig>`);
process.env.FONTCONFIG_FILE=conf;process.env.FONTCONFIG_PATH=cache;
const {default:sharp}=await import('sharp');sharp.cache({memory:64,files:0,items:32});sharp.concurrency(2);
const composition=await import(pathToFileURL(path.join(session,'composition/native.mjs')));
const images={};for(const [name,crop]of Object.entries(composition.screenCrops||{})){
 const file=name==='feedback'?'assistant':name==='mobile'?'library-mobile':name;
 const bytes=await sharp(path.join(session,'public/screens',file+'.png')).extract({left:crop[0],top:crop[1],width:crop[2],height:crop[3]}).resize({width:1500}).jpeg({quality:94,chromaSubsampling:'4:4:4'}).toBuffer();
 images[name]='data:image/jpeg;base64,'+bytes.toString('base64');
}
const from=Number(option('from','0'));
const draw=t=>composition.draw(composition.timeForCut?composition.timeForCut(t,cut):t,images);
const w=Math.round(1920*scale/2)*2,h=Math.round(1080*scale/2)*2;
fs.mkdirSync(path.join(session,'qa/frames'),{recursive:true});fs.mkdirSync(path.join(session,'previews'),{recursive:true});fs.mkdirSync(path.join(session,'renders'),{recursive:true});
if(args.includes('--frames')){
 const times=option('times','1,4,8,11,15,18,23,25,28,31,36,40,44,47,51,54,57,59').split(',').map(Number);
 for(const t of times){const svg=draw(t);await sharp(Buffer.from(svg)).resize(w,h).png().toFile(path.join(session,'qa/frames',`native-${String(t).replace('.','_')}.png`));}
 const cellW=480,cellH=302,cols=4,rows=Math.ceil(times.length/cols),tiles=[];
 for(let i=0;i<times.length;i++){
  const b=await sharp(path.join(session,'qa/frames',`native-${String(times[i]).replace('.','_')}.png`)).resize(480,270).extend({top:0,bottom:32,left:0,right:0,background:'#100D0B'}).composite([{input:Buffer.from(`<svg width="480" height="302"><text x="12" y="292" fill="#CDB08A" font-family="monospace" font-size="16">${times[i]}s</text></svg>`)}]).toBuffer();
  tiles.push({input:b,left:(i%cols)*cellW,top:Math.floor(i/cols)*cellH});
 }
 await sharp({create:{width:cols*cellW,height:rows*cellH,channels:3,background:'#100D0B'}}).composite(tiles).jpeg({quality:92}).toFile(path.join(session,'qa/contact-sheet.jpg'));
 console.log('Rendered',times.length,'representative native frames and contact sheet');
}else if(args.includes('--web-preview')){
 const {build}=await import('esbuild');
 const result=await build({stdin:{contents:`import {draw} from ${JSON.stringify(path.join(session,'composition/native.mjs'))};window.studioDraw=draw;`,resolveDir:root},bundle:true,write:false,format:'iife',platform:'browser'});
 const js=result.outputFiles[0].text;
 const html=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DeRexi — A New Standard · Studio preview</title><link rel="stylesheet" href="../public/fonts.css"><style>*{box-sizing:border-box}body{margin:0;background:#090706;color:#F3EEE4;font:14px 'Plus Jakarta Sans',sans-serif}main{width:min(100vw,1440px);margin:20px auto}#stage{width:100%;aspect-ratio:16/9}#stage svg{display:block;width:100%;height:100%}footer{display:flex;gap:18px;align-items:center;padding:20px 4px}button{padding:12px 18px;background:#CDB08A;border:0;border-radius:5px;color:#211A15;cursor:pointer}input{flex:1;accent-color:#CDB08A}small{color:#afa294}</style><main><div id="stage" aria-label="Film preview"></div><footer><button id="play">Play</button><input id="seek" aria-label="Film time" type="range" min="0" max="59.9833" step="0.016667" value="0"><output id="time">0.00s</output><button id="sound">Sound off</button></footer><small>Editable sources: composition/Film.tsx (Remotion), composition/native.mjs (native adapter). Demonstration data. Space: play/pause.</small></main><audio id="music" src="../public/audio/score-60.wav" preload="auto"></audio><script>${js}</script><script>const images=${JSON.stringify(images)};const stage=document.getElementById('stage'),slider=document.getElementById('seek'),music=document.getElementById('music');let time=0,playing=false,last=0,sound=false;function draw(){stage.innerHTML=window.studioDraw(time,images);slider.value=time;document.getElementById('time').value=time.toFixed(2)+'s';}function toggle(){playing=!playing;document.getElementById('play').textContent=playing?'Pause':'Play';if(playing&&sound){music.currentTime=time;music.play()}else music.pause();}document.getElementById('play').onclick=toggle;document.getElementById('sound').onclick=()=>{sound=!sound;document.getElementById('sound').textContent=sound?'Sound on':'Sound off';if(sound&&playing){music.currentTime=time;music.play()}else music.pause()};slider.oninput=()=>{time=+slider.value;music.currentTime=time;draw()};document.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();toggle()}};function tick(now){if(playing){time=Math.min(59.9833,time+(last?(now-last)/1000:0));draw();if(time>=59.9833){playing=false;music.pause();document.getElementById('play').textContent='Play';time=0}}last=now;requestAnimationFrame(tick)}draw();document.fonts.ready.then(()=>{draw();document.title="DeRexi — Preview ready"});requestAnimationFrame(tick);</script></html>`;
 fs.writeFileSync(path.join(session,'previews/index.html'),html);console.log('Standalone offline preview:',path.relative(root,path.join(session,'previews/index.html')));
}else{
 const platform=process.platform==='win32'?'win32':process.platform,binaries=path.join(root,`node_modules/@remotion/compositor-${platform}-${process.arch}`);
 const ffmpeg=path.join(binaries,process.platform==='win32'?'ffmpeg.exe':'ffmpeg');
 const out=option('output',path.join(session,scale<1?'previews':'renders',`DeRexi-${cut}s-${fps}fps${scale<1?'-preview':''}.mp4`));
 const maxFrames=Math.min(Math.round(cut*fps),Number(option('max-frames',String(cut*fps))));
 const log=fs.openSync(path.join(session,'qa',`encode-${cut}-${fps}-${scale}.log`),'w');
 const params=['-y','-f','image2pipe','-vcodec','mjpeg','-framerate',String(fps),'-i','pipe:0'];
 const silent=args.includes('--silent');if(!silent)params.push('-i',path.join(session,'public/audio',`score-${cut}.wav`));
 params.push('-c:v','libx264','-threads','3','-preset',scale<1?'veryfast':'fast','-crf',scale<1?'25':'18','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709');
 if(!silent)params.push('-c:a','aac','-b:a','256k');params.push('-movflags','+faststart','-t',String(maxFrames/fps),out);
 const child=spawn(ffmpeg,params,{env:{...process.env,DYLD_LIBRARY_PATH:[binaries,process.env.DYLD_LIBRARY_PATH].filter(Boolean).join(path.delimiter)},stdio:['pipe','ignore',log]});
 let failed;child.on('error',e=>failed=e);child.stdin.on('error',e=>failed=e);
 const done=once(child,'close');const started=Date.now();
 let previousFrame, bytes;
 for(let f=0;f<maxFrames;f++){
  if(failed)throw failed;
  const frame=draw(from+f/fps);
  if(frame!==previousFrame){
   bytes=await sharp(Buffer.from(frame)).resize(w,h).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
   previousFrame=frame;
  }
  if(!child.stdin.write(bytes))await Promise.race([once(child.stdin,'drain'),done.then(([code])=>{throw Error('FFmpeg closed '+code+'; see encode log')})]);
  if(f%fps===0)console.log(JSON.stringify({seconds:f/fps,total:maxFrames/fps,elapsed:Math.round((Date.now()-started)/1000)}));
 }
 child.stdin.end();const [code]=await done;fs.closeSync(log);if(code!==0)throw Error('FFmpeg failed; inspect encode log');
 fs.writeFileSync(path.join(session,'qa',`${path.basename(out,'.mp4')}-render.json`),JSON.stringify({adapter:'native SVG + Sharp + FFmpeg; separate implementation of the approved storyboard',output:path.relative(root,out),width:w,height:h,fps,frames:maxFrames,duration:maxFrames/fps,sourceFromSeconds:from,audio:!silent,deterministic:true,elapsedSeconds:(Date.now()-started)/1000},null,2));
 console.log('Rendered',path.relative(root,out));
}
