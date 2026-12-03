// Original animated chapter transitions.
import {writeFileSync,mkdirSync} from 'node:fs';
function journeyAssets(){
 const out={};
 const chapters=[["01","DISCOVER","Explore the worlds I build","cyan"],["02","UNLOCK","Milestones along the way","gold"],["03","EQUIP","Open the engineering toolkit","purple"],["04","VOYAGE","An adventure through real code","pink"],["05","CONNECT","The journey continues","cyan"]];
 for(const mode of ["dark","light"]){
  const t=mode==="dark"?{bg:"#08091b",ink:"#f8f6ff",muted:"#aeb9da",line:"#38356a",cyan:"#54f5ef",gold:"#ffdc79",purple:"#a48cff",pink:"#ff6bd6"}:{bg:"#eef4ff",ink:"#172247",muted:"#485782",line:"#a3a9d6",cyan:"#007e87",gold:"#946100",purple:"#6844d8",pink:"#b01b86"};
  for(let i=0;i<chapters.length;i++){
   const [num,title,sub,color]=chapters[i],c=t[color];
   const points=Array.from({length:5},(_,j)=>{const x=930+j*42;return '<circle cx="'+x+'" cy="37" r="'+(i===j?7:4)+'" fill="'+(j<=i?c:t.line)+'" '+(i===j?'class="beacon"':'')+'/>'}).join('');
   out["chapter-"+num+"-"+mode]= '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="75" viewBox="0 0 1200 75" role="img" aria-label="Chapter '+num+' '+title+'"><style>.trail{animation:flow 4s linear infinite}.beacon{animation:beacon 2.5s ease-in-out infinite}@keyframes flow{to{stroke-dashoffset:-40}}@keyframes beacon{0%,100%{opacity:1}50%{opacity:.3}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style><rect x=".5" y=".5" width="1199" height="74" rx="13" fill="'+t.bg+'" stroke="'+t.line+'"/><circle cx="37" cy="37" r="17" fill="none" stroke="'+c+'" stroke-width="1.5"/><text x="37" y="42" text-anchor="middle" font-family="monospace" font-size="12" font-weight="bold" fill="'+c+'">'+num+'</text><text x="68" y="30" font-family="monospace" font-size="11" letter-spacing="2.5" fill="'+c+'">CHAPTER / '+title+'</text><text x="68" y="51" font-family="Arial,sans-serif" font-size="17" fill="'+t.ink+'">'+sub+'</text><path d="M500 37H1130" stroke="'+t.line+'" stroke-width="1.5"/><path d="M500 37H900" stroke="'+c+'" stroke-dasharray="7 13" opacity=".8" class="trail"/>'+points+'<text x="1167" y="41" text-anchor="end" font-family="monospace" font-size="10" fill="'+t.muted+'">'+num+'/05</text></svg>\n';
  }
 }return out;
}
mkdirSync('assets/journey',{recursive:true});for(const [name,svg] of Object.entries(journeyAssets()))writeFileSync('assets/journey/'+name+'.svg',svg);
