const ck=(p,x,y,w,h,s,o={})=>{const g=mk("g",{},p);mk("rect",{x,y,width:w,height:h,rx:9,fill:o.fill||PAPER,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},g);txt(g,x+w/2,y+h/2+5,s,{fs:o.fs||13,a:"middle",wt:o.wt||600,fill:o.tc||TXT});return g};
const GB="#cfe5b4",BADBG="#fde9d6",ORG="#b4561c";
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},OK={fill:GB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:BADBG,stroke:BAD,tc:BAD,ic:BAD},WARN={fill:AMBER,stroke:ORG,tc:"#7a3410",ic:ORG};
const G=[];
const add=(i,...es)=>{(G[i]=G[i]||[]).push(...es.flat());return es[0]};
const at=(g,x,y)=>{S(g,{x,y});g._p=[x,y];return g};
const note=(i,x,y,lines,o={})=>lines.forEach((s,k)=>add(i,txt(svg,x,y+k*22,s,{fs:13,fill:MUTE,a:"middle",...o})));
const show=(tl,i,gap=.4,t0=.6)=>{if(i>0)out(tl,G.slice(0,i).flat(),0,.4);G[i].forEach((e,j)=>inn(tl,e,t0+j*gap,e._p?{x:e._p[0],y0:e._p[1]}:{}))};
/* Running example: a help centre export for an example company. Pages, numbers and the person are made up. */
function buildWorld(){resetWorld();G.length=0;
/* 0 problem */
add(0,ck(svg,100,26,400,40,"Question: How do I reset my password?",{fill:AMBER,stroke:ORG}));
add(0,arrow(svg,300,68,300,100));
add(0,at(pill(svg,"search returns the top 3 chunks",{fs:14,icon:"search"}),300,124));
add(0,ck(svg,40,170,430,44,"Accept cookies | Acme Help | Sign in | Contact us",{fill:BADBG,stroke:BAD,tc:BAD}));
add(0,ck(svg,40,230,430,44,"To reset your password open Settings, then Account",{fill:GB,stroke:GOOD}));
add(0,ck(svg,40,290,430,44,"To reset your password open Settings, then Account",{fill:BADBG,stroke:BAD,tc:BAD}));
add(0,at(pill(svg,"junk",{fs:12,...NO}),520,192),at(pill(svg,"repeat",{fs:12,...NO}),520,312));
note(0,300,390,["Three slots in the prompt, one useful answer.","The other two are repeated page furniture and a copy."]);
/* 1 boilerplate */
const PG=[["Reset your password","Page 1 of 12"],["Change your email","Page 2 of 12"],["Close your account","Page 3 of 12"]];
W.bp=[];
PG.forEach((p,i)=>{const x=24+i*190;add(1,ck(svg,x,40,172,200,"",{fill:"#fffdf8"}));
const t=ck(svg,x+8,50,156,34,"Acme Help | Cookies",{fs:12,fill:BADBG,stroke:BAD,tc:BAD});const f=ck(svg,x+8,196,156,34,p[1],{fs:12,fill:BADBG,stroke:BAD,tc:BAD});W.bp.push(t,f);
add(1,t);add(1,txt(svg,x+86,130,p[0],{fs:12,a:"middle",wt:600}));add(1,txt(svg,x+86,158,"body text of the page",{fs:12,a:"middle",fill:MUTE}));add(1,f)});
add(1,at(pill(svg,"same top line on 3 of 3 pages",{fs:13,icon:"copy",...WARN}),300,290));
add(1,at(pill(svg,"same footer shape on 3 of 3 pages",{fs:13,icon:"copy",...WARN}),300,332));
note(1,300,384,["Page numbers change, so compare with the digits blanked.","A line on nearly every page is boilerplate, not knowledge."]);
add(1,at(pill(svg,"boilerplate removed",{fs:14,icon:"eraser",...OK}),300,456));
/* 2 exact dup */
W.tb=panel(svg,40,40,520,230,"Fingerprint (hash) of each page","fingerprint");add(2,W.tb);
const R2=[["Page A: Reset your password","9f3a","keep",GB],["Page B: Reset your password","9f3a","drop",BADBG],["Page C: Change your email","27c1","keep",GB]];
R2.forEach((r,i)=>{const y=92+i*56;const g=mk("g",{},svg);mk("rect",{x:54,y,width:492,height:44,rx:8,fill:r[3]},g);txt(g,68,y+27,r[0],{fs:13,wt:600});txt(g,380,y+27,r[1],{fs:15,wt:700});txt(g,470,y+27,r[2],{fs:14,wt:700,fill:r[2]=="drop"?BAD:GOOD});add(2,g)});
note(2,300,330,["A hash is a short code computed from the text.","Same text always gives the same code, so equal codes mean a copy."]);
add(2,at(pill(svg,"1 copy dropped, no reading needed",{fs:14,icon:"copy-minus",...OK}),300,420));
note(2,300,470,["Hash values here are examples."],{fs:12.5});
/* 3 near dup */
const TA="To reset your password open Settings, choose Account,|then choose Password and follow the steps. Updated 3 May",TB=TA.replace("3 May","9 June");
[[TA,40,"Page A"],[TB,150,"Page B (newer)"]].forEach(r=>{const g=mk("g",{},svg);box(g,30,r[1],540,92,{flat:1,fill:"#fffdf8"});txt(g,44,r[1]+22,r[2],{fs:12,fill:MUTE,wt:600});const L=r[0].split("|");txt(g,44,r[1]+48,L[0],{fs:12.5});txt(g,44,r[1]+70,L[1],{fs:12.5});add(3,g)});
add(3,at(pill(svg,"hashes differ: b710 vs 4d2e (example)",{fs:13,icon:"x",...NO}),300,276));
W.bx=mk("g",{},svg);txt(W.bx,40,326,"Shared words, out of all different words",{fs:12.5,fill:MUTE,wt:600});mk("rect",{x:40,y:340,width:520,height:22,rx:6,fill:"#e8dfd2"},W.bx);W.bf=mk("rect",{x:40,y:340,width:0,height:22,rx:6,fill:GOOD},W.bx);mk("line",{x1:40+520*.7,y1:332,x2:40+520*.7,y2:372,stroke:BAD,"stroke-width":2.5,"stroke-dasharray":"4 3"},W.bx);txt(W.bx,40+520*.7,390,"example limit 70%",{fs:12,fill:BAD,a:"middle",wt:600});W.bn=txt(W.bx,560,330,"0%",{fs:15,wt:700,a:"end"});add(3,W.bx);
add(3,at(pill(svg,"near-duplicate: keep the newer page",{fs:14,icon:"copy-minus",...OK}),300,450));
note(3,300,500,["Real systems use fast methods for this (for example MinHash),","but the idea is the same: how much text is shared."],{fs:12.5});
/* 4 language */
W.lg=panel(svg,40,40,520,250,"Language tag per chunk","languages");add(4,W.lg);
[["Reset your password in Settings","en",BLUE],["Setzen Sie Ihr Passwort zurueck","de","#e6f1dc"],["Reinitialisez votre mot de passe","fr","#fde9d6"]].forEach((r,i)=>{const y=96+i*58;const g=mk("g",{},svg);mk("rect",{x:54,y,width:492,height:46,rx:8,fill:r[2],"fill-opacity":.8},g);txt(g,68,y+28,r[0],{fs:13,wt:600});const p=pill(g,r[1],{fs:14,fill:PAPER});S(p,{x:508,y:y+23});add(4,g)});
note(4,300,340,["A language detector guesses the language of each chunk.","The tag lets you search only in the user's language,","and pick the right embedding model or text rules."]);
add(4,at(pill(svg,"detectors can be wrong on very short text",{fs:13,icon:"triangle-alert",...WARN}),300,450));
/* 5 PII */
add(5,ck(svg,30,40,540,48,"Ticket: Call Jane Doe on +1 555 0100 or jane@example.com",{fs:12.5,fill:"#fffdf8"}));
add(5,at(pill(svg,"personal data",{fs:12,...NO}),120,122),at(pill(svg,"personal data",{fs:12,...NO}),300,122),at(pill(svg,"personal data",{fs:12,...NO}),480,122));
add(5,arrow(svg,300,148,300,190));
add(5,at(pill(svg,"find it and replace it",{fs:14,icon:"scan-search",...DK}),300,216));
add(5,arrow(svg,300,244,300,280));
add(5,ck(svg,30,288,540,48,"Ticket: Call [NAME] on [PHONE] or [EMAIL]",{fs:13,fill:GB,stroke:GOOD}));
note(5,300,390,["If answers do not need a person's details, do not store them:","what is never indexed can never leak from the index.","Detection tools and rules are covered in PII redaction."]);
/* 6 solved */
W.fn=mk("g",{},svg);txt(W.fn,40,36,"Chunks in the index (example numbers)",{fs:12.5,fill:MUTE,wt:600});
W.fr=[["Raw export",1200,"#c9b99c"],["Boilerplate out",1080,"#a8c8ee"],["Exact copies out",960,"#a8c8ee"],["Near copies out",900,GOOD]].map((r,i)=>{const y=70+i*44;txt(W.fn,40,y+15,r[0],{fs:13,wt:600});mk("rect",{x:200,y,width:300,height:22,rx:5,fill:"#e8dfd2"},W.fn);const f=mk("rect",{x:200,y,width:0,height:22,rx:5,fill:r[2]},W.fn);const t=txt(W.fn,560,y+16,"0",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});add(6,W.fn);
add(6,ck(svg,100,270,400,40,"Question: How do I reset my password?",{fill:AMBER,stroke:ORG}));
add(6,ck(svg,50,330,500,40,"To reset your password open Settings, then Account",{fill:GB,stroke:GOOD}));
add(6,ck(svg,50,382,500,40,"Forgotten the email? Contact support from Settings",{fill:GB,stroke:GOOD}));
add(6,ck(svg,50,434,500,40,"Locked out after 5 tries? Wait 15 minutes",{fill:GB,stroke:GOOD}));
add(6,at(pill(svg,"three different useful chunks",{fs:14,icon:"circle-check",...OK}),300,520));
hid(G.flat());
}
const STEPS=[
tl=>{show(tl,0,.5,.3)},
tl=>{show(tl,1,.35);out(tl,W.bp,5.6,.6)},
tl=>{show(tl,2,.5)},
tl=>{show(tl,3,.4);tl.to(W.bf,{attr:{width:520*14/18},duration:.8,ease:"power2.out"},1.6);count(tl,W.bn,0,14/18*100,1.6,.8,v=>Math.round(v)+"%")},
tl=>{show(tl,4,.5)},
tl=>{show(tl,5,.45)},
tl=>{show(tl,6,.4);W.fr.forEach((r,i)=>{tl.to(r.f,{attr:{width:300*r.v/1200},duration:.7,ease:"power2.out"},.9+i*.5);count(tl,r.t,0,r.v,.9+i*.5,.7,v=>Math.round(v).toLocaleString("en-US"))})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a good search still give a poor answer?",h:"Junk and copies fill the answer slots",b:`<p>A user asks <b>"How do I reset my password?"</b>. Search returns three chunks: a cookie banner, the right page, and the same page again.</p><p>The prompt has room for only a few chunks, so junk and copies push out useful ones.</p>`,k:"Clean the text before it is chunked and embedded.",f:"The help centre and its pages are made up for this lesson."},
{t:"Boilerplate",tag:"STEP 1",q:"What is the junk?",h:"Remove headers, footers and banners",b:`<p><b>Boilerplate</b> is text that repeats on every page: menus, cookie notices, footers, page numbers.</p><p>A simple test: if the same line appears on almost every page, it is not knowledge. Remove it before chunking.</p>`,k:"A line that repeats on nearly every page is boilerplate."},
{t:"Exact copies",tag:"STEP 2",q:"How do we find the page that appears twice?",h:"Compare hashes to drop exact copies",b:`<p>A <b>hash</b> is a short code computed from a text. The same text always gives the same code, so equal codes mean an exact copy.</p><p>Keep one page for each code and drop the rest. No reading is needed.</p>`,k:"Same hash, same text: keep one.",f:"The hash values are examples; real hashes are much longer."},
{t:"Near copies",tag:"STEP 3",q:"What if two pages differ by a single date?",h:"Measure how much text is shared",b:`<p>These two pages differ only in the date, so their hashes differ and the exact check misses them.</p><p>Instead, count the words they share out of all the different words. Here that is 14 of 18, or 78%, above our example limit of 70%, so we keep the newer one.</p>`,k:"Near-duplicates need a similarity score, not equality.",f:"The 70% limit is an example setting; tune it on your own data."},
{t:"Language",tag:"STEP 4",q:"What if the pages are in different languages?",h:"Tag each chunk with its language",b:`<p>A <b>language detector</b> reads a chunk and guesses its language. The result is stored as a tag.</p><p>With the tag you can search only the user's language, and choose the right embedding model and text rules.</p>`,k:"Detect the language once, at ingestion, and store it.",f:"Detectors are less sure on very short text."},
{t:"Personal data",tag:"STEP 5",q:"What about names and contact details in the text?",h:"Remove personal data you do not need",b:`<p>Support tickets and emails contain names, phone numbers and addresses. Find them and replace them with a label such as [EMAIL].</p><p>Data that was never indexed cannot leak from the index. Covered in more depth in PII redaction.</p>`,k:"Do not index what the answers do not need.",f:"The person and contact details shown are invented."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does the user get now?",h:"Three different, useful chunks",b:`<p>From 1,200 example chunks, boilerplate and copies are gone and 900 remain. The same question now returns three different chunks that all help.</p><p>The index is smaller, cheaper to search, and the answer slots are not wasted.</p>`,k:"Raw export, then clean, then de-duplicate, then chunk.",f:"The chunk counts are example numbers."}];
const LEARN=["Why junk hurts retrieval","Remove boilerplate","Drop exact copies by hash","Find near-duplicates","Tag the language","Remove unneeded personal data"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Compare a similarity score between pages and drop the older copy above a limit",1,"Right. Hashes differ when one word changes, so near copies need a similarity score."],["Compare hashes only",0,"Not enough. One changed date gives a completely different hash."],["Keep both, the model will ignore the repeat",0,"No. The repeat still uses an answer slot and may mislead the model."]];
