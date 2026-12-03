// Original self-contained SVG artwork. Re-run with node scripts/generate_builder.mjs.
import {writeFileSync,mkdirSync,readFileSync} from 'node:fs';
const theme={
  "dark": {
    "bg": "#08091b",
    "bg2": "#14102e",
    "ink": "#f8f6ff",
    "muted": "#aeb9da",
    "line": "#38356a",
    "cyan": "#54f5ef",
    "pink": "#ff6bd6",
    "purple": "#a48cff",
    "gold": "#ffdc79",
    "card": "#121530",
    "land": "#201c4e"
  },
  "light": {
    "bg": "#eef4ff",
    "bg2": "#e6e2ff",
    "ink": "#172247",
    "muted": "#485782",
    "line": "#a3a9d6",
    "cyan": "#007e87",
    "pink": "#b01b86",
    "purple": "#6844d8",
    "gold": "#946100",
    "card": "#f9faff",
    "land": "#c0b9ed"
  }
};
function artFactory(themes){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const font="Arial, Helvetica, sans-serif", mono="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
 const n=x=>Number(x.toFixed(2)), rand=i=>((Math.sin(i*78.233+19.19)*43758.5453)%1+1)%1;
 const txt=(x,y,s,size,color,attrs="")=>`<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" fill="${color}" ${attrs}>${esc(s)}</text>`;
 const monoText=(x,y,s,size,color,attrs="")=>`<text x="${x}" y="${y}" font-family="${mono}" font-size="${size}" fill="${color}" ${attrs}>${esc(s)}</text>`;
 const css=`<style>
 .twinkle{animation:twinkle 2.6s ease-in-out infinite alternate}.float{transform-box:view-box;transform-origin:0 0;animation:float 2.5s ease-in-out infinite alternate}.wavebar{transform-box:fill-box;transform-origin:center;animation:wavebar 1.25s ease-in-out infinite alternate}.chartbar{transform-box:fill-box;transform-origin:center bottom;animation:chartbar 3.8s ease-in-out infinite alternate}.waterline{animation:waterline 2.4s ease-in-out infinite alternate}.beaconRing{transform-box:fill-box;transform-origin:center;animation:beaconRing 2.6s ease-in-out infinite}.glint{animation:glint 3.4s ease-in-out infinite}.beam{animation:beam 7s ease-in-out infinite}.orbit{transform-box:view-box;transform-origin:0 0;animation:orbit 5.5s linear infinite}.reveal{animation:reveal 9s steps(24,end) infinite}.scan{animation:scan 4s ease-in-out infinite alternate}.flow{animation:flow 3s linear infinite}.spark{animation:twinkle 1.8s ease-in-out infinite alternate}
 @keyframes twinkle{0%{opacity:.35}100%{opacity:1}}@keyframes float{from{transform:translateY(0px)}to{transform:translateY(-11px)}}@keyframes wavebar{from{transform:scaleY(.42);opacity:.5}to{transform:scaleY(1);opacity:1}}@keyframes chartbar{from{transform:scaleY(.57);opacity:.56}to{transform:scaleY(1);opacity:.92}}@keyframes waterline{from{opacity:.24}to{opacity:.9}}@keyframes beaconRing{0%,100%{opacity:.25;transform:scale(.94)}50%{opacity:.9;transform:scale(1.08)}}@keyframes glint{0%{opacity:.25}50%{opacity:1}100%{opacity:.25}}@keyframes beam{0%{stroke-dashoffset:500}42%,100%{stroke-dashoffset:0}}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes reveal{0%{width:0}19%,96%{width:630px}100%{width:0}}@keyframes scan{from{transform:translateX(-160px);opacity:.2}50%{opacity:1}to{transform:translateX(160px);opacity:.2}}@keyframes flow{to{stroke-dashoffset:-64}}
 @media(prefers-reduced-motion:reduce){*{animation:none!important}}
 </style>`;
 function frame(w,h,t,label,body){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">${css}<defs><linearGradient id="sky" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.bg}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient><linearGradient id="neon"><stop stop-color="${t.cyan}"/><stop offset=".55" stop-color="${t.purple}"/><stop offset="1" stop-color="${t.pink}"/></linearGradient><radialGradient id="halo"><stop stop-color="${t.purple}" stop-opacity=".32"/><stop offset="1" stop-color="${t.purple}" stop-opacity="0"/></radialGradient><linearGradient id="planet" x1="0" y1="0" x2=".65" y2="1"><stop stop-color="${t.pink}"/><stop offset=".52" stop-color="${t.purple}"/><stop offset="1" stop-color="${t.bg2}"/></linearGradient><clipPath id="edge"><rect x="1" y="1" width="${w-2}" height="${h-2}" rx="18"/></clipPath></defs><g clip-path="url(#edge)"><rect width="${w}" height="${h}" fill="url(#sky)"/>${body}</g><rect x=".5" y=".5" width="${w-1}" height="${h-1}" rx="18" fill="none" stroke="${t.line}"/></svg>\n`;
 }
 function stars(t,w,h,count,seed=0){let a="";for(let i=0;i<count;i++){const x=rand(i+seed+10)*w,y=rand(i+seed+913)*h,r=i%17===0?2.2:i%5===0?1.3:.65;a+=`<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${i%9===0?t.pink:t.ink}" opacity="${n(.18+rand(i+seed+155)*.65)}" ${i%17===0?`class="twinkle" style="animation-delay:${n(i%7*.19)}s"`:""}/>`}return a}
 function skyline(t){
  let b="";
  for(let i=0;i<24;i++){const x=520+i*30,ht=38+rand(i+77)*133,y=427-ht,w=22+rand(i+43)*20;
   b+=`<rect x="${x}" y="${n(y)}" width="${n(w)}" height="${n(ht)}" fill="${i%3===0?t.bg:t.land}" stroke="${t.line}" stroke-width=".8"/>`;
   for(let k=0;k<Math.floor(ht/14);k++)for(let j=0;j<2;j++)if(rand(i*35+k*3+j)>.28)b+=`<rect x="${x+5+j*10}" y="${n(y+7+k*13)}" width="3.2" height="4.2" rx=".7" fill="${(i+k)%4===0?t.pink:t.cyan}" opacity="${n(.25+rand(k+i+45)*.55)}"/>`;
   if(i%5===0)b+=`<path d="M${x+10} ${n(y)}v-18" stroke="${t.purple}"/><circle cx="${x+10}" cy="${n(y-18)}" r="2" class="twinkle" fill="${t.pink}"/>`
  }return b
 }
 function hero(t){
  const rings=Array.from({length:4},(_,i)=>`<ellipse rx="${157+i*13}" ry="${31+i*7}" transform="rotate(-19)" fill="none" stroke="${i%2?t.pink:t.cyan}" stroke-width="${i===1?2:1}" opacity="${.25+i*.13}"/>`).join("");
  const ground=Array.from({length:17},(_,i)=>`<path d="M${600+(i-8)*42} 430L${600+(i-8)*175} 502" stroke="${t.purple}" opacity=".32"/>`).join("")+Array.from({length:6},(_,i)=>`<path d="M0 ${432+i*i*2.8}H1200" stroke="${t.cyan}" opacity=".2"/>`).join("");
  const body=stars(t,1200,426,105)+`<circle cx="922" cy="187" r="260" fill="url(#halo)"/>
  <g transform="translate(929 190)">${rings}<circle r="130" fill="url(#planet)" stroke="${t.purple}" stroke-width="1.5"/><clipPath id="planetclip"><circle r="129"/></clipPath><g clip-path="url(#planetclip)" opacity=".35" fill="none" stroke="${t.cyan}">${Array.from({length:12},(_,i)=>`<path d="M-165 ${-110+i*19}Q-80 ${-135+i*19} 0 ${-108+i*19}T165 ${-110+i*19}" stroke-width="${i%4===0?7:2}"/>`).join("")}</g><path d="M-180 62 Q0 93 180 -62" stroke="${t.pink}" fill="none" stroke-width="2" opacity=".8"/><g class="orbit"><circle cx="0" cy="-153" r="4" fill="${t.gold}"/><circle cx="0" cy="-153" r="10" fill="none" stroke="${t.gold}" opacity=".4"/></g></g>
  <path d="M517 348L660 248L754 335L835 289L960 360L1110 256L1200 319V430H517Z" fill="${t.land}" opacity=".72"/><path d="M520 373L650 318L730 361L819 333L912 382L1071 302L1200 360V433H520Z" fill="${t.bg2}" stroke="${t.line}"/>${skyline(t)}
  <path d="M0 427H1200V503H0Z" fill="${t.bg}" opacity=".9"/>${ground}
  <g transform="translate(1042 352)"><g class="float"><path d="M-37 11L-14 -18H14L37 11L19 20H-19Z" fill="${t.card}" stroke="${t.cyan}" stroke-width="2"/><path d="M-13 -17L-7 -32H7L13 -17Z" fill="${t.purple}" stroke="${t.cyan}"/><path d="M-24 23h48l-24 29Z" fill="${t.pink}" opacity=".2" class="glint"/><path d="M-17 24L0 44L17 24" stroke="${t.cyan}" stroke-width="2" fill="none"/><circle cx="0" cy="2" r="6" fill="${t.cyan}" class="spark"/></g></g>
  <rect x="28" y="26" width="1144" height="449" rx="12" fill="none" stroke="${t.line}" stroke-dasharray="4 12" opacity=".65"/>
  <path d="M28 74V26H81 M1119 26H1172V74 M28 427V475H81 M1119 475H1172V427" stroke="${t.cyan}" stroke-width="2" fill="none"/>
  <rect x="47" y="49" width="228" height="32" rx="16" fill="${t.card}" stroke="${t.line}"/><circle cx="66" cy="65" r="5" fill="${t.cyan}" class="spark"/>${monoText(81,70,"SYSTEM ONLINE / DW-17",12,t.cyan)}
  ${monoText(1150,67,"SECTOR 01  //  MUMBAI, IN",12,t.muted,'text-anchor="end"')}
  ${txt(51,165,"HELLO, WORLD.",24,t.cyan,'font-weight="700" letter-spacing="4"')}
  ${txt(45,253,"DHRUVA",94,t.ink,'font-weight="900" letter-spacing="-4"')}
  ${txt(45,345,"WANI",94,t.ink,'font-weight="900" letter-spacing="-3"')}
  ${txt(323,345,".",94,t.pink,'font-weight="900"')}
  <path d="M53 365H489" stroke="url(#neon)" stroke-width="4" stroke-linecap="round"/>
  <clipPath id="type"><rect class="reveal" x="52" y="382" width="630" height="32"/></clipPath><g clip-path="url(#type)">${monoText(52,404,"&gt; BUILDING THE NEXT INTELLIGENT SYSTEM",17,t.cyan)}</g>
  ${monoText(52,454,"AI / ML    •    SOFTWARE    •    AGENTS    •    DATA",13,t.muted)}
  ${monoText(1150,453,"01  /  BUILDER MODE",13,t.cyan,'text-anchor="end"')}`;
  return frame(1200,502,t,"Dhruva Wani — Builder Mode. Animated neon city, ringed planet and spacecraft.",body.replace("&amp;gt;","&gt;"));
 }
 const projects=[
  {id:"aqua",title:"AquaTrace",sub:"FLOOD INTELLIGENCE",caption:"See → Decide → Act",kind:0,stack:"OpenCV / Python / AWS"},
  {id:"voice",title:"AI Voice Agents",sub:"REAL-TIME CONVERSATION",caption:"Listen → Reason → Speak",kind:1,stack:"LiveKit / Deepgram / Murf"},
  {id:"enso",title:"ENSO Risk",sub:"CLIMATE RISK MODELING",caption:"Data → Model → Validate",kind:2,stack:"LightGBM / Python"},
  {id:"bridge",title:"AI Literacy Bridge",sub:"LEARNING WITH AI",caption:"Ask → Understand → Learn",kind:3,stack:"Next.js / LLMs / Voice"}
 ];
 function project(t,p){
  const accent=[t.cyan,t.pink,t.gold,t.purple][p.kind];let visual="";
  if(p.kind===0){
   visual=`<path d="M0 166L92 94L171 151L251 79L354 165L470 96L560 166V225H0Z" fill="${t.land}" opacity=".8"/>${Array.from({length:9},(_,i)=>`<path d="M0 ${172+i*9} Q70 ${149+i*9} 140 ${172+i*9} T280 ${172+i*9} T420 ${172+i*9} T560 ${172+i*9}" fill="none" stroke="${accent}" stroke-width="${i%3===0?2:1}" class="waterline" style="animation-delay:-${n(i*.22)}s" opacity="${.24+i*.058}"/>`).join("")}<g transform="translate(389 147)" fill="none" stroke="${accent}">${[30,49,69,87].map(v=>`<circle r="${v}" opacity=".32"/>`).join("")}<path d="M0 -91V91M-91 0H91" opacity=".35"/><g class="orbit"><path d="M0 0L85 0A85 85 0 0 0 52 -67Z" fill="${accent}" opacity=".18" stroke="none"/><path d="M0 0L85 0" stroke-width="2"/></g><circle cx="24" cy="-36" r="13" fill="none" stroke="${accent}" class="beaconRing"/><circle cx="24" cy="-36" r="5" fill="${accent}" class="spark"/><circle cx="-42" cy="24" r="4" fill="${t.pink}"/></g><path d="M55 128V102H80 M223 102H248V128 M55 191V217H80 M223 217H248V191" stroke="${t.ink}" opacity=".75" fill="none"/>`;
  }else if(p.kind===1){
   visual=`<circle cx="280" cy="150" r="94" fill="url(#halo)"/><g class="float"><rect x="252" y="92" width="56" height="84" rx="28" fill="${t.card}" stroke="${accent}" stroke-width="2.8"/><path d="M240 149v4a40 40 0 0 0 80 0v-4M280 193v24m-23 0h46" fill="none" stroke="${accent}" stroke-width="3" stroke-linecap="round"/><path d="M265 112h30M265 128h30M265 144h30" stroke="${t.purple}" opacity=".7"/></g>${Array.from({length:38},(_,i)=>{let x=35+i*13.2;if(x>224&&x<336)return "";let y=9+Math.abs(Math.sin(i*1.19)*Math.cos(i*.24))*78;return `<rect x="${n(x)}" y="${n(150-y/2)}" width="4" height="${n(y)}" rx="2" fill="${accent}" class="wavebar" style="animation-delay:-${n((i%9)*.16)}s" opacity=".77"/>`}).join("")}`;
  }else if(p.kind===2){
   visual=`<g transform="translate(393 150)"><circle r="76" fill="${t.card}" stroke="${accent}" stroke-width="1.6"/><ellipse rx="37" ry="76" fill="none" stroke="${t.line}"/><ellipse rx="76" ry="34" fill="none" stroke="${t.line}"/><path d="M-76 0H76M0 -76V76" stroke="${t.line}"/><path d="M-63 -23L-35 -43L-12 -26L-23 -10L-8 11L-26 24L-18 51L-37 43L-53 8Z M20 -53L52 -36L65 -8L34 3L25 30L8 6L13 -14L-1 -24Z" fill="${t.purple}" opacity=".65"/><g class="orbit"><circle cx="61" cy="-44" r="5" fill="${accent}"/><circle cx="61" cy="-44" r="11" fill="none" stroke="${accent}" opacity=".45"/></g></g><g transform="translate(38 103)"><path d="M0 117H229 M0 85H229 M0 53H229 M0 21H229" stroke="${t.line}"/><path d="M0 117V0" stroke="${t.line}"/>${[31,61,44,86,55,103,79,120].map((v,i)=>`<rect x="${i*29+5}" y="${117-v*.78}" width="17" height="${v*.78}" rx="3" fill="${i%2?accent:t.purple}" class="chartbar" style="animation-delay:-${n(i*.37)}s" opacity=".68"/>`).join("")}<path d="M8 95L35 68L64 80L93 41L122 59L151 24L180 38L222 5" stroke="${accent}" stroke-width="2.8" fill="none" stroke-dasharray="500" class="beam"/></g>`;
  }else{
   visual=`<g transform="translate(281 151)"><g class="float"><path d="M0 0Q-62 -42 -130 -27V53Q-62 38 0 77Q62 38 130 53V-27Q62 -42 0 0Z" fill="${t.card}" stroke="${accent}" stroke-width="2.7"/><path d="M0 0V77M-111 -8Q-58 -14 -18 14M-111 13Q-58 7 -18 34M18 14Q58 -14 111 -8M18 34Q58 7 111 13" fill="none" stroke="${accent}" opacity=".65"/><path d="M-12 -16L0 -50L12 -16L47 -3L12 10L0 43L-12 10L-47 -3Z" fill="${t.gold}" class="spark" opacity=".9"/></g></g>${[[-180,-38],[177,-27],[-164,52],[173,62]].map(([x,y],i)=>`<g transform="translate(${280+x} ${151+y})" class="twinkle"><path d="M0 -10V10M-10 0H10" stroke="${i%2?t.gold:accent}" stroke-width="2"/><circle r="3" fill="${accent}"/></g>`).join("")}`;
  }
  return frame(560,332,t,p.title+" — "+p.sub+". Conceptual illustration.",stars(t,560,220,35,p.kind*300)+`<path d="M0 244H560" stroke="${t.line}"/><rect x="20" y="18" width="520" height="45" rx="9" fill="${t.card}" opacity=".9"/>${monoText(34,36,"0"+(p.kind+1)+" / "+p.sub,10,accent,'letter-spacing="1.1"')}${txt(33,56,p.title,22,t.ink,'font-weight="800"')}${visual}<rect x="0" y="244" width="560" height="88" fill="${t.card}"/>${txt(23,278,p.caption,21,t.ink,'font-weight="700"')}${monoText(24,304,p.stack,12,t.muted)}<circle cx="522" cy="286" r="17" fill="none" stroke="${accent}"/><path d="M515 286H529L523 280M529 286L523 292" stroke="${accent}" stroke-width="1.8" fill="none"/>`);
 }
 function trophyIcon(kind,c,t,x,y){
  const fill=t.card; let shape="";
  if(kind===0)shape=`<path d="M-21 -23H21V-4Q21 16 0 19Q-21 16 -21 -4Z" fill="${fill}" stroke="${c}" stroke-width="2.3"/><path d="M-21 -17H-32V-8Q-32 5 -20 6M21 -17H32V-8Q32 5 20 6M0 19V30M-17 32H17" stroke="${c}" fill="none" stroke-width="2.5"/><path d="M0 -15L4 -6L14 -5L6 1L8 11L0 5L-8 11L-6 1L-14 -5L-4 -6Z" fill="${c}"/>`;
  else if(kind===1)shape=`<path d="M-28 18L-11 -19L0 1L13 -25L29 18Z" fill="${fill}" stroke="${c}" stroke-width="2.5"/><path d="M-28 18H29M-13 4L-6 18M10 -1L19 18" stroke="${c}" fill="none"/><circle cx="13" cy="-25" r="4" fill="${c}"/>`;
  else if(kind===2)shape=`<rect x="-27" y="-23" width="23" height="23" rx="3" fill="${c}" opacity=".9"/><rect x="3" y="-23" width="23" height="23" rx="3" fill="${t.purple}"/><rect x="-27" y="7" width="23" height="23" rx="3" fill="${t.cyan}"/><rect x="3" y="7" width="23" height="23" rx="3" fill="${t.pink}"/>`;
  else if(kind===3)shape=`<ellipse cx="0" cy="-16" rx="26" ry="10" fill="${fill}" stroke="${c}" stroke-width="2.4"/><path d="M-26 -16V17Q0 37 26 17V-16M-26 1Q0 21 26 1" stroke="${c}" fill="none" stroke-width="2.4"/>`;
  else if(kind===4)shape=`<path d="M0 -19Q-14 -30 -29 -20V25Q-13 16 0 27Q13 16 29 25V-20Q14 -30 0 -19ZM0 -19V27" stroke="${c}" fill="${fill}" stroke-width="2.4"/><path d="M-21 -8L-8 -5M-21 4L-8 7M8 -5L21 -8M8 7L21 4" stroke="${c}" fill="none" stroke-width="1.6"/>`;
  else shape=`<path d="M-11 -19L-30 0L-11 19M11 -19L30 0L11 19M7 -24L-7 24" fill="none" stroke="${c}" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.5"/>`;
  return `<g transform="translate(${x} ${y})"><circle r="44" fill="${c}" opacity=".08"/><circle r="40" fill="none" stroke="${c}" stroke-width="1.2" stroke-dasharray="3 5" class="flow"/><circle r="35" fill="${fill}" stroke="${c}" opacity=".82"/>${shape}<circle cx="30" cy="-32" r="3" fill="${c}" class="spark"/></g>`
 }
 function awards(t){
  const A=[["TOP 50","Google Student Ambassador","Program recognition",t.gold],["AWS","Campus Leader","Builder Challenge recognition",t.pink],["3 CERTS","Microsoft","AI-900 · DP-700 · AI-103",t.cyan],["ORACLE","Cloud & GenAI","Professional + Foundations",t.purple],["AGE 14","Published author","The Secrets to Master Your Mind",t.gold],["OSS","Open source","Contributor & builder",t.cyan]];
  let body=stars(t,1200,382,64,775)+monoText(35,34,"ACHIEVEMENT COLLECTION  /  UNLOCKED",13,t.cyan,'letter-spacing="2"')+txt(34,76,"Proof of the journey.",34,t.ink,'font-weight="800"')+monoText(1164,73,"06 MILESTONES",12,t.muted,'text-anchor="end"');
  A.forEach((a,i)=>{const x=34+(i%3)*382,y=102+Math.floor(i/3)*133;body+=`<rect x="${x}" y="${y}" width="368" height="119" rx="13" fill="${t.card}" stroke="${t.line}"/><path d="M${x+13} ${y+1}H${x+355}" stroke="${a[3]}" opacity=".7" stroke-width="1.6"/>${trophyIcon(i,a[3],t,x+56,y+59)}${monoText(x+112,y+30,a[0],16,a[3],'font-weight="bold"')}${txt(x+112,y+57,a[1],19,t.ink,'font-weight="700"')}${txt(x+112,y+81,a[2],13,t.muted)}${monoText(x+349,y+104,"✓",12,a[3],'text-anchor="end"')}`});
  return frame(1200,381,t,"Achievement collection: Google top 50, AWS campus leader, three Microsoft certifications, Oracle, published author and open-source contributor.",body)
 }
 function stack(t){
  const groups=[["01","LANGUAGES",["Python","TypeScript","JavaScript","Java","C/C++","SQL"],t.cyan],["02","AI & AGENTS",["scikit-learn","LightGBM","OpenCV","YOLO","Gemini","LangGraph"],t.pink],["03","WEB & VOICE",["React","Next.js","Node.js","LiveKit","Deepgram","Murf"],t.purple],["04","DATA & CLOUD",["PostgreSQL","MongoDB","Qdrant","Airflow","Docker","AWS"],t.gold]];
  let body=monoText(34,32,"EQUIPMENT LOADOUT  /  TECH STACK",13,t.cyan,'letter-spacing="1.8"')+txt(34,75,"From ideas to deployed systems.",31,t.ink,'font-weight="800"');
  groups.forEach((g,i)=>{const y=101+i*67;body+=`<rect x="34" y="${y}" width="1132" height="57" rx="10" fill="${t.card}" stroke="${t.line}"/><path d="M49 ${y+8}V${y+49}" stroke="${g[3]}" stroke-width="3" stroke-linecap="round"/>${monoText(65,y+24,g[0],11,g[3])}${monoText(65,y+43,g[1],12,t.ink,'font-weight="bold"')}${g[2].map((a,j)=>{const x=270+j*145;return `<rect x="${x}" y="${y+13}" width="135" height="31" rx="7" fill="${t.bg2}" stroke="${t.line}"/><circle cx="${x+12}" cy="${y+28}" r="3" fill="${g[3]}" ${j===i?'class="spark"':''}/>${txt(x+22,y+33,a,13,t.ink,'font-weight="600"')}`}).join("")}`});
  return frame(1200,385,t,"Engineering toolkit organized by languages, AI and agents, web and voice, data and cloud.",body)
 }
 function footer(t){
 return frame(1200,176,t,"Thanks for visiting. Keep building. Keep exploring.",stars(t,1200,176,47,1837)+`<g transform="translate(1000 91)"><g class="float"><path d="M-49 12L-18 -22H18L49 12L22 22H-22Z" fill="${t.card}" stroke="${t.cyan}" stroke-width="2"/><path d="M-15 -22L-7 -43H7L15 -22Z" fill="${t.purple}" stroke="${t.cyan}"/><path d="M-25 26L0 62L25 26" fill="${t.pink}" opacity=".18" class="glint"/><path d="M-13 27L0 48L13 27" stroke="${t.cyan}" fill="none"/></g></g><path d="M792 92H937" stroke="${t.purple}" stroke-dasharray="7 9" class="flow"/>${monoText(35,39,"CONNECTION ESTABLISHED / END OF TRANSMISSION",12,t.cyan,'letter-spacing="1.2"')}${txt(34,91,"Stay curious. Keep building.",42,t.ink,'font-weight="800"')}${monoText(36,127,"SEE YOU IN THE NEXT COMMIT.",15,t.pink)}<path d="M36 143H650" stroke="url(#neon)" stroke-width="2"/>`)
 }
 const assets={};for(const [mode,t] of Object.entries(themes)){assets["builder-hero-"+mode]=hero(t);assets["builder-achievements-"+mode]=awards(t);assets["builder-stack-"+mode]=stack(t);assets["builder-end-"+mode]=footer(t);for(const p of projects)assets["builder-"+p.id+"-"+mode]=project(t,p)}return assets;
}
mkdirSync('assets',{recursive:true});for(const [name,svg] of Object.entries(artFactory(theme)))writeFileSync('assets/'+name+'.svg',svg);

// Install the layout once, preserving subsequent edits.
if(!readFileSync('README.md','utf8').includes('assets/builder-hero-dark.svg'))writeFileSync('README.md',readFileSync('scripts/builder-profile.md','utf8'));
