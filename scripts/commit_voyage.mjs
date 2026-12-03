// SPDX-License-Identifier: GPL-3.0-only
// The greeting is made of the contribution grid's squares, never a text overlay.
// Repeating pixel greeting -> actual calendar -> snake -> restored calendar.
export function voyageSvg(p,mode){
 const dark=mode==='dark',t=dark?{bg:'#08091b',ink:'#f8f6ff',muted:'#aeb9da',line:'#38356a',cyan:'#54f5ef',pink:'#ff6bd6',purple:'#a48cff',gold:'#ffdc79',colors:['#1b2340','#265476','#238d9a','#36cec6','#79fff1']}:{bg:'#eef4ff',ink:'#172247',muted:'#485782',line:'#a3a9d6',cyan:'#007e87',pink:'#b01b86',purple:'#6844d8',gold:'#946100',colors:['#e0e5f2','#b7e0e1','#71c3c3','#299b9c','#087b82']};
 const days=p.contributions.days.slice().sort((a,b)=>a.date.localeCompare(b.date));
 if(!days.length||days.some(d=>!Number.isInteger(d.count)||d.count<0))throw Error('Invalid contribution calendar');
 const start=new Date(days[0].date+'T00:00:00Z');start.setUTCDate(start.getUTCDate()-start.getUTCDay());
 const week=d=>Math.floor((Date.parse(d.date+'T00:00:00Z')-start.getTime())/604800000);
 const weeks=Math.max(...days.map(week))+1,cols=Math.max(weeks,47),step=Math.min(19.8,1058/cols),box=step-3.5,x0=(1200-(cols-1)*step-box)/2,y0=100;
 const max=Math.max(1,...days.map(d=>d.count)),q=d=>d.count===0?0:Math.min(4,1+Math.floor(d.count/max*3.999));
 const count=days.reduce((a,d)=>a+d.count,0),active=days.filter(d=>d.count>0).length;
 const f=n=>n.toFixed(3),cx=w=>x0+w*step+box/2,cy=r=>y0+r*step+box/2;
 const cycle=24,begin=9,end=19,pct=time=>f(time/cycle*100);
 const route=[];for(let w=0;w<weeks;w++)for(let r=0;r<7;r++)route.push([w,w%2?6-r:r]);
 const at=i=>begin+(end-begin)*i/Math.max(1,route.length-1);
 const indices=new Map(route.map(([w,r],i)=>[w+','+r,i]));
 const rect=(w,r,color,extra='')=>'<rect x="'+f(x0+w*step)+'" y="'+f(y0+r*step)+'" width="'+f(box)+'" height="'+f(box)+'" rx="3" fill="'+color+'" '+extra+'/>';
 // 5x7 bitmap alphabet. Actual dates and counts are never modified.
 const glyph={
 H:['10001','10001','10001','11111','10001','10001','10001'],
 E:['11111','10000','10000','11110','10000','10000','11111'],
 L:['10000','10000','10000','10000','10000','10000','11111'],
 O:['01110','10001','10001','10001','10001','10001','01110'],
 W:['10001','10001','10001','10101','10101','11011','10001'],
 C:['01111','10000','10000','10000','10000','10000','01111'],
 M:['10001','11011','10101','10101','10001','10001','10001'],
 '!':['00100','00100','00100','00100','00100','00000','00100']
 };
 let base='',hello='',welcome='',revealRules='';
 for(let w=0;w<cols;w++)for(let r=0;r<7;r++)base+=rect(w,r,t.colors[0]);
 function message(word,prefix,palette,show,hold,fade){
  const width=word.length*6-1,left=Math.floor((cols-width)/2);
  let result='';
  for(let i=0;i<word.length;i++)for(let r=0;r<7;r++)for(let j=0;j<5;j++){
   if(glyph[word[i]][r][j]!=='1')continue;
   const w=left+i*6+j,key=prefix+w,delay=(w-left)*.035,when=show+delay;
   result+=rect(w,r,palette[i%palette.length],'class="pixel" style="animation-name:'+key+'" opacity="0"');
  }
  for(let w=left;w<left+width;w++){
   const when=show+(w-left)*.035;
   const initial=when===0?'0%{opacity:1}':'0%,'+pct(Math.max(0,when-.09))+'%{opacity:0}'+pct(when)+'%{opacity:1}';
   revealRules+='@keyframes '+prefix+w+'{'+initial+pct(hold)+'%{opacity:1}'+pct(fade)+'%,100%{opacity:0}}';
  }
  return result;
 }
 hello=message('HELLO!','hello',[t.cyan,t.cyan,t.purple,t.purple,t.pink,t.gold],0,2.6,3.1);
 welcome=message('WELCOME','welcome',[t.pink,t.purple,t.cyan,t.cyan,t.purple,t.pink,t.gold],3.15,6.2,6.85);
 let cells='',months='',lastMonth='',foodRules='',food='';
 for(const d of days){
  const date=new Date(d.date+'T00:00:00Z'),w=week(d),r=date.getUTCDay(),idx=indices.get(w+','+r);
  cells+=rect(w,r,t.colors[q(d)],'') .replace('/>','><title>'+d.date+': '+d.count+' contributions</title></rect>');
  if(d.count>0){
   const hit=at(idx);
   foodRules+='@keyframes eat'+idx+'{0%,'+pct(hit)+'%{opacity:0}'+pct(hit+.04)+'%,'+pct(19.2)+'%{opacity:1}'+pct(19.9)+'%,100%{opacity:0}}';
   food+=rect(w,r,t.colors[0],'class="food" style="animation-name:eat'+idx+'" opacity="0"');
  }
  const m=d.date.slice(0,7);if(m!==lastMonth){lastMonth=m;months+='<text x="'+f(x0+w*step)+'" y="84" font-size="11" fill="'+t.muted+'">'+new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'}).format(date)+'</text>'}
 }
 let moves='',tail='';
 const pos=([w,r])=>'transform:translate('+f(cx(w))+'px,'+f(cy(r))+'px)';
 for(let j=6;j>=0;j--){
  let keys='0%,'+pct(begin)+'%{'+pos(route[0])+'}';
  for(let i=1;i<route.length;i++)keys+=pct(at(i))+'%{'+pos(route[Math.max(0,i-j)])+'}';
  keys+='100%{'+pos(route[Math.max(0,route.length-1-j)])+'}';
  moves+='@keyframes move'+j+'{'+keys+'}';
  tail+='<g class="snakepart" style="animation-name:move'+j+'"><rect x="'+(-box*.43)+'" y="'+(-box*.43)+'" width="'+box*.86+'" height="'+box*.86+'" rx="4" fill="'+(j===0?t.gold:j%2?t.cyan:t.purple)+'" opacity="'+(j===0?1:1-j*.06)+'"/>'+(j===0?'<circle cx="-2.5" cy="-2.2" r="1.4" fill="'+t.bg+'"/><circle cx="2.5" cy="-2.2" r="1.4" fill="'+t.bg+'"/>':'')+'</g>';
 }
 const css='@keyframes pixelStage{0%,27.5%{opacity:1}29.3%,99%{opacity:0}100%{opacity:1}}@keyframes dataStage{0%,27.5%{opacity:0}29.3%,98%{opacity:1}100%{opacity:0}}@keyframes snakeStage{0%,37.4%{opacity:0}37.5%,79.2%{opacity:1}80.2%,100%{opacity:0}}@keyframes breathe{0%,100%{opacity:.4}50%{opacity:1}}'+revealRules+moves+foodRules+'.pixel-stage{opacity:0;animation:pixelStage 24s linear infinite}.data-stage{opacity:1;animation:dataStage 24s linear infinite}.pixel,.food,.snakepart{animation-duration:24s;animation-iteration-count:infinite;animation-timing-function:linear}.snakepart{animation-timing-function:steps(1,end)}.snake{opacity:0;animation:snakeStage 24s linear infinite}.beacon{animation:breathe 2.5s ease-in-out infinite}@media(prefers-reduced-motion:reduce){*{animation:none!important}.pixel-stage,.snake,.food{opacity:0!important}.data-stage{opacity:1!important}}';
 const text=(x,y,s,size,fill,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" '+extra+'>'+s+'</text>';
 const pixelStage='<g class="pixel-stage">'+base+hello+welcome+'</g>';
 const graph='<g class="data-stage">'+months+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>i%2?text(33,f(y0+i*step+box*.75),d,10,t.muted):'').join('')+cells+food+'<g class="snake">'+tail+'</g></g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300" role="img" aria-label="Commit Voyage: contribution squares light up to spell HELLO! and WELCOME, then show the actual GitHub contribution calendar of '+count+' contributions on '+active+' active days, with a looping snake animation."><style>'+css+'</style><rect x=".5" y=".5" width="1199" height="299" rx="18" fill="'+t.bg+'" stroke="'+t.line+'"/><g font-family="ui-monospace,Menlo,Consolas,monospace"><circle cx="34" cy="31" r="4" fill="'+t.cyan+'" class="beacon"/>'+text(48,35,'COMMIT VOYAGE / PIXEL TRANSMISSION',13,t.cyan,'letter-spacing="1.3"')+text(1165,35,count.toLocaleString('en')+' contributions',20,t.ink,'text-anchor="end" font-weight="bold"')+text(1165,56,active+' active days',12,t.muted,'text-anchor="end"')+pixelStage+graph+'<path d="M33 252H1167" stroke="'+t.line+'"/>'+text(33,278,'LESS',11,t.muted)+t.colors.map((c,i)=>'<rect x="'+(83+i*25)+'" y="264" width="18" height="18" rx="3" fill="'+c+'"/>').join('')+text(214,278,'MORE',11,t.muted)+text(1165,278,'REAL CALENDAR · PIXEL ART · ENDLESS LOOP',11,t.muted,'text-anchor="end"')+'</g></svg>';
}
