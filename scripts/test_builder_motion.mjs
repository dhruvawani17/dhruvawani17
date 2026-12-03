// Verify actual generated SVG motion and geometry in headless Chrome.
// CSS animation is evaluated directly in the browser; no dependency installation.
import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
const dir=mkdtempSync(join(tmpdir(),'svg-motion-'));
const chrome=process.env.CHROME_BIN||'google-chrome';
try{
 const cards=['aqua','voice','enso','bridge','end','hero'];
 for(const theme of ['dark','light']){
  for(const card of cards){
   const svg=readFileSync('assets/builder-'+card+'-'+theme+'.svg','utf8');
   const targets={aqua:['.orbit','.waterline'],voice:['.float','.wavebar'],enso:['.orbit','.chartbar'],bridge:['.float'],end:['.float'],hero:['.float','.orbit']}[card];
   const html='<!doctype html><meta charset="utf-8"><style>body{margin:0}</style>'+svg+'<pre id="result">PENDING</pre><script>try{const targets='+JSON.stringify(targets)+';let out=[];for(const sel of targets){const el=document.querySelector(sel);if(!el)throw Error("Missing "+sel);const a=el.getAnimations().find(x=>x.effect.getTiming().iterations===Infinity);if(!a)throw Error("No infinite animation "+sel);a.pause();const dur=a.effect.getTiming().duration;const delay=a.effect.getTiming().delay||0;const measure=()=>{const b=el.getBoundingClientRect(),m=el.getCTM();return {x:b.x,y:b.y,w:b.width,h:b.height,transform:getComputedStyle(el).transform,opacity:getComputedStyle(el).opacity,ctm:[m.a,m.b,m.c,m.d,m.e,m.f]}};a.currentTime=delay+dur*.12;const one=measure();a.currentTime=delay+dur*.62;const two=measure();if(JSON.stringify(one)===JSON.stringify(two))throw Error("Motion unchanged "+sel);if(sel===".float"){const root=document.querySelector("svg").getBoundingClientRect();for(const b of [one,two]){if(b.x<root.x-1||b.y<root.y-1||b.x+b.w>root.right+1||b.y+b.h>root.bottom+1)throw Error("Float outside frame "+JSON.stringify(b));}if(el.hasAttribute("transform"))throw Error("Position and animation share an element");}out.push(sel);}document.querySelector("#result").textContent="PASS:"+out.join(",");}catch(e){document.querySelector("#result").textContent="FAIL:"+e.message;}</script>';
   const path=join(dir,card+'-'+theme+'.html');writeFileSync(path,html);
   const result=execFileSync(chrome,['--headless','--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--no-first-run','--dump-dom',pathToFileURL(path).href],{encoding:'utf8',timeout:25000,maxBuffer:8*1024*1024,stdio:['ignore','pipe','ignore']});
   const status=result.match(/<pre id="result">([^<]*)<\/pre>/)?.[1];
   if(!status?.startsWith('PASS:'))throw Error(card+' '+theme+': '+status);
   console.log(card+' '+theme+': '+status);
  }
 }
}finally{rmSync(dir,{recursive:true,force:true})}
