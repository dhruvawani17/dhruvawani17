// Original animated navigation badges and equipment modules.
import {writeFileSync,mkdirSync} from 'node:fs';
const config={
  "links": [
    [
      "portfolio",
      "Portfolio",
      "https://dhruvawani.tech/",
      "globe",
      "cyan",
      126
    ],
    [
      "linkedin",
      "LinkedIn",
      "https://www.linkedin.com/in/dhruvawani17/",
      "linkedin",
      "blue",
      124
    ],
    [
      "writing",
      "Writing",
      "https://medium.com/@dhruva_wani_17",
      "medium",
      "purple",
      112
    ],
    [
      "x",
      "X",
      "https://twitter.com/Dhruva_wani_17",
      "x",
      "pink",
      75
    ],
    [
      "email",
      "Email",
      "mailto:dhruvawani17@gmail.com",
      "mail",
      "gold",
      105
    ]
  ],
  "nav": [
    [
      "projects",
      "Projects",
      "#-worlds-ive-built",
      "planet",
      "cyan",
      118
    ],
    [
      "achievements",
      "Achievements",
      "#-achievement-collection",
      "trophy",
      "gold",
      153
    ],
    [
      "stack",
      "Tech stack",
      "#-equipment-loadout",
      "chip",
      "purple",
      137
    ],
    [
      "activity",
      "Activity",
      "#-commit-voyage",
      "pulse",
      "pink",
      115
    ]
  ],
  "groups": [
    {
      "id": "languages",
      "number": "01",
      "title": "Code arsenal",
      "subtitle": "LANGUAGES & FOUNDATIONS",
      "color": "cyan",
      "icon": "code",
      "tech": [
        [
          "Python",
          "Py",
          "https://www.python.org/"
        ],
        [
          "TypeScript",
          "TS",
          "https://www.typescriptlang.org/"
        ],
        [
          "JavaScript",
          "JS",
          "https://developer.mozilla.org/en-US/docs/Web/JavaScript"
        ],
        [
          "Java",
          "JV",
          "https://www.java.com/"
        ],
        [
          "C / C++",
          "C++",
          "https://isocpp.org/"
        ],
        [
          "SQL",
          "SQL",
          "https://www.postgresql.org/docs/current/tutorial-sql.html"
        ]
      ],
      "use": "Core programming, APIs, algorithms and data processing.",
      "projects": [
        [
          "ENSO modeling",
          "el-nino"
        ],
        [
          "AquaTrace",
          "AquaTrace"
        ]
      ]
    },
    {
      "id": "ai",
      "number": "02",
      "title": "Intelligence core",
      "subtitle": "AI, ML & AGENT SYSTEMS",
      "color": "pink",
      "icon": "brain",
      "tech": [
        [
          "scikit-learn",
          "SK",
          "https://scikit-learn.org/"
        ],
        [
          "LightGBM",
          "LGB",
          "https://lightgbm.readthedocs.io/"
        ],
        [
          "OpenCV",
          "CV",
          "https://opencv.org/"
        ],
        [
          "YOLO",
          "YO",
          "https://docs.ultralytics.com/"
        ],
        [
          "Gemini",
          "✦",
          "https://ai.google.dev/"
        ],
        [
          "LangGraph",
          "LG",
          "https://www.langchain.com/langgraph"
        ]
      ],
      "extra": [
        [
          "Transformers",
          "https://huggingface.co/docs/transformers/"
        ],
        [
          "LangChain",
          "https://www.langchain.com/"
        ]
      ],
      "use": "Vision pipelines, model validation, reasoning agents and multimodal AI.",
      "projects": [
        [
          "AquaTrace",
          "AquaTrace"
        ],
        [
          "ENSO modeling",
          "el-nino"
        ]
      ]
    },
    {
      "id": "web",
      "number": "03",
      "title": "Experience engine",
      "subtitle": "FULL STACK & REAL-TIME VOICE",
      "color": "purple",
      "icon": "wave",
      "tech": [
        [
          "React",
          "⚛",
          "https://react.dev/"
        ],
        [
          "Next.js",
          "N",
          "https://nextjs.org/"
        ],
        [
          "Node.js",
          "JS",
          "https://nodejs.org/"
        ],
        [
          "LiveKit",
          "LK",
          "https://livekit.io/"
        ],
        [
          "Deepgram",
          "DG",
          "https://deepgram.com/"
        ],
        [
          "Murf",
          "M",
          "https://murf.ai/"
        ]
      ],
      "extra": [
        [
          "Express",
          "https://expressjs.com/"
        ],
        [
          "Tailwind CSS",
          "https://tailwindcss.com/"
        ]
      ],
      "use": "Responsive interfaces, API integrations, real-time speech and conversational applications.",
      "projects": [
        [
          "Voice Agents",
          "ten-days-of-voice-agents-2025"
        ],
        [
          "Hospital Management",
          "hospital-1"
        ]
      ]
    },
    {
      "id": "cloud",
      "number": "04",
      "title": "Infrastructure bay",
      "subtitle": "DATA ENGINEERING & CLOUD",
      "color": "gold",
      "icon": "cloud",
      "tech": [
        [
          "PostgreSQL",
          "PG",
          "https://www.postgresql.org/"
        ],
        [
          "MongoDB",
          "MDB",
          "https://www.mongodb.com/"
        ],
        [
          "Qdrant",
          "Q",
          "https://qdrant.tech/"
        ],
        [
          "Airflow",
          "AF",
          "https://airflow.apache.org/"
        ],
        [
          "Docker",
          "DK",
          "https://www.docker.com/"
        ],
        [
          "AWS",
          "AWS",
          "https://aws.amazon.com/"
        ]
      ],
      "extra": [
        [
          "Firebase",
          "https://firebase.google.com/"
        ]
      ],
      "use": "Databases, vector search, orchestration, containers and deployment.",
      "projects": [
        [
          "AquaTrace",
          "AquaTrace"
        ],
        [
          "Hospital Management",
          "hospital-1"
        ]
      ]
    }
  ]
};
function uiAssets(config){
 const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
 const themes={dark:{bg:"#08091b",card:"#121530",ink:"#f8f6ff",muted:"#aeb9da",line:"#38356a",cyan:"#54f5ef",blue:"#70b5ff",pink:"#ff6bd6",purple:"#a48cff",gold:"#ffdc79"},light:{bg:"#eef4ff",card:"#f9faff",ink:"#172247",muted:"#485782",line:"#a3a9d6",cyan:"#007e87",blue:"#125aa2",pink:"#b01b86",purple:"#6844d8",gold:"#946100"}};
 const css=`<style>.mark{transform-box:fill-box;transform-origin:center;animation:mark 2.8s ease-in-out infinite}.spark{animation:spark 2.2s ease-in-out infinite}.dash{animation:dash 3s linear infinite}.shine{animation:shine 3.6s ease-in-out infinite}@keyframes mark{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.8px)}}@keyframes spark{0%,100%{opacity:1}50%{opacity:.25}}@keyframes dash{to{stroke-dashoffset:-48}}@keyframes shine{0%,100%{opacity:.2}50%{opacity:.8}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}</style>`;
 const icon=(name,c)=>{
 const shape={
 globe:`<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 7h14M5 17h14"/>`,
 linkedin:`<rect x="3" y="3" width="18" height="18" rx="3" fill="${c}" stroke="none"/><path d="M7 10v7M12 17v-7m0 3c1-4 5-4 5 0v4" stroke="currentColor" stroke-width="1.9"/><circle cx="7" cy="7" r="1" fill="currentColor" stroke="none"/>`,
 medium:`<circle cx="7" cy="12" r="5.3" fill="${c}" stroke="none"/><ellipse cx="16" cy="12" rx="2.6" ry="5.3" fill="${c}" stroke="none"/><ellipse cx="21" cy="12" rx="1.1" ry="5.3" fill="${c}" stroke="none"/>`,
 x:`<path d="M4 3h5l12 18h-5Z" stroke-width="1.6"/><path d="M20 3L4 21" stroke-width="1.6"/>`,
 mail:`<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>`,
 planet:`<circle cx="12" cy="12" r="7"/><ellipse cx="12" cy="12" rx="12" ry="3.5" transform="rotate(-28 12 12)"/>`,
 trophy:`<path d="M7 3h10v7a5 5 0 0 1-10 0ZM7 5H3v3c0 3 2 4 4 4M17 5h4v3c0 3-2 4-4 4M12 15v5m-5 1h10"/>`,
 chip:`<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>`,
 pulse:`<path d="M2 12h5l3-7 4 14 3-7h5"/><circle cx="20" cy="5" r="1.5" fill="${c}" stroke="none"/>`,
 code:`<path d="M8 5l-6 7 6 7M16 5l6 7-6 7M14 3l-4 18"/>`,
 brain:`<path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-1 7 4 4 0 0 0 8 4 4 4 0 0 0 8-4 4 4 0 0 0-1-7 4 4 0 0 0-7-2Zm0 0v13M5 9l4 2m6 0 4-2"/>`,
 wave:`<path d="M2 12h2m2-4v8m4-13v18m4-15v12m4-9v6m4-3h1"/>`,
 cloud:`<path d="M6 19h12a5 5 0 0 0 1-10 7 7 0 0 0-13-1A5.5 5.5 0 0 0 6 19Z"/><path d="M8 15h8m-4-4v8"/>`
 }[name];return `<g fill="none" stroke="${c}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shape}</g>`
 };
 const frame=(w,h,t,label,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}">${css}${body}</svg>\n`;
 function badge(item,t,idx){const [id,label,url,kind,accent,w]=item,c=t[accent];return frame(w,38,t,label,`<rect x="1" y="1" width="${w-2}" height="36" rx="10" fill="${t.card}" stroke="${t.line}"/><path d="M11 1h${w-22}" stroke="${c}" stroke-width="1.5" class="shine"/><g transform="translate(9 7)" color="${t.bg}"><g class="mark" style="animation-delay:${idx*.12}s">${icon(kind,c)}</g></g><text x="40" y="23.7" font-family="Arial,Helvetica,sans-serif" font-size="13.2" font-weight="700" fill="${t.ink}">${esc(label)}</text><circle cx="${w-9}" cy="8" r="2.1" fill="${c}" class="spark"/><path d="M12 37h${w-24}" stroke="${c}" stroke-dasharray="7 17" opacity=".45" class="dash"/>`)}
 function panel(g,t){const c=t[g.color];let body=`<rect x=".8" y=".8" width="558.4" height="224.4" rx="15" fill="${t.card}" stroke="${t.line}"/><path d="M16 1h528" stroke="${c}" stroke-width="2" opacity=".8"/><circle cx="52" cy="53" r="29" fill="${t.bg}" stroke="${c}" stroke-dasharray="5 5" class="dash"/><g transform="translate(34 35) scale(1.5)"><g class="mark">${icon(g.icon,c)}</g></g><text x="93" y="31" fill="${c}" font-family="monospace" font-size="11" letter-spacing="1.25">${g.number} / ${esc(g.subtitle)}</text><text x="92" y="61" fill="${t.ink}" font-family="Arial,Helvetica,sans-serif" font-size="25" font-weight="800">${esc(g.title)}</text><circle cx="530" cy="25" r="4" fill="${c}" class="spark"/><path d="M23 87H537" stroke="${t.line}"/>`;
 g.tech.forEach(([name,mark],i)=>{const x=23+i%3*173,y=102+Math.floor(i/3)*48;body+=`<rect x="${x}" y="${y}" width="163" height="39" rx="8" fill="${t.bg}" stroke="${t.line}"/><rect x="${x+6}" y="${y+6}" width="29" height="27" rx="6" fill="${c}" opacity=".14"/><text x="${x+20.5}" y="${y+23.5}" font-family="Arial,Helvetica,sans-serif" font-size="${mark.length>2?10:14}" font-weight="800" fill="${c}" text-anchor="middle">${esc(mark)}</text><text x="${x+43}" y="${y+24}" font-family="Arial,Helvetica,sans-serif" font-size="13.3" font-weight="600" fill="${t.ink}">${esc(name)}</text>`});
 body+=`<text x="23" y="210" font-size="11" font-family="monospace" fill="${t.muted}">6 FEATURED TOOLS  /  EXPAND TO EXPLORE</text><path d="M514 203l7 7 7-7" fill="none" stroke="${c}" stroke-width="1.7" stroke-linecap="round"/>`;
 return frame(560,226,t,g.title+": "+g.tech.map(v=>v[0]).join(", ")+". Expand for links and project examples.",body)}
 const assets={};for(const [mode,t] of Object.entries(themes)){[...config.links,...config.nav].forEach((item,i)=>assets["link-"+item[0]+"-"+mode]=badge(item,t,i));config.groups.forEach(g=>assets["module-"+g.id+"-"+mode]=panel(g,t));}return assets;
}
mkdirSync('assets/ui',{recursive:true});for(const [name,svg] of Object.entries(uiAssets(config)))writeFileSync('assets/ui/'+name+'.svg',svg);
