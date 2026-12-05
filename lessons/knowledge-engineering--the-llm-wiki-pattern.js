/* Running example: articles about coffee filed into a wiki. Page names are invented. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const ex0=pill(svg,"Three new coffee articles",{fs:14,icon:"message-square",fill:"#fffaf3"});S(ex0,{x:300,y:40});
const c0_0=panel(svg,20,168,176,80,"Article 1","file-text",{head:"#fde68a"});
txt(c0_0,34,234,"espresso basics",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,212,168,176,80,"Article 2","file-text",{head:"#fde68a"});
txt(c0_1,226,234,"grinder types",{fs:13,fill:TXT,wt:500});
const c0_2=panel(svg,404,168,176,80,"Article 3","file-text",{head:"#fde68a"});
txt(c0_2,418,234,"bean freshness",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"Nobody updates the old notes when new facts arrive.",{fs:13,fill:MUTE,a:"middle"});
E0.push(ex0,c0_0,c0_1,c0_2,nt0_0);
Object.assign(W,{ex0,c0_0,c0_1,c0_2,nt0_0});
const E1=[];W.s1=E1;
const c1_0=panel(svg,20,140,176,132,"Raw sources","folder",{head:"#fde68a"});
txt(c1_0,34,206,"articles, PDFs",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,232,"never edited",{fs:13,fill:TXT,wt:500});
txt(c1_0,34,258,"you add them",{fs:13,fill:TXT,wt:500});
const c1_1=panel(svg,212,140,176,132,"Wiki","book-open",{head:"#d9ecc6"});
txt(c1_1,226,206,"markdown pages",{fs:13,fill:TXT,wt:500});
txt(c1_1,226,232,"linked together",{fs:13,fill:TXT,wt:500});
txt(c1_1,226,258,"model writes them",{fs:13,fill:TXT,wt:500});
const c1_2=panel(svg,404,140,176,132,"Schema","settings",{head:"#dbe7ff"});
txt(c1_2,418,206,"AGENTS.md",{fs:13,fill:TXT,wt:500});
txt(c1_2,418,232,"page rules",{fs:13,fill:TXT,wt:500});
txt(c1_2,418,258,"model obeys",{fs:13,fill:TXT,wt:500});
E1.push(c1_0,c1_1,c1_2);
Object.assign(W,{c1_0,c1_1,c1_2});
const E2=[];W.s2=E2;
const n2_0=pill(svg,"New article",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n2_0,{x:170,y:121});
const a2_0=arrow(svg,170,138,170,200);
const t2_0=mk("g",{},svg);
txt(t2_0,330,125,"placed in raw sources",{fs:13,fill:MUTE});
const n2_1=pill(svg,"Model reads it",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n2_1,{x:170,y:217});
const a2_1=arrow(svg,170,234,170,296);
const t2_1=mk("g",{},svg);
txt(t2_1,330,212,"follows the schema",{fs:13,fill:MUTE});
txt(t2_1,330,230,"rules",{fs:13,fill:MUTE});
const n2_2=pill(svg,"Updates pages",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open"});S(n2_2,{x:170,y:313});
const a2_2=arrow(svg,170,330,170,392);
const t2_2=mk("g",{},svg);
txt(t2_2,330,308,"espresso.md, grinders.md",{fs:13,fill:MUTE});
txt(t2_2,330,326,"and links between them",{fs:13,fill:MUTE});
const n2_3=pill(svg,"Adds a log line",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"history"});S(n2_3,{x:170,y:409});
const t2_3=mk("g",{},svg);
txt(t2_3,330,413,"what changed and when",{fs:13,fill:MUTE});
const pk2=dot(svg);
E2.push(n2_0,a2_0,t2_0,n2_1,a2_1,t2_1,n2_2,a2_2,t2_2,n2_3,t2_3);
E2.push(pk2);
Object.assign(W,{n2_0,a2_0,t2_0,n2_1,a2_1,t2_1,n2_2,a2_2,t2_2,n2_3,t2_3,pk2});
const E3=[];W.s3=E3;
const c3_0=panel(svg,20,140,272,158,"index.md","list",{head:"#dbe7ff"});
txt(c3_0,34,206,"espresso.md: how it works",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,232,"grinders.md: burr and blade",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,258,"beans.md: freshness",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,284,"read first, to navigate",{fs:13,fill:TXT,wt:500});
const c3_1=panel(svg,308,140,272,158,"log.md","history",{head:"#dbe7ff"});
txt(c3_1,322,206,"ingest: article 1",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,232,"ingest: article 2",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,258,"query: best grinder",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,284,"lint: 1 orphan page",{fs:13,fill:TXT,wt:500});
E3.push(c3_0,c3_1);
Object.assign(W,{c3_0,c3_1});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Question",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n4_0,{x:170,y:121});
const a4_0=arrow(svg,170,138,170,200);
const n4_1=pill(svg,"Read index.md",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"list"});S(n4_1,{x:170,y:217});
const a4_1=arrow(svg,170,234,170,296);
const t4_1=mk("g",{},svg);
txt(t4_1,330,221,"finds the right pages",{fs:13,fill:MUTE});
const n4_2=pill(svg,"Open those pages",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open"});S(n4_2,{x:170,y:313});
const a4_2=arrow(svg,170,330,170,392);
const n4_3=pill(svg,"Answer with links",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n4_3,{x:170,y:409});
const t4_3=mk("g",{},svg);
txt(t4_3,330,413,"may be saved as a page",{fs:13,fill:MUTE});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,n4_3,t4_3);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,n4_3,t4_3,pk4});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,222,"What lint looks for","search",{head:"#dbe7ff"});
txt(tb5,34,202,"Problem",{fs:12,fill:MUTE,wt:600});
txt(tb5,220,202,"Example",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"Contradiction",{fs:13,fill:TXT,wt:700});
txt(r5_0,220,242,"two pages give two answers",{fs:13,fill:TXT,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"Stale claim",{fs:13,fill:TXT,wt:700});
txt(r5_1,220,276,"newer source disagrees",{fs:13,fill:TXT,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"Orphan page",{fs:13,fill:TXT,wt:700});
txt(r5_2,220,310,"no page links to it",{fs:13,fill:TXT,wt:500});
const r5_3=mk("g",{},svg);
txt(r5_3,34,344,"Missing link",{fs:13,fill:TXT,wt:700});
txt(r5_3,220,344,"topic named, not linked",{fs:13,fill:TXT,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2,r5_3);
Object.assign(W,{tb5,r5_0,r5_1,r5_2,r5_3});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"3 articles",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text",w:123});S(n6_0,{x:100,y:190});
const t6_0=mk("g",{},svg);
txt(t6_0,100,226,"raw sources",{fs:12,fill:MUTE,a:"middle"});
const a6_0=arrow(svg,184,190,216,190);
const n6_1=pill(svg,"Model + schema",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:123});S(n6_1,{x:300,y:190});
const t6_1=mk("g",{},svg);
txt(t6_1,300,226,"ingest, query,",{fs:12,fill:MUTE,a:"middle"});
txt(t6_1,300,244,"lint",{fs:12,fill:MUTE,a:"middle"});
const a6_1=arrow(svg,384,190,416,190);
const n6_2=pill(svg,"Linked wiki",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open",w:123});S(n6_2,{x:500,y:190});
const t6_2=mk("g",{},svg);
txt(t6_2,500,226,"index.md and",{fs:12,fill:MUTE,a:"middle"});
txt(t6_2,500,244,"log.md",{fs:12,fill:MUTE,a:"middle"});
const bd6=pill(svg,"Knowledge that builds up",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,t6_0,a6_0,n6_1,t6_1,a6_1,n6_2,t6_2,bd6);
Object.assign(W,{n6_0,t6_0,a6_0,n6_1,t6_1,a6_1,n6_2,t6_2,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {ex0,c0_0,c0_1,c0_2,nt0_0}=W;inn(tl,ex0,.3,{x:300,y0:40});inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);inn(tl,c0_2,1.10);inn(tl,nt0_0,1.60);},
tl=>{const {c1_0,c1_1,c1_2}=W;out(tl,[...W.s0],0,.35);inn(tl,c1_0,0.50);inn(tl,c1_1,0.80);inn(tl,c1_2,1.10);},
tl=>{const {n2_0,a2_0,t2_0,n2_1,a2_1,t2_1,n2_2,a2_2,t2_2,n2_3,t2_3,pk2}=W;out(tl,[...W.s1],0,.35);inn(tl,n2_0,0.50,{x:170,y0:121});inn(tl,a2_0,0.80);inn(tl,t2_0,0.95);inn(tl,n2_1,1.10,{x:170,y0:217});inn(tl,a2_1,1.40);inn(tl,t2_1,1.55);inn(tl,n2_2,1.70,{x:170,y0:313});inn(tl,a2_2,2.00);inn(tl,t2_2,2.15);inn(tl,n2_3,2.30,{x:170,y0:409});inn(tl,t2_3,2.60);tl.set(pk2,{x:170,y:121,autoAlpha:1},2.75);tl.to(pk2,{y:409,duration:1.40,ease:"power1.inOut"},2.75);tl.to(pk2,{autoAlpha:0,duration:.2},4.15);},
tl=>{const {c3_0,c3_1}=W;out(tl,[...W.s2],0,.35);inn(tl,c3_0,0.50);inn(tl,c3_1,0.80);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,n4_3,t4_3,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:121});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:217});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:313});inn(tl,a4_2,1.85);inn(tl,n4_3,2.00,{x:170,y0:409});inn(tl,t4_3,2.30);tl.set(pk4,{x:170,y:121,autoAlpha:1},2.45);tl.to(pk4,{y:409,duration:1.40,ease:"power1.inOut"},2.45);tl.to(pk4,{autoAlpha:0,duration:.2},3.85);},
tl=>{const {tb5,r5_0,r5_1,r5_2,r5_3}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);inn(tl,r5_3,1.55);},
tl=>{const {n6_0,t6_0,a6_0,n6_1,t6_1,a6_1,n6_2,t6_2,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:100,y0:190});inn(tl,t6_0,1.00);inn(tl,a6_0,1.25);inn(tl,n6_1,1.50,{x:300,y0:190});inn(tl,t6_1,2.00);inn(tl,a6_1,2.25);inn(tl,n6_2,2.50,{x:500,y0:190});inn(tl,t6_2,3.00);inn(tl,bd6,3.45,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why do reading notes never get organised?",
"h": "Notes pile up",
"b": "<p>You read an article about espresso, then one about grinders, then one about beans.</p><p>Filing each into the right place and linking them is dull work, so it never happens.</p>",
"k": "Collecting is easy; maintaining is the part people skip."
},
{
"t": "Three parts",
"tag": "STEP 1",
"q": "What is the pattern made of?",
"h": "Raw sources, wiki, schema",
"b": "<p><b>Raw sources</b> are the original articles, never changed. The <b>wiki</b> is a folder of linked markdown pages that the model writes and edits.</p><p>The <b>schema file</b> (for example AGENTS.md) tells the model the rules: page layout, naming, what to do on each new source.</p>",
"k": "Sources stay true; the model maintains the wiki under written rules.",
"f": "Names such as AGENTS.md are conventions; the pattern does not force them."
},
{
"t": "Ingest",
"tag": "STEP 2",
"q": "What happens when a new source arrives?",
"h": "Ingest: one source, many pages",
"b": "<p>To <b>ingest</b> a source, the model reads it, then updates every page it touches: a new fact may change espresso, grinders and beans pages.</p><p>It also adds a line to the log.</p>",
"k": "One new source updates several pages, not just one."
},
{
"t": "Index and log",
"tag": "STEP 3",
"q": "How does the model find pages later?",
"h": "index.md and log.md",
"b": "<p><b>index.md</b> is a catalogue: every page with a one-line summary. The model reads it first to find the right pages.</p><p><b>log.md</b> is a timeline of what was ingested, asked and checked.</p>",
"k": "The index is the map; the log is the history."
},
{
"t": "Query",
"tag": "STEP 4",
"q": "How do I ask a question?",
"h": "Query: read the index, then the pages",
"b": "<p>For a question the model opens index.md, picks the relevant pages, reads them and answers with links to them.</p><p>A good answer can be saved as a new page, so the work is kept.</p>",
"k": "Answers come from the maintained wiki, and good ones feed back into it."
},
{
"t": "Lint",
"tag": "STEP 5",
"q": "How does the wiki stay healthy?",
"h": "Lint: regular health checks",
"b": "<p><b>Lint</b> means checking the wiki for problems and asking the model to fix them.</p><p>Typical problems are contradictions, stale claims, pages nothing links to and missing links. (Covered in Knowledge linting and freshness.)</p>",
"k": "Linting keeps a growing wiki trustworthy."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So what happened to our three articles?",
"h": "Three articles, one connected wiki",
"b": "<p>Each article was ingested into raw sources and filed across linked pages by the model.</p><p>The index shows where things are, the log shows what changed, and lint keeps it tidy.</p>",
"k": "Ingest, query, lint turn a pile into a wiki."
}
];
const LEARN=["The three parts", "How ingest works", "The two special files", "How query works", "The third operation", "The pile became a wiki"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["The raw sources, which stay as the original record", 1, "Right. Pages can be rebuilt from untouched sources."], ["The wiki pages", 0, "No. The model owns and edits the wiki pages."], ["The schema file", 0, "No. A person usually owns the schema and the model follows it."]];
