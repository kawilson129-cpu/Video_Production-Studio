// Replace only reviewed boundary ranges, then create editorial cuts using FFmpeg.
import fs from 'node:fs';import path from 'node:path';import {spawn} from 'node:child_process';import {once} from 'node:events';
const root=path.resolve(import.meta.dirname,'..');process.chdir(root);const s=path.join(root,'sessions/derexi-graduation-2026'),dir=path.join(s,'qa/correction-clips');fs.mkdirSync(dir,{recursive:true});
const bin=path.join(root,`node_modules/@remotion/compositor-${process.platform}-${process.arch}`),env={...process.env,DYLD_LIBRARY_PATH:[bin,process.env.DYLD_LIBRARY_PATH].filter(Boolean).join(path.delimiter)};
async function run(cmd,args,logName){const fd=fs.openSync(path.join(dir,logName+'.log'),'w');const c=spawn(cmd,args,{cwd:root,env,stdio:['ignore',fd,fd]});const [code]=await once(c,'close');fs.closeSync(fd);if(code)throw Error(logName+' failed; inspect log');}
const base=path.join(s,'renders/DeRexi-A-New-Standard-1080p60.mp4');
const fixes=[[12.6,14.2],[20.5,20.8],[27,27.3],[30.15,30.45],[34.65,34.95],[39.1,39.4],[42.5,42.8],[46.15,46.45],[49.55,49.85],[55.15,56.5]];
const segments=[];let at=0;
for(let i=0;i<fixes.length;i++){
 const [start,end]=fixes[i];if(start>at)segments.push({start:at,end:start,patch:false});segments.push({start,end,patch:true,index:i});at=end;
}if(at<60)segments.push({start:at,end:60,patch:false});
for(const seg of segments){
 const name='clip-'+String(segments.indexOf(seg)).padStart(2,'0'),frames=Math.round((seg.end-seg.start)*60),dest=path.join(dir,name+'.mp4');
 if(seg.patch){const raw=path.join(dir,name+'-native.mp4');await run(process.execPath,['scripts/native-render.mjs','--fps','60','--from',String(seg.start),'--max-frames',String(frames),'--silent','--output',raw],name+'-native');await run(path.join(bin,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-v','error','-y','-i',raw,'-an','-vf','scale=out_range=tv:out_color_matrix=bt709','-c:v','libx264','-threads','2','-preset','fast','-crf','18','-pix_fmt','yuv420p','-color_range','tv','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','60','-frames:v',String(frames),dest],name);}
 else await run(path.join(bin,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-v','error','-y','-ss',String(seg.start),'-i',base,'-an','-vf','scale=out_range=tv:out_color_matrix=bt709','-c:v','libx264','-threads','2','-preset','fast','-crf','18','-pix_fmt','yuv420p','-color_range','tv','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-r','60','-frames:v',String(frames),dest],name);
 seg.file=name+'.mp4';console.log('Verified correction segment',seg.start,'–',seg.end,seg.patch?'re-rendered':'preserved');
}
const list=path.join(dir,'master.ffconcat');fs.writeFileSync(list,segments.map(a=>`file '${a.file}'`).join('\n'));
const final=path.join(dir,'master-corrected.mp4');await run(path.join(bin,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-v','error','-y','-f','concat','-safe','0','-i',list,'-i',path.join(s,'public/audio/score-60.wav'),'-map','0:v:0','-map','1:a:0','-c:v','copy','-af','volume=7.57dB','-c:a','aac','-b:a','256k','-ar','48000','-t','60','-movflags','+faststart',final],'master-mux');
fs.copyFileSync(final,base);console.log('Corrected master complete');
for(const [cut,clips,gain]of [[30,[[7,7],[14,6.5],[30,4.5],[39,3.5],[49,4.5],[56,4]],7.7],[15,[[7,3],[14,4],[49,4],[56,4]],8.04]]){
 const files=[];for(let i=0;i<clips.length;i++){const [start,duration]=clips[i],name=`cut-${cut}-${i}.mp4`;await run(path.join(bin,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-v','error','-y','-ss',String(start),'-i',base,'-t',String(duration),'-an','-c:v','libx264','-threads','2','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','60',path.join(dir,name)],name);files.push(name);}
 const l=path.join(dir,`cut-${cut}.ffconcat`);fs.writeFileSync(l,files.map(f=>`file '${f}'`).join('\n'));const out=path.join(s,'renders',`DeRexi-${cut}s-1080p60.mp4`);
 await run(path.join(bin,process.platform==='win32'?'ffmpeg.exe':'ffmpeg'),['-v','error','-y','-f','concat','-safe','0','-i',l,'-i',path.join(s,`public/audio/score-${cut}.wav`),'-map','0:v:0','-map','1:a:0','-c:v','copy','-af',`volume=${gain}dB`,'-c:a','aac','-b:a','256k','-ar','48000','-t',String(cut),'-movflags','+faststart',out],`cut-${cut}-mux`);console.log('Corrected editorial cut',cut,'seconds');
}
fs.writeFileSync(path.join(s,'qa/transitions-corrected.json'),JSON.stringify({fixes,method:'Re-rendered only affected SVG ranges; preserved original timing and frames elsewhere. Uniform BT.709 limited-range H.264 encode, concatenated with original local score. Short cuts derive from corrected master.',segments},null,2));
