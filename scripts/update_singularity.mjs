// SPDX-License-Identifier: GPL-3.0-only
// Generate the original Singularity theme using real public GitHub profile data.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { heroSvg, telemetrySvg, transmissionEndSvg } from './vendor/readme-templates/src/templates/singularity/art.js';
import { voyageSvg } from './commit_voyage.mjs';
const login = 'dhruvawani17';
const token = process.env.GH_TOKEN;
if (!token) throw Error('GH_TOKEN is missing');
async function gql(query, variables) {
  const r = await fetch('https://api.github.com/graphql', {method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json','User-Agent':'singularity-profile'},body:JSON.stringify({query,variables})});
  if (!r.ok) throw Error('GitHub GraphQL HTTP '+r.status);
  const j = await r.json();
  if (j.errors?.length) throw Error(j.errors.map(x=>x.message).join('; '));
  return j.data.user;
}
const query = `query($login:String!,$after:String) {
  user(login:$login) {
    login createdAt followers { totalCount }
    contributionsCollection {
      contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } }
    }
    repositories(first:50,after:$after,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC) {
      pageInfo { hasNextPage endCursor }
      nodes { name stargazerCount languages(first:100,orderBy:{field:SIZE,direction:DESC}) { pageInfo { hasNextPage } edges { size node { name } } } }
    }
  }
}`;
let cursor=null, user, repos=[];
for (let page=0;page<100;page++) {
  const u=await gql(query,{login,after:cursor});
  if (!u) throw Error('GitHub user unavailable');
  user ??= u;
  repos.push(...u.repositories.nodes);
  if (!u.repositories.pageInfo.hasNextPage) break;
  cursor=u.repositories.pageInfo.endCursor;
  if (page===99) throw Error('Too many repository pages');
}
const calendar=user.contributionsCollection.contributionCalendar;
const days=calendar.weeks.flatMap(w=>w.contributionDays.map(d=>({date:d.date,count:d.contributionCount}))).sort((a,b)=>a.date.localeCompare(b.date));
if (!days.length || days.some(d=>!Number.isInteger(d.count)||d.count<0)) throw Error('Invalid contribution data');
const bytes=new Map();
for(const r of repos){
  if(r.languages.pageInfo.hasNextPage) throw Error('Language data incomplete for '+r.name);
  for(const e of r.languages.edges) bytes.set(e.node.name,(bytes.get(e.node.name)||0)+e.size);
}
const totalBytes=[...bytes.values()].reduce((a,b)=>a+b,0);
if(!totalBytes)throw Error('No public repository language data');
const p={login,name:'Dhruva Wani',headline:'AI/ML • Software engineering • Intelligent agents',joinedYear:new Date(user.createdAt).getUTCFullYear(),followers:user.followers.totalCount,totalStars:repos.reduce((sum,r)=>sum+r.stargazerCount,0),repos,contributions:{total:calendar.totalContributions,days},languages:[...bytes].sort((a,b)=>b[1]-a[1]).map(([name,size])=>({name,share:size/totalBytes}))};
const opts={missionName:'Project Horizon',signoff:'Build beyond the horizon'};
const outputs={};
for(const theme of ['dark','light']){
  outputs['assets/singularity-hero-'+theme+'.svg']=heroSvg(p,theme,opts);
  outputs['assets/singularity-telemetry-'+theme+'.svg']=telemetrySvg(p,theme,opts).replace(/(\.scan\{animation:scan )[^}]+}/,'$1'+'7s cubic-bezier(.4,0,.2,1) infinite}');
  outputs['assets/singularity-end-'+theme+'.svg']=transmissionEndSvg(p,theme,opts).replace('</style>','@keyframes horizonBreath{0%,100%{opacity:1}50%{opacity:.64}}.sun{animation:horizonBreath 5s ease-in-out infinite} </style>');
  outputs['assets/builder-voyage-'+theme+'.svg']=voyageSvg(p,theme);
}
for(const [path,svg] of Object.entries(outputs)){
  if(!svg.startsWith('<svg')||!svg.endsWith('</svg>')||/\b(?:NaN|Infinity|undefined)\b/.test(svg))throw Error('Invalid generated SVG: '+path);
}
const picture=(id,alt)=>'<picture>\n  <source media="(prefers-color-scheme: dark)" srcset="assets/singularity-'+id+'-dark.svg">\n  <img alt="'+alt+'" src="assets/singularity-'+id+'-light.svg" width="100%">\n</picture>';
const hero=picture('hero','Dhruva Wani — Project Horizon, animated black hole based on GitHub contributions');
const telemetry=picture('telemetry','Mission telemetry — contribution orbit, active days, streak, stars, followers and language composition');
const end=picture('end','End of transmission — build beyond the horizon');
let readme=readFileSync('README.md','utf8');
const heroPattern=/<picture>\s*<source[^>]*srcset="assets\/singularity-hero-dark\.svg"[^>]*>\s*<img[^>]*>\s*<\/picture>/;
if(!heroPattern.test(readme))throw Error('Expected existing Singularity artwork');
readme=readme.replace(heroPattern,hero);
if(!readme.includes('assets/singularity-telemetry-light.svg')){
  if(!readme.includes('<!-- TELEMETRY:START -->'))throw Error('Telemetry marker missing');
  readme=readme.replace('<!-- TELEMETRY:START -->',telemetry+'\n\n<!-- TELEMETRY:START -->');
}
if(!readme.includes('assets/singularity-end-light.svg')){
  readme=readme.replace(/<sub>Original theme-aware SVG artwork\.[\s\S]*?<\/sub>/,end+'\n\n<sub>Artwork: Singularity from <a href="https://github.com/Dr-At0mic/README-Templates">README Templates v1.7.0</a> (GPL-3.0); terminal inspired by <a href="https://github.com/Andrew6rant/Andrew6rant">Andrew6rant</a>. Generated from GitHub profile data.</sub>');
  if(!readme.includes('assets/singularity-end-light.svg'))throw Error('Expected footer credit missing');
}
mkdirSync('assets',{recursive:true});
for(const [path,svg] of Object.entries(outputs))writeFileSync(path,svg+'\n');
writeFileSync('README.md',readme);
console.log('Generated Singularity and contribution voyage SVGs from '+days.length+' contribution days, '+calendar.totalContributions+' contributions and '+repos.length+' original public repositories.');
