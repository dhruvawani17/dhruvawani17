// THE SIGNAL — original profile artwork for dhruvawani17.
// Self-contained SVG generator; no fonts, network calls or dependencies.
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs';
const themes={
 dark:{paper:'#10100f',ink:'#f2efe5',muted:'#b1afa4',accent:'#ff7548',line:'#484740',soft:'#292822',other:'#a7cec6'},
 light:{paper:'#f2efe5',ink:'#171713',muted:'#59574e',accent:'#b93812',line:'#b7b2a5',soft:'#ded9ca',other:'#356b66'}
};
const rnd=(n)=>((Math.sin(n*127.1+311.7)*43758.5453)%1+1)%1;
const num=x=>x.toFixed(2);
const font="Arial, Helvetica, sans-serif",mono="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const css='<style>.scan{animation:scan 3.2s cubic-bezier(.2,.8,.2,1) 2;transform-origin:center}.pulse{animation:pulse 2s ease-in-out 3}.trace{stroke-dasharray:1800;stroke-dashoffset:0;animation:trace 2.6s ease-out 1}@keyframes scan{0%{transform:translateY(-175px);opacity:0}12%{opacity:.8}90%{opacity:.8}100%{transform:translateY(175px);opacity:0}}@keyframes pulse{0%,100%{opacity:1}50%{opacity:.25}}@keyframes trace{from{stroke-dashoffset:1800}to{stroke-dashoffset:0}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>';
function frame(w,h,t,label,content){
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+w+' '+h+'" width="'+w+'" height="'+h+'" role="img" aria-label="'+label+'">'+css+'<rect width="'+w+'" height="'+h+'" rx="8" fill="'+t.paper+'"/>'+content+'</svg>\n';
}
function txt(x,y,s,size,fill,extra=''){return '<text x="'+x+'" y="'+y+'" font-family="'+font+'" font-size="'+size+'" fill="'+fill+'" '+extra+'>'+s+'</text>'}
function small(x,y,s,t,extra=''){return '<text x="'+x+'" y="'+y+'" font-family="'+mono+'" font-size="11" letter-spacing="1.2" fill="'+t.muted+'" '+extra+'>'+s+'</text>'}
function fingerprint(t){
 // Continuous, irregular ridge loops, all generated from the same mathematical field.
 const cx=710,cy=220;
 let paths='';
 for(let i=0;i<24;i++){
  let d='';
  const r=18+i*6.1;
  for(let j=0;j<=220;j++){
   const a=j/220*Math.PI*2;
   const warp=1+.075*Math.sin(3*a+.2)+.055*Math.cos(5*a-.8)+.045*Math.sin(2*a+i*.07);
   const x=cx+r*warp*Math.cos(a)+18*Math.sin(a)*Math.sin(i*.03);
   const y=cy+r*1.27*warp*Math.sin(a)+10*Math.cos(2*a+i*.04);
   d+=(j?'L':'M')+num(x)+' '+num(y);
  }
  paths+='<path d="'+d+'Z" fill="none" stroke="'+(i===8||i===17?t.accent:t.ink)+'" stroke-width="'+(i===8||i===17?2.5:1.25)+'" opacity="'+(i===8||i===17?1:.42+(i%5)*.1)+'" '+(i===17?'class="trace"':'')+'/>';
 }
 let dots='';
 for(let i=0;i<185;i++){const x=498+rnd(i+1)*414,y=47+rnd(i+500)*345;dots+='<circle cx="'+num(x)+'" cy="'+num(y)+'" r="'+(i%11===0?1.4:.55)+'" fill="'+t.ink+'" opacity=".15"/>'}
 return '<defs><clipPath id="fingerprint"><rect x="488" y="48" width="437" height="343" rx="3"/></clipPath></defs><g clip-path="url(#fingerprint)">'+dots+'<path d="M710 53V387 M493 220H923" stroke="'+t.line+'" stroke-dasharray="3 6"/>'+paths+'<path d="M488 220H925" stroke="'+t.accent+'" stroke-width="1.1" class="scan" opacity=".65"/></g><g fill="none" stroke="'+t.accent+'" stroke-width="1.2"><path d="M490 72V49H514 M900 49H924V72 M490 367V390H514 M900 390H924V367"/><path d="M760 126l44 -35h87 M660 286l-46 43h-95"/></g><g fill="'+t.accent+'"><circle cx="760" cy="126" r="3.5" class="pulse"/><circle cx="660" cy="286" r="3.5"/></g>'+small(889,85,'SIGNAL / 01',t,'text-anchor="end"')+small(521,344,'HUMAN IN THE LOOP',t);
}
function cover(t){
 return frame(960,480,t,'The Signal — Dhruva Wani. An original generative fingerprint, representing human intelligence and code.', 
 '<path d="M30 46H930 M30 407H930" stroke="'+t.line+'"/>'+small(30,31,'DW / INDEPENDENT ENGINEERING',t)+small(930,31,'MUMBAI, IN  •  EST. 2024',t,'text-anchor="end"')+
 '<circle cx="36" cy="78" r="4" fill="'+t.accent+'" class="pulse"/>'+small(49,82,'A HUMAN BEHIND THE MACHINE',t)+
 txt(25,175,'DHRUVA',101,t.ink,'font-weight="900" letter-spacing="-7" textLength="455" lengthAdjust="spacingAndGlyphs"')+
 txt(25,271,'WANI.',115,t.ink,'font-weight="900" letter-spacing="-8" textLength="340" lengthAdjust="spacingAndGlyphs"')+
 '<path d="M31 290H459" stroke="'+t.accent+'" stroke-width="4"/>'+
 txt(30,324,'Turning noise into',25,t.ink,'font-weight="600"')+
 txt(30,355,'intelligence.',30,t.accent,'font-weight="700"')+
 small(30,382,'AI / SOFTWARE / DATA / AGENTS',t)+fingerprint(t)+
 txt(30,449,'THE SIGNAL',31,t.ink,'font-weight="900" letter-spacing="-1.5"')+
 small(930,440,'A LIVING README  /  VOL. 01',t,'text-anchor="end"')+
 small(930,457,'ART + CODE + REAL-WORLD SYSTEMS',t,'text-anchor="end"'));
}
function atlas(t){
 // Three interconnected illustrations, not individual cards: water contours, a voice waveform, climate paths.
 let water='',wave='',climate='';
 for(let k=0;k<8;k++){let d='';for(let j=0;j<=70;j++){let x=55+j*3.3,y=142+k*9+Math.sin(j*.14+k*.35)*12+Math.sin(j*.31)*3;d+=(j?'L':'M')+num(x)+' '+num(y)}water+='<path d="'+d+'" fill="none" stroke="'+(k===3?t.accent:t.other)+'" stroke-width="'+(k===3?2:1)+'" opacity="'+(k===3?1:.55)+'"/>'}
 for(let j=0;j<51;j++){let x=365+j*4.4,h=4+Math.abs(Math.sin(j*.91)*Math.cos(j*.17))*77;wave+='<path d="M'+num(x)+' '+num(177-h/2)+'V'+num(177+h/2)+'" stroke="'+(j%7===0?t.accent:t.ink)+'" stroke-width="1.9" opacity="'+(.43+(j%5)*.12)+'"/>'}
 for(let k=0;k<7;k++){let d='';for(let j=0;j<=60;j++){let x=674+j*3.5,y=222-(j/60)*85+Math.sin(j*.16+k*.72)*16+k*5;d+=(j?'L':'M')+num(x)+' '+num(y)}climate+='<path d="'+d+'" fill="none" stroke="'+(k===3?t.accent:t.other)+'" stroke-width="'+(k===3?2:1)+'" opacity="'+(k===3?1:.55)+'"/>'}
 return frame(960,320,t,'Selected work: AquaTrace flood intelligence, AI Voice Agents, and ENSO climate-risk modeling. Original conceptual illustrations.',
 small(30,30,'THE SIGNAL / SELECTED WORK',t)+small(930,30,'THREE SYSTEMS • ONE QUESTION',t,'text-anchor="end"')+'<path d="M30 45H930 M330 67V275 M640 67V275 M30 282H930" stroke="'+t.line+'"/>'+
 [30,350,660].map((x,i)=>small(x,72,'0'+(i+1)+'  /  '+['PERCEPTION','INTERACTION','PREDICTION'][i],t)).join('')+
 txt(30,105,'AquaTrace',29,t.ink,'font-weight="800" letter-spacing="-1"')+txt(350,105,'Voice Agents',29,t.ink,'font-weight="800" letter-spacing="-1"')+txt(660,105,'ENSO Risk',29,t.ink,'font-weight="800" letter-spacing="-1"')+
 water+wave+climate+
 '<path d="M55 238H285 M365 238H595 M674 238H904" stroke="'+t.line+'"/>'+
 small(30,264,'SEE → DECIDE → ACT',t)+small(350,264,'LISTEN → REASON → SPEAK',t)+small(660,264,'DATA → ESTIMATE → VERIFY',t)+
 small(30,306,'CONCEPTUAL SYSTEM ILLUSTRATIONS  /  NOT MEASURED DATA',t)+small(930,306,'FIG. 02',t,'text-anchor="end"'));
}
mkdirSync('assets',{recursive:true});
for(const [mode,t] of Object.entries(themes)){writeFileSync('assets/signal-cover-'+mode+'.svg',cover(t));writeFileSync('assets/signal-atlas-'+mode+'.svg',atlas(t))}

// Install the editorial layout once, then preserve future README edits.
if(!readFileSync('README.md','utf8').includes('assets/signal-cover-dark.svg'))writeFileSync('README.md',readFileSync('scripts/signal-profile.md','utf8'));
