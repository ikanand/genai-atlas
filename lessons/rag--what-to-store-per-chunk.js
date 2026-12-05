const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: one chunk of an invented travel-expenses policy. File names, dates, versions and groups are made up. */
const TXT1="Hotel claims are capped at 150 per night.";
const kv=(i,x,y,w,k,v,o={})=>{const g=mk("g",{},svg);mk("rect",{x,y,width:w,height:o.h||36,rx:8,fill:o.fill||"#fffdf8",stroke:o.stroke||EDGE,"stroke-width":o.sw||1.5},g);txt(g,x+12,y+(o.h||36)/2+5,k,{fs:12,fill:MUTE,wt:600});txt(g,x+120,y+(o.h||36)/2+5,v,{fs:12.5,wt:600,fill:o.tc||TXT});add(i,g);return g};
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,txt(svg,40,40,"What we stored so far",{fs:12.5,fill:MUTE,wt:600}));
kv(0,40,52,520,"text",TXT1);kv(0,40,96,520,"vector","[0.12, -0.40, 0.07, ...]");
add(0,arrow(svg,300,142,300,172));
[["Where is it from? Nothing to cite.",190],["Who may see it? Nothing to filter on.",246],["Is it still true? Nothing to check.",302]].forEach(r=>{add(0,ck(svg,70,r[1],460,40,r[0],{fs:13,fill:BADBG,stroke:BAD,tc:BAD}))});
note(0,300,390,["A chunk and its vector are enough to find text,","but not to cite it, protect it or keep it current."],{fs:13});
/* 1 text + vector */
add(1,txt(svg,40,40,"Record for one chunk",{fs:12.5,fill:MUTE,wt:600}));
kv(1,40,52,520,"id","c-0412");kv(1,40,96,520,"text",TXT1,{fill:GB,stroke:GOOD});
const vg=kv(1,40,140,520,"vector","",{h:84,fill:BLUE});W.vb=[.4,.12,.72,.3,.55,.2,.66,.48,.35,.6,.25,.5].map((v,i)=>{const r=mk("rect",{x:164+i*28,y:208,width:18,height:0,rx:3,fill:"#4b6fa8"},svg);add(1,r);return{r,h:v*50}});
kv(1,40,240,520,"model","embed-v1 (example name)");
note(1,300,324,["The text is what the model will read; the vector is only for searching.","Keep the text too: the model reads words, not vectors.","Also keep which model made the vector, so a later change is safe."],{fs:12.5});
add(1,at(pill(svg,"vector: 1,024 numbers in a real index (example)",{fs:12.5,icon:"hash",fill:BLUE}),300,420));
/* 2 source */
add(2,txt(svg,40,40,"Where it came from",{fs:12.5,fill:MUTE,wt:600}));
kv(2,40,52,520,"title","Travel expenses policy");kv(2,40,96,520,"source","hr/travel-expenses.pdf");kv(2,40,140,520,"page","3");kv(2,40,184,520,"heading","Hotels > Nightly limits");
add(2,arrow(svg,300,230,300,266));
add(2,ck(svg,40,274,520,44,"Hotel claims are capped at 150 per night.",{fs:12.5,fill:GB,stroke:GOOD}));add(2,at(pill(svg,"source: Travel expenses policy, page 3",{fs:12.5,icon:"quote",fill:BLUE}),300,344));
note(2,300,398,["With these fields the answer can cite its source,","and a reader can open the page and check it."],{fs:13});
/* 3 date version */
[["v3","2024-01-10","Hotel claims are capped at 120 per night.","superseded",BADBG,BAD],["v4","2025-03-01",TXT1,"current",GB,GOOD]].forEach((r,i)=>{const y=60+i*120;const g=mk("g",{},svg);box(g,40,y,520,100,{flat:1,fill:r[4],stroke:r[5]});txt(g,56,y+26,"version "+r[0]+"   updated "+r[1],{fs:12.5,fill:MUTE,wt:600});txt(g,56,y+56,r[2],{fs:13,wt:600});const p=pill(g,"status: "+r[3],{fs:12,fill:PAPER,stroke:r[5],tc:r[5]});S(p,{x:470,y:y+80});add(3,g)});
add(3,txt(svg,40,44,"Two versions of the same chunk (invented)",{fs:12.5,fill:MUTE,wt:600}));
add(3,at(pill(svg,"filter: status is current",{fs:13.5,icon:"filter",...DK}),300,330));
note(3,300,380,["Without date, version and status, the old limit is just as likely","to be found as the new one. With them, search can use only current."],{fs:12.5});
/* 4 access */
add(4,at(pill(svg,"User: Sam, groups: all-staff",{fs:13.5,icon:"user",...WARN}),300,40));
[["Hotel claims are capped at 150 per night.","all-staff",1],["Executive travel budget for this year","finance",0],["Salary bands by level","hr",0]].forEach((r,i)=>{const y=92+i*74;const g=mk("g",{},svg);box(g,40,y,520,60,{flat:1,fill:r[2]?GB:"#efe6d8",stroke:r[2]?GOOD:EDGE});txt(g,56,y+25,r[0],{fs:12.5,wt:600,fill:r[2]?TXT:MUTE});txt(g,56,y+46,"allowed groups: "+r[1],{fs:12,fill:MUTE});const p=pill(g,r[2]?"allowed":"hidden",{fs:12,icon:r[2]?"circle-check":"x",...(r[2]?OK:NO)});S(p,{x:490,y:y+30});add(4,g)});
note(4,300,340,["The group list is stored on each chunk, and search filters on it","before ranking. This is security trimming, covered earlier.","A user never sees chunks that were not allowed for them."],{fs:12.5});
/* 5 not to store */
add(5,txt(svg,40,40,"Do not put these in the index",{fs:12.5,fill:MUTE,wt:600}));
[["key","Passwords and API keys",84],["user","Personal data the answers do not need",154],["shield-off","Session tokens that grant access",224]].forEach((r,i)=>{const y=r[2];const g=mk("g",{},svg);box(g,40,y,520,56,{flat:1,fill:BADBG,stroke:BAD});const ic=iconEl(r[0],22);ic.setAttribute("x",58);ic.setAttribute("y",y+17);ic.setAttribute("color",BAD);g.appendChild(ic);txt(g,98,y+34,r[1],{fs:13.5,wt:700,fill:BAD});{const p=pill(g,"keep out",{fs:12,icon:"x",...NO});S(p,{x:500,y:y+28})}add(5,g)});
add(5,arrow(svg,300,292,300,324));
add(5,at(pill(svg,"store a pointer and check permission when you read",{fs:13,icon:"link",...OK}),300,350));
note(5,300,404,["Anything in the index can end up in a prompt or a log.","If a secret was in the source file, remove it before indexing","(see Cleaning and deduplication)."],{fs:12.5});
/* 6 solved */
W.fr=panel(svg,30,20,540,410,"One complete record","database");add(6,W.fr);
[["id","c-0412"],["text",TXT1],["vector","1,024 numbers"],["model","embed-v1"],["title","Travel expenses policy"],["source","hr/travel-expenses.pdf"],["page","3"],["heading","Hotels > Nightly limits"],["updated","2025-03-01"],["version","4"],["status","current"],["groups","all-staff"]].forEach((r,i)=>{const y=70+i*29;const g=mk("g",{},svg);mk("rect",{x:44,y,width:512,height:25,rx:6,fill:["#f3ece0","#e6f1dc","#dbe7ff","#dbe7ff","#fde9d6","#fde9d6","#fde9d6","#fde9d6","#e4dcf7","#e4dcf7","#e4dcf7","#fff3d6"][i]},g);txt(g,56,y+17,r[0],{fs:12,fill:MUTE,wt:600});txt(g,150,y+17,r[1],{fs:12.5,wt:600});add(6,g)});
add(6,at(pill(svg,"find, cite, filter, expire: all from one record",{fs:13.5,icon:"circle-check",...OK}),300,466));
note(6,300,512,["Search finds it, the source is cited, only allowed users see it,","and the current version wins."],{fs:12.5});
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.5,.3)},
tl=>{show(tl,1,.35);W.vb.forEach((b,i)=>tl.fromTo(b.r,{attr:{height:0,y:208}},{attr:{height:b.h,y:208-b.h},duration:.5,ease:"power2.out"},1.6+i*.05))},
tl=>{show(tl,2,.4)},
tl=>{show(tl,3,.5)},
tl=>{show(tl,4,.5)},
tl=>{show(tl,5,.5)},
tl=>{show(tl,6,.12,.5)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is a vector and some text enough?",h:"Text and a vector cannot cite, protect or expire",b:`<p>Our example chunk comes from a travel-expenses policy: <b>"Hotel claims are capped at 150 per night."</b></p><p>If we store only the text and its vector, we cannot say where it came from, who may see it, or whether it is still true.</p>`,k:"The index needs more than text and a vector.",f:"The policy, file names, dates and groups are invented."},
{t:"Text and vector",tag:"STEP 1",q:"What do we always need?",h:"The text, the vector and the model that made it",b:`<p>The <b>text</b> is what the model will read. The <b>vector</b> is a list of numbers used only to search.</p><p>Keep both, plus the name of the embedding model, because the model reads words, and a vector is not a reliable way to get them back.</p>`,k:"Store the text, the vector and which model made it.",f:"Only 12 bars are drawn; real vectors have hundreds or thousands of numbers."},
{t:"Source",tag:"STEP 2",q:"How does the answer cite its source?",h:"Title, source file, page and heading",b:`<p>Store the document title, the file or address it came from, the page and the heading path.</p><p>The answer can then say "Travel expenses policy, page 3", and the reader can check it.</p>`,k:"Citations come from fields stored with the chunk."},
{t:"Version",tag:"STEP 3",q:"What if the policy changes?",h:"Date, version and status",b:`<p>When the policy changes, the old chunk and the new chunk both say something about hotel limits.</p><p>Store the date, the version and a status such as current or superseded, and let search use only current chunks.</p>`,k:"Without a version and status, old text competes with new text.",f:"How to update the index when documents change is covered in Keeping the index fresh."},
{t:"Access",tag:"STEP 4",q:"Who may see this chunk?",h:"Access groups",b:`<p>Store the groups that may read each chunk, copied from the source document's permissions.</p><p>At search time, filter on the user's groups before ranking, so the model never receives a chunk that user may not read.</p>`,k:"Store who may read it, and filter before ranking."},
{t:"Never store",tag:"STEP 5",q:"Is there anything we must keep out?",h:"Secrets and data you do not need",b:`<p>Anything in the index can end up in a prompt, a log or an answer. Never store passwords, API keys or session tokens, and skip personal data the answers do not need. Even vectors need the same care as the text: research has shown that text can sometimes be partly recovered from an embedding.</p><p>If something sensitive is needed, store a pointer and check permission when you read it.</p>`,k:"If it is in the index, assume it can leak.",f:"Text recovery from embeddings: Morris et al. 2023, arXiv 2310.06816."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does one record look like?",h:"One record does four jobs",b:`<p>Our chunk now carries its text and vector, its source, its version and its access groups.</p><p>Search finds it, the answer cites page 3, only all-staff users can see it, and a newer version would replace it.</p>`,k:"Find it, cite it, protect it, keep it current.",f:"Field names are examples; every vector store names them differently."}];
const LEARN=["Why text and vector are not enough","Text, vector and model","Source and page for citations","Date, version and status","Access groups","What never to store"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Store only the text and the vector, the rest can be looked up",0,"Not safe. Without source, version and groups stored with the chunk, you cannot cite, expire or filter at search time."],["Store the text, vector, source, version and access groups, and never secrets",1,"Right. Each field has a job: find, cite, keep current and protect."],["Store the user's password with the chunk so the model can log in",0,"Never. Anything in the index can leak into prompts and logs."]];
