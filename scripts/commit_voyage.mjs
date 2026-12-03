// SPDX-License-Identifier: GPL-3.0-only
// Animated public GitHub contribution calendar, one column per calendar week.
export function voyageSvg(p,mode){
 const dark=mode==='dark', bg=dark?'#08091b':'#eef4ff', panel=dark?'#121530':'#f9faff', ink=dark?'#f8f6ff':'#172247', muted=dark?'#aeb9da':'#485782', line=dark?'#38356a':'#a3a9d6', cyan=dark?'#54f5ef':'#007e87', pink=dark?'#ff6bd6':'#b01b86', purple=dark?'#a48cff':'#6844d8';
 const colors=dark?['#1b2340','#265476','#238d9a','#36cec6','#79fff1']:['#e0e5f2','#b7e0e1','#71c3c3','#299b9c','#087b82'];
 const days=p.contributions.days.slice().sort((a,b)=>a.date.localeCompare(b.date));
 if(!days.length)throw Error('No contribution days');
 const start=new Date(days[0].date+'T00:00:00Z');start.setUTCDate(start.getUTCDate()-start.getUTCDay());
 const max=Math.max(1,...days.map(d=>d.count)), week=d=>Math.floor((Date.parse(d.date+'T00:00:00Z')-start.getTime())/604800000);
 const weeks=Math.max(...days.map(week))+1, step=Math.min(19.8,1058/weeks), x0=78,y0=98, box=step-3.5;
 const q=d=>d.count===0?0:Math.min(4,1+Math.floor(d.count/max*3.999));
 const count=days.reduce((a,d)=>a+d.count,0),active=days.filter(d=>d.count>0).length;
 let cells='', months='', route=[],lastMonth='';
 for(const d of days){const date=new Date(d.date+'T00:00:00Z'),x=x0+week(d)*step,y=y0+date.getUTCDay()*step;cells+='<rect x="'+x.toFixed(2)+'" y="'+y.toFixed(2)+'" width="'+box.toFixed(2)+'" height="'+box.toFixed(2)+'" rx="3" fill="'+colors[q(d)]+'"><title>'+d.date+': '+d.count+' contributions</title></rect>';
 const m=d.date.slice(0,7);if(m!==lastMonth){lastMonth=m;months+='<text x="'+x.toFixed(2)+'" y="82" font-size="11" fill="'+muted+'">'+new Intl.DateTimeFormat('en',{month:'short',timeZone:'UTC'}).format(date)+'</text>'}
 if(d.count>0)route.push([x+box/2,y+box/2]);
 }
 const end=route.at(-1)||[x0+box/2,y0+box/2], begin=route[0]||end;
 const path=route.length?'M'+route.map(a=>a.map(x=>x.toFixed(2)).join(' ')).join('L'):'M'+begin.join(' ')+'L'+end.join(' ');
 const travel='@keyframes voyage{0%{offset-distance:0%}100%{offset-distance:100%}}.ship{offset-path:path("'+path+'");offset-distance:100%;offset-rotate:0deg;animation:voyage 11s linear 2}.route{animation:trace 11s linear 2}@keyframes trace{0%{stroke-dashoffset:4000}100%{stroke-dashoffset:0}}@media(prefers-reduced-motion:reduce){.ship,.route{animation:none!important}}';
 return '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="324" viewBox="0 0 1200 324" role="img" aria-label="Commit voyage: '+count+' contributions across '+active+' active days. Animated spaceship follows the active contribution days."><style>'+travel+'</style><rect x=".5" y=".5" width="1199" height="323" rx="18" fill="'+bg+'" stroke="'+line+'"/><g font-family="ui-monospace,Menlo,Consolas,monospace"><text x="33" y="34" font-size="13" fill="'+cyan+'" letter-spacing="1.7">COMMIT VOYAGE / A YEAR OF BUILDING</text><text x="33" y="57" font-size="12" fill="'+muted+'">Each tile is real GitHub activity. The ship visits active days.</text><text x="1165" y="39" text-anchor="end" font-size="20" font-weight="bold" fill="'+ink+'">'+count.toLocaleString('en')+' contributions</text><text x="1165" y="59" text-anchor="end" font-size="12" fill="'+muted+'">'+active+' active days</text>'+months+['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map((d,i)=>i%2?'<text x="33" y="'+(y0+i*step+box*.75).toFixed(2)+'" font-size="10" fill="'+muted+'">'+d+'</text>':'').join('')+cells+'<path d="'+path+'" fill="none" stroke="'+pink+'" stroke-width=".9" opacity=".4" stroke-dasharray="4000" class="route"/><g class="ship"><path d="M-9 6L0 -12L9 6L0 2Z" fill="'+ink+'" stroke="'+pink+'" stroke-width="1.7"/><path d="M-3 8L0 14L3 8" stroke="'+cyan+'" fill="none" stroke-width="1.6"/></g><path d="M33 259H1167" stroke="'+line+'"/><text x="33" y="290" fill="'+muted+'" font-size="12">LESS</text>'+colors.map((c,i)=>'<rect x="'+(83+i*25)+'" y="276" width="19" height="19" rx="3" fill="'+c+'"/>').join('')+'<text x="214" y="290" fill="'+muted+'" font-size="12">MORE</text><text x="1165" y="290" fill="'+muted+'" font-size="11" text-anchor="end">REAL CONTRIBUTION CALENDAR · RELATIVE INTENSITY · UTC</text></g></svg>';
}
