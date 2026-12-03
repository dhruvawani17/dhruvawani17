// SPDX-License-Identifier: GPL-3.0-only
// Looping cinematic greeting -> real contribution calendar -> snake -> restored calendar.
export function voyageSvg(p,mode){
 const dark=mode==='dark',t=dark?{bg:'#08091b',panel:'#121530',ink:'#f8f6ff',muted:'#aeb9da',line:'#38356a',cyan:'#54f5ef',pink:'#ff6bd6',purple:'#a48cff',gold:'#ffdc79',colors:['#1b2340','#265476','#238d9a','#36cec6','#79fff1']}:{bg:'#eef4ff',panel:'#f9faff',ink:'#172247',muted:'#485782',line:'#a3a9d6',cyan:'#007e87',pink:'#b01b86',purple:'#6844d8',gold:'#946100',colors:['#e0e5f2','#b7e0e1','#71c3c3','#299b9c','#087b82']};
 const days=p.contributions.days.slice().sort((a,b)=>a.date.localeCompare(b.date));
 if(!days.length||days.some(d=>!Number.isInteger(d.count)||d.count<0))throw Error('Invalid contribution calendar');
 const start=new Date(days[0].date+'T00:00:00Z');start.setUTCDate(start.getUTCDate()-start.getUTCDay());
 const week=d=>Math.floor((Date.parse(d.date+'T00:00:00Z')-start.getTime())/604800000);
 const weeks=Math.max(...days.map(week))+1,step=Math.min(19.8,1058/weeks),x0=79,y0=122,box=step-3.5;
 const max=Math.max(1,...days.map(d=>d.count)),q=d=>d.count===0?0:Math.min(4,1+Math.floor(d.count/max*3.999));
 const count=days.reduce((a,d)=>a+d.count,0),active=days.filter(d=>d.count>0).length;
 const fmt=n=>n.toFixed(3),cx=w=>x0+w*step+box/2,cy=r=>y0+r*step+box/2;
 const route=[];for(let w=0;w<weeks;w++)for(let i=0;i<7;i++)route.push([w,w%2?6-i:i]);
 const indices=new Map(route.map(([w,r],i)=>[w+','+r,i]));
 const cycle=32,begin=7,end=24, pct=time=>fmt(time/cycle*100),at=i=>begin+(end-begin)*i/Math.max(1,route.length-1);
 let cells='',months='',lastMonth='',foodRules='',food='';
 for(const d of days){
  const date=new Date(d.date+'T00:00:00Z'),w=week(d),r=date.getUTCDay(),x=x0+w*step,y=y0+r*step,idx=indices.get(w+','+r);
  cells+='<rect x="'+fmt(x)+'" y="'+fmt(y)+'" width="'+fmt(box)+'" height="'+fmt(box)+'" rx="3" fill="'+t.colors[q(d)]+'"><title>'+d.date+': '+d.count+' contributions</title></rect>';
  if(d.count>0){
   const hit=at(idx);
   foodRules+='@keyframes eat'+idx+'{0%,'+pct(hit)+'%{opacity:0}'+pct(hit+.055)+'%,'+pct(24.7)+'%{opacity:1}'+pct(25.5)+'%,100%{opacity:0}}';
   food+='<rect class="food" style="animation-name:eat'+idx+'" x="'+fmt(x)+'" y="'+fmt(y)+'" width="'+fmt(box)+'" height="'+fmt(box)+'" rx="3" fill="'+t.colors[0]+'" opacity="0"/>';
  }
  const m=d.date.slice(0,7);if(m!==lastMonth){lastMonth=m;months+='<text x="'+fmt(x)+'" y="105" font-size="11" fill="'+t.muted+'">'+new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'}).format(date)+'</text>'}
 }
 // Every segment uses the same timeline; slightly shifted route indices create a real trailing snake.
 const pos=([w,r])=>'transform:translate('+fmt(cx(w))+'px,'+fmt(cy(r))+'px)';
 let moves='',tail='';
 for(let j=8;j>=0;j--){
  let keys='0%,'+pct(begin)+'%{'+pos(route[0])+'}';
  for(let i=1;i<route.length;i++)keys+=pct(at(i))+'%{'+pos(route[Math.max(0,i-j)])+'}';
  keys+='100%{'+pos(route[Math.max(0,route.length-1-j)])+'}';
  moves+='@keyframes move'+j+'{'+keys+'}';
  tail+='<g class="snakepart" style="animation-name:move'+j+'"><rect x="'+(-box*.43)+'" y="'+(-box*.43)+'" width="'+box*.86+'" height="'+box*.86+'" rx="4" fill="'+(j===0?t.gold:j%2?t.cyan:t.purple)+'" opacity="'+(j===0?1:1-j*.065)+'"/>'+(j===0?'<circle cx="-2.5" cy="-2.2" r="1.4" fill="'+t.bg+'"/><circle cx="2.5" cy="-2.2" r="1.4" fill="'+t.bg+'"/>':'')+'</g>';
 }
 const css='@keyframes intro{0%,15%{opacity:1}18%,98%{opacity:0}100%{opacity:1}}@keyframes greetA{0%,7%{opacity:1;transform:translateY(0)}8%,100%{opacity:0;transform:translateY(-5px)}}@keyframes greetB{0%,7.5%{opacity:0;transform:translateY(8px)}9%,15%{opacity:1;transform:translateY(0)}17%,100%{opacity:0}}@keyframes load{0%{stroke-dashoffset:450}16%,100%{stroke-dashoffset:0}}@keyframes snakeOn{0%,21.6%{opacity:0}21.875%,75%{opacity:1}77.5%,100%{opacity:0}}@keyframes graphStatus{0%,78%{opacity:0}80%,95%{opacity:1}97%,100%{opacity:0}}@keyframes twinkle{0%,100%{opacity:.22}50%{opacity:.85}}@keyframes ping{0%,100%{opacity:.4}50%{opacity:1}}@keyframes scan{0%{transform:translateX(-140px);opacity:0}20%,80%{opacity:.28}100%{transform:translateX(140px);opacity:0}}'+moves+foodRules+'.intro{opacity:0;animation:intro 32s ease-in-out infinite}.greet-a{opacity:0;animation:greetA 32s ease-in-out infinite}.greet-b{opacity:0;animation:greetB 32s ease-in-out infinite}.load{stroke-dasharray:450;animation:load 32s linear infinite}.snake{opacity:0;animation:snakeOn 32s linear infinite}.snakepart,.food{animation-duration:32s;animation-iteration-count:infinite;animation-timing-function:linear}.snakepart{animation-timing-function:steps(1,end)}.restored{opacity:0;animation:graphStatus 32s linear infinite}.twinkle{animation:twinkle 3.1s ease-in-out infinite}.ping{animation:ping 2s ease-in-out infinite}.scan{animation:scan 4s ease-in-out infinite}@media(prefers-reduced-motion:reduce){*{animation:none!important}.intro,.snake,.food,.restored{opacity:0!important}}';
 const text=(x,y,s,size,fill,extra='')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+fill+'" '+extra+'>'+s+'</text>',center='text-anchor="middle"';
 let stars='';for(let i=0;i<105;i++){let x=(i*137.31)%1194+3,y=(i*73.17)%356+2;stars+='<circle cx="'+fmt(x)+'" cy="'+fmt(y)+'" r="'+(i%10===0?1.8:.65)+'" fill="'+(i%7===0?t.pink:t.cyan)+'" opacity=".34" class="twinkle" style="animation-delay:-'+fmt(i%11*.27)+'s"/>'}
 const graph='<g>'+months+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>i%2?text(33,fmt(y0+i*step+box*.75),d,10,t.muted):'').join('')+cells+food+'<g class="snake">'+tail+'</g></g>';
 const intro='<g class="intro"><rect x="1" y="1" width="1198" height="358" rx="17" fill="'+t.bg+'"/>'+stars+'<circle cx="600" cy="169" r="137" fill="none" stroke="'+t.purple+'" opacity=".23"/><ellipse cx="600" cy="169" rx="225" ry="65" transform="rotate(-16 600 169)" fill="none" stroke="'+t.cyan+'" opacity=".45"/>'+text(600,48,'DW-17  /  INCOMING TRANSMISSION',13,t.cyan,center+' letter-spacing="3"')+'<g class="greet-a">'+text(600,162,'HEY, TRAVELER!',54,t.ink,center+' font-weight="bold"')+text(600,205,'Glad you made it this far. Welcome to my universe.',17,t.muted,center)+'</g><g class="greet-b">'+text(600,163,'LET THE COMMIT VOYAGE BEGIN.',34,t.pink,center+' font-weight="bold"')+text(600,205,'Every little square is a day of learning and building.',17,t.muted,center)+'</g><path d="M375 258H825" stroke="'+t.line+'" stroke-width="5" stroke-linecap="round"/><path d="M375 258H825" stroke="'+t.cyan+'" stroke-width="5" stroke-linecap="round" class="load"/>'+text(600,294,'LOADING REAL GITHUB ACTIVITY',12,t.muted,center+' class="ping"')+'</g>';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360" role="img" aria-label="Hello traveler! A repeating greeting and snake animation over the actual contribution calendar: '+count+' contributions on '+active+' active days."><style>'+css+'</style><rect x=".5" y=".5" width="1199" height="359" rx="18" fill="'+t.bg+'" stroke="'+t.line+'"/><g font-family="ui-monospace,Menlo,Consolas,monospace">'+text(33,34,'COMMIT VOYAGE  /  ARCADE MODE',13,t.cyan,'letter-spacing="1.7"')+text(33,60,'One tile = one day. Every contribution is a step forward.',12,t.muted)+text(1165,39,count.toLocaleString('en')+' contributions',20,t.ink,'text-anchor="end" font-weight="bold"')+text(1165,60,active+' active days',12,t.muted,'text-anchor="end"')+graph+'<path d="M33 281H1167" stroke="'+t.line+'"/>'+text(33,309,'LESS',12,t.muted)+t.colors.map((c,i)=>'<rect x="'+(83+i*25)+'" y="295" width="19" height="19" rx="3" fill="'+c+'"/>').join('')+text(214,309,'MORE',12,t.muted)+text(1165,309,'REAL CONTRIBUTION CALENDAR · UTC',12,t.muted,'text-anchor="end"')+text(33,336,'LOOPING ARCADE DEMO · THE ORIGINAL DATA IS ALWAYS RESTORED.',10,t.muted)+text(1165,336,'GRAPH RESTORED ✓',12,t.cyan,'text-anchor="end" class="restored"')+intro+'</g></svg>';
}
