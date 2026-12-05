/* Running example sentence: Mia, the owner of Bean Street, opened a shop in Lisbon in 2019. Invented example. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const ex0=pill(svg,"Mia, the owner of Bean Street, opened a shop in Lisbon in 2019.",{fs:14,icon:"message-square",fill:"#fffaf3"});S(ex0,{x:300,y:40});
const c0_0=panel(svg,20,168,272,106,"We have","file-text",{head:"#fde68a"});
txt(c0_0,34,234,"free text",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,260,"one long string",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,308,168,272,106,"We need","network",{head:"#d9ecc6"});
txt(c0_1,322,234,"named things",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,260,"links between them",{fs:13,fill:TXT,wt:500});
E0.push(ex0,c0_0,c0_1);
Object.assign(W,{ex0,c0_0,c0_1});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,222,"Entities found","tag",{head:"#dbe7ff"});
txt(tb1,34,202,"Text",{fs:12,fill:MUTE,wt:600});
txt(tb1,300,202,"Type",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
txt(r1_0,34,242,"Mia",{fs:13,fill:TXT,wt:700});
txt(r1_0,300,242,"Person",{fs:13,fill:TXT,wt:500});
const r1_1=mk("g",{},svg);
txt(r1_1,34,276,"Bean Street",{fs:13,fill:TXT,wt:700});
txt(r1_1,300,276,"Organisation",{fs:13,fill:TXT,wt:500});
const r1_2=mk("g",{},svg);
txt(r1_2,34,310,"Lisbon",{fs:13,fill:TXT,wt:700});
txt(r1_2,300,310,"Place",{fs:13,fill:TXT,wt:500});
const r1_3=mk("g",{},svg);
txt(r1_3,34,344,"2019",{fs:13,fill:TXT,wt:700});
txt(r1_3,300,344,"Date",{fs:13,fill:TXT,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2,r1_3);
Object.assign(W,{tb1,r1_0,r1_1,r1_2,r1_3});
const E2=[];W.s2=E2;
const g2_m=pill(svg,"Mia",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g2_m,{x:90,y:240});
const g2_b=pill(svg,"Bean Street",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"database"});S(g2_b,{x:300,y:240});
const g2_l=pill(svg,"Lisbon",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"map"});S(g2_l,{x:300,y:400});
const g2_y=pill(svg,"2019",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"clock"});S(g2_y,{x:500,y:240});
(()=>{const A=g2_m,B=g2_b;const dx=210,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,90+dx*ta,240+dy*ta,300-dx*tb,240-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:195.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,195.0,244.0,"owns",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_b,B=g2_l;const dx=0,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,240+dy*ta,300-dx*tb,400-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=10*7.2+10;mk("rect",{x:300.0-lw/2,y:320.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,300.0,324.0,"located in",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();
(()=>{const A=g2_b,B=g2_y;const dx=200,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,240+dy*ta,500-dx*tb,240-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=9*7.2+10;mk("rect",{x:400.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,400.0,244.0,"opened in",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_2=[l,lg];})();

E2.push(g2_m,g2_b,g2_l,g2_y);
Object.assign(W,{g2_m,g2_b,g2_l,g2_y});
const E3=[];W.s3=E3;
const c3_0=panel(svg,20,140,272,132,"Trained tagger","settings",{head:"#dbe7ff"});
txt(c3_0,34,206,"fixed entity types",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,232,"fast and cheap",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,258,"needs retraining",{fs:13,fill:BAD,wt:600});
const c3_1=panel(svg,308,140,272,132,"LLM prompt","brain",{head:"#d9ecc6"});
txt(c3_1,322,206,"any types you name",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,232,"easy to change",{fs:13,fill:GOOD,wt:600});
txt(c3_1,322,258,"can invent links",{fs:13,fill:BAD,wt:600});
E3.push(c3_0,c3_1);
Object.assign(W,{c3_0,c3_1});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Text chunk",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n4_0,{x:170,y:121});
const a4_0=arrow(svg,170,138,170,200);
const n4_1=pill(svg,"Prompt + schema",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"message-square"});S(n4_1,{x:170,y:217});
const a4_1=arrow(svg,170,234,170,296);
const t4_1=mk("g",{},svg);
txt(t4_1,330,221,"allowed types listed",{fs:13,fill:MUTE});
const n4_2=pill(svg,"LLM returns triples",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n4_2,{x:170,y:313});
const a4_2=arrow(svg,170,330,170,392);
const t4_2=mk("g",{},svg);
txt(t4_2,330,317,"each with an evidence quote",{fs:13,fill:MUTE});
const n4_3=pill(svg,"Validate and merge",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n4_3,{x:170,y:409});
const t4_3=mk("g",{},svg);
txt(t4_3,330,413,"same entity, one node",{fs:13,fill:MUTE});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3,t4_3);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3,t4_3,pk4});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,188,"Problem and fix","shield-check",{head:"#dbe7ff"});
txt(tb5,34,202,"Problem",{fs:12,fill:MUTE,wt:600});
txt(tb5,300,202,"Fix",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"Same thing, 3 names",{fs:13,fill:TXT,wt:700});
txt(r5_0,300,242,"merge into one entity",{fs:13,fill:TXT,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"Invented link",{fs:13,fill:TXT,wt:700});
txt(r5_1,300,276,"require evidence quote",{fs:13,fill:TXT,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"Type not allowed",{fs:13,fill:TXT,wt:700});
txt(r5_2,300,310,"reject by schema",{fs:13,fill:TXT,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2);
Object.assign(W,{tb5,r5_0,r5_1,r5_2});
const E6=[];W.s6=E6;
const tb6=panel(svg,20,140,560,188,"Triples from the sentence","table-2",{head:"#dbe7ff"});
txt(tb6,34,202,"Subject",{fs:12,fill:MUTE,wt:600});
txt(tb6,194,202,"Relation",{fs:12,fill:MUTE,wt:600});
txt(tb6,366,202,"Object",{fs:12,fill:MUTE,wt:600});
const r6_0=mk("g",{},svg);
txt(r6_0,34,242,"Mia",{fs:13,fill:TXT,wt:700});
txt(r6_0,194,242,"owns",{fs:13,fill:TXT,wt:500});
txt(r6_0,366,242,"Bean Street",{fs:13,fill:TXT,wt:500});
const r6_1=mk("g",{},svg);
txt(r6_1,34,276,"Bean Street",{fs:13,fill:TXT,wt:700});
txt(r6_1,194,276,"located in",{fs:13,fill:TXT,wt:500});
txt(r6_1,366,276,"Lisbon",{fs:13,fill:TXT,wt:500});
const r6_2=mk("g",{},svg);
txt(r6_2,34,310,"Bean Street",{fs:13,fill:TXT,wt:700});
txt(r6_2,194,310,"opened in",{fs:13,fill:TXT,wt:500});
txt(r6_2,366,310,"2019",{fs:13,fill:TXT,wt:500});
const bd6=pill(svg,"Text to triples",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(tb6,r6_0,r6_1,r6_2,bd6);
Object.assign(W,{tb6,r6_0,r6_1,r6_2,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {ex0,c0_0,c0_1}=W;inn(tl,ex0,.3,{x:300,y0:40});inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);},
tl=>{const {tb1,r1_0,r1_1,r1_2,r1_3}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);inn(tl,r1_3,1.55);},
tl=>{const {g2_m,g2_b,g2_l,g2_y}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_m,0.50,{x:90,y0:240});at_=0;inn(tl,g2_b,0.71,{x:300,y0:240});at_=0;inn(tl,g2_l,0.92,{x:300,y0:400});at_=0;inn(tl,g2_y,1.13,{x:500,y0:240});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg2_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {c3_0,c3_1}=W;out(tl,[...W.s2],0,.35);inn(tl,c3_0,0.50);inn(tl,c3_1,0.80);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,a4_2,t4_2,n4_3,t4_3,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:121});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:217});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:313});inn(tl,a4_2,1.85);inn(tl,t4_2,2.00);inn(tl,n4_3,2.15,{x:170,y0:409});inn(tl,t4_3,2.45);tl.set(pk4,{x:170,y:121,autoAlpha:1},2.60);tl.to(pk4,{y:409,duration:1.40,ease:"power1.inOut"},2.60);tl.to(pk4,{autoAlpha:0,duration:.2},4.00);},
tl=>{const {tb5,r5_0,r5_1,r5_2}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);},
tl=>{const {tb6,r6_0,r6_1,r6_2,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,tb6,0.50);inn(tl,r6_0,0.65);inn(tl,r6_1,0.95);inn(tl,r6_2,1.25);inn(tl,bd6,1.75,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "How does text become graph data?",
"h": "A sentence is not a graph",
"b": "<p>Our sentence: <b>Mia, the owner of Bean Street, opened a shop in Lisbon in 2019.</b></p><p>A graph needs separate things and links, but this is just a string of words.</p>",
"k": "The graph needs structure the text does not state outright."
},
{
"t": "Entities",
"tag": "STEP 1",
"q": "What are the things?",
"h": "Find the named entities",
"b": "<p>A <b>named entity</b> is a specific person, place, organisation or date mentioned in the text, with a type.</p><p>Here: Mia is a Person, Bean Street an Organisation, Lisbon a Place, 2019 a Date.</p>",
"k": "Step one: find the things and label their type."
},
{
"t": "Relations",
"tag": "STEP 2",
"q": "How are they linked?",
"h": "Find the relations",
"b": "<p>A <b>relation</b> links two entities. The text says Mia owns Bean Street and the shop is in Lisbon.</p><p>Each relation is a triple like Mia, owns, Bean Street.</p>",
"k": "Step two: connect the entities."
},
{
"t": "Methods",
"tag": "STEP 3",
"q": "Who does the extracting?",
"h": "Tagger or LLM",
"b": "<p>Older taggers are trained models with a fixed list of types: fast and narrow. An LLM can follow a prompt, so new types need only new instructions.</p><p>The cost is that an LLM can be wrong in new ways.</p>",
"k": "Fixed taggers are rigid and cheap; LLMs are flexible and need checks."
},
{
"t": "LLM flow",
"tag": "STEP 4",
"q": "How is an LLM used here?",
"h": "LLM-based extraction",
"b": "<p>Give the model the text and a <b>schema</b>: the allowed entity and relation types. Ask for triples with the sentence that supports each.</p><p>Then a program validates the answer against the schema.</p>",
"k": "Prompt with a schema, get triples, validate.",
"f": "A simplified pipeline; real ones also chunk long documents."
},
{
"t": "Checks",
"tag": "STEP 5",
"q": "What can still go wrong?",
"h": "Typical problems and fixes",
"b": "<p>The shop may be called Bean Street, the shop and the cafe: one entity with three names. The model may also add a link the text never states.</p><p>Merge names, and keep only triples with supporting text.</p>",
"k": "Always check names, types and evidence."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What did we get from the sentence?",
"h": "Three triples",
"b": "<p>Our sentence became entities with types and triples with evidence.</p><p>Now it can join a knowledge graph.</p>",
"k": "Extraction turns text into structured facts."
}
];
const LEARN=["Named entities", "Relations", "Two ways to extract", "The extraction pipeline", "Problems and fixes", "The sentence as triples"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["So a person can check that the link really appears in the text", 1, "Right. Evidence catches invented relations."], ["So the triple is shorter", 0, "No. The quote makes it longer; it adds proof."], ["So the model runs faster", 0, "No. Evidence is for checking, not speed."]];
