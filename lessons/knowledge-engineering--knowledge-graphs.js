/* Running example: Ada works at Acme, Acme makes espresso machines, Ben reports to Ada. Invented people and company. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,176,106,"Sentence 1","file-text",{head:"#fde68a"});
txt(c0_0,34,206,"Ada works at",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,232,"Acme.",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,212,140,176,106,"Sentence 2","file-text",{head:"#fde68a"});
txt(c0_1,226,206,"Acme makes",{fs:13,fill:TXT,wt:500});
txt(c0_1,226,232,"espresso machines.",{fs:13,fill:TXT,wt:500});
const c0_2=panel(svg,404,140,176,106,"Sentence 3","file-text",{head:"#fde68a"});
txt(c0_2,418,206,"Ben reports",{fs:13,fill:TXT,wt:500});
txt(c0_2,418,232,"to Ada.",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"Keyword search finds sentences, but does not join them.",{fs:13,fill:MUTE,a:"middle"});
E0.push(c0_0,c0_1,c0_2,nt0_0);
Object.assign(W,{c0_0,c0_1,c0_2,nt0_0});
const E1=[];W.s1=E1;
const g1_ada=pill(svg,"Ada",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g1_ada,{x:110,y:170});
const g1_acme=pill(svg,"Acme",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"database"});S(g1_acme,{x:330,y:170});
const g1_ben=pill(svg,"Ben",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g1_ben,{x:110,y:330});
const g1_m=pill(svg,"Espresso machines",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"package"});S(g1_m,{x:430,y:330});

const nt1_0=txt(svg,300,512,"Each entity is one node, drawn once.",{fs:13,fill:MUTE,a:"middle"});
E1.push(g1_ada,g1_acme,g1_ben,g1_m,nt1_0);
Object.assign(W,{g1_ada,g1_acme,g1_ben,g1_m,nt1_0});
const E2=[];W.s2=E2;
const g2_ada=pill(svg,"Ada",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g2_ada,{x:110,y:170});
const g2_acme=pill(svg,"Acme",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"database"});S(g2_acme,{x:330,y:170});
const g2_ben=pill(svg,"Ben",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g2_ben,{x:110,y:330});
const g2_m=pill(svg,"Espresso machines",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"package"});S(g2_m,{x:430,y:330});
(()=>{const A=g2_ada,B=g2_acme;const dx=220,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,170+dy*ta,330-dx*tb,170-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=8*7.2+10;mk("rect",{x:220.0-lw/2,y:170.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,174.0,"works at",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_acme,B=g2_m;const dx=100,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,330+dx*ta,170+dy*ta,430-dx*tb,330-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:380.0-lw/2,y:250.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,380.0,254.0,"makes",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();
(()=>{const A=g2_ben,B=g2_ada;const dx=0,dy=-160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,330+dy*ta,110-dx*tb,170-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=10*7.2+10;mk("rect",{x:110.0-lw/2,y:250.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,110.0,254.0,"reports to",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_2=[l,lg];})();

E2.push(g2_ada,g2_acme,g2_ben,g2_m);
Object.assign(W,{g2_ada,g2_acme,g2_ben,g2_m});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,188,"Three triples","table-2",{head:"#dbe7ff"});
txt(tb3,34,202,"Subject",{fs:12,fill:MUTE,wt:600});
txt(tb3,186,202,"Relation",{fs:12,fill:MUTE,wt:600});
txt(tb3,338,202,"Object",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"Ada",{fs:13,fill:TXT,wt:700});
txt(r3_0,186,242,"works at",{fs:13,fill:TXT,wt:500});
txt(r3_0,338,242,"Acme",{fs:13,fill:TXT,wt:500});
const r3_1=mk("g",{},svg);
txt(r3_1,34,276,"Acme",{fs:13,fill:TXT,wt:700});
txt(r3_1,186,276,"makes",{fs:13,fill:TXT,wt:500});
txt(r3_1,338,276,"espresso machines",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
txt(r3_2,34,310,"Ben",{fs:13,fill:TXT,wt:700});
txt(r3_2,186,310,"reports to",{fs:13,fill:TXT,wt:500});
txt(r3_2,338,310,"Ada",{fs:13,fill:TXT,wt:500});
const nt3_0=txt(svg,300,512,"Same facts as the sentences, now with a fixed shape.",{fs:13,fill:MUTE,a:"middle"});
E3.push(tb3,r3_0,r3_1,r3_2,nt3_0);
Object.assign(W,{tb3,r3_0,r3_1,r3_2,nt3_0});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Espresso machines",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"package"});S(n4_0,{x:170,y:156});
const a4_0=arrow(svg,170,173,170,235);
const t4_0=mk("g",{},svg);
txt(t4_0,330,160,"start here",{fs:13,fill:MUTE});
const n4_1=pill(svg,"Acme",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"database"});S(n4_1,{x:170,y:252});
const a4_1=arrow(svg,170,269,170,331);
const t4_1=mk("g",{},svg);
txt(t4_1,330,256,"who makes them",{fs:13,fill:MUTE});
const n4_2=pill(svg,"Ada",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"user"});S(n4_2,{x:170,y:348});
const t4_2=mk("g",{},svg);
txt(t4_2,330,352,"who works there",{fs:13,fill:MUTE});
const pk4=dot(svg);
E4.push(n4_0,a4_0,t4_0,n4_1,a4_1,t4_1,n4_2,t4_2);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,t4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"Text search","search",{head:"#dbe7ff"});
txt(c5_0,34,206,"finds passages",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,232,"no build step",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,258,"does not join facts",{fs:13,fill:BAD,wt:600});
const c5_1=panel(svg,308,140,272,132,"Graph query","network",{head:"#d9ecc6"});
txt(c5_1,322,206,"follows links",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,232,"joins facts",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,258,"must be built and kept",{fs:13,fill:BAD,wt:600});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const g6_ada=pill(svg,"Ada",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(g6_ada,{x:110,y:170});
const g6_acme=pill(svg,"Acme",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"database"});S(g6_acme,{x:330,y:170});
const g6_m=pill(svg,"Espresso machines",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"package"});S(g6_m,{x:430,y:330});
(()=>{const A=g6_ada,B=g6_acme;const dx=220,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,170+dy*ta,330-dx*tb,170-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=8*7.2+10;mk("rect",{x:220.0-lw/2,y:170.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,174.0,"works at",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_0=[l,lg];})();
(()=>{const A=g6_acme,B=g6_m;const dx=100,dy=160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,330+dx*ta,170+dy*ta,430-dx*tb,330-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:380.0-lw/2,y:250.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,380.0,254.0,"makes",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_1=[l,lg];})();

const bd6=pill(svg,"Answer: Ada",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(g6_ada,g6_acme,g6_m,bd6);
Object.assign(W,{g6_ada,g6_acme,g6_m,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1,c0_2,nt0_0}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);inn(tl,c0_2,1.10);inn(tl,nt0_0,1.60);},
tl=>{const {g1_ada,g1_acme,g1_ben,g1_m,nt1_0}=W;out(tl,[...W.s0],0,.35);inn(tl,g1_ada,0.50,{x:110,y0:170});at_=0;inn(tl,g1_acme,0.71,{x:330,y0:170});at_=0;inn(tl,g1_ben,0.92,{x:110,y0:330});at_=0;inn(tl,g1_m,1.13,{x:430,y0:330});at_=0;inn(tl,nt1_0,1.54);},
tl=>{const {g2_ada,g2_acme,g2_ben,g2_m}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_ada,0.50,{x:110,y0:170});at_=0;inn(tl,g2_acme,0.71,{x:330,y0:170});at_=0;inn(tl,g2_ben,0.92,{x:110,y0:330});at_=0;inn(tl,g2_m,1.13,{x:430,y0:330});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg2_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {tb3,r3_0,r3_1,r3_2,nt3_0}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);inn(tl,nt3_0,1.75);},
tl=>{const {n4_0,a4_0,t4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:156});inn(tl,a4_0,0.80);inn(tl,t4_0,0.95);inn(tl,n4_1,1.10,{x:170,y0:252});inn(tl,a4_1,1.40);inn(tl,t4_1,1.55);inn(tl,n4_2,1.70,{x:170,y0:348});inn(tl,t4_2,2.00);tl.set(pk4,{x:170,y:156,autoAlpha:1},2.15);tl.to(pk4,{y:348,duration:1.05,ease:"power1.inOut"},2.15);tl.to(pk4,{autoAlpha:0,duration:.2},3.20);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {g6_ada,g6_acme,g6_m,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,g6_ada,0.50,{x:110,y0:170});at_=0;inn(tl,g6_acme,0.71,{x:330,y0:170});at_=0;inn(tl,g6_m,0.92,{x:430,y0:330});at_=0;tl.to(W.eg6_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg6_1,{autoAlpha:1,duration:.5},1.63);inn(tl,bd6,1.93,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is plain text not enough?",
"h": "Facts hidden in sentences",
"b": "<p>Three sentences: Ada works at Acme. Acme makes espresso machines. Ben reports to Ada.</p><p>The question <b>Who works at a company that makes espresso machines?</b> needs two sentences at once.</p>",
"k": "A question can need several facts joined together."
},
{
"t": "Entities",
"tag": "STEP 1",
"q": "What are the things in the text?",
"h": "Entities",
"b": "<p>An <b>entity</b> is a named thing: a person, company or product.</p><p>Our text has four: Ada, Acme, Ben and espresso machines.</p>",
"k": "Entities are the nouns of the graph."
},
{
"t": "Relationships",
"tag": "STEP 2",
"q": "How do the things connect?",
"h": "Relationships",
"b": "<p>A <b>relationship</b> is a named link between two entities, with a direction.</p><p>Ada works at Acme. Acme makes espresso machines. Ben reports to Ada.</p>",
"k": "Relationships are the verbs; they turn a list into a graph."
},
{
"t": "Triples",
"tag": "STEP 3",
"q": "How is a fact written down?",
"h": "Triples",
"b": "<p>Each fact is a <b>triple</b>: subject, relation, object. The graph is just a list of triples.</p><p>Because every fact has the same three parts, a program can store and search them.</p>",
"k": "A knowledge graph is a set of triples."
},
{
"t": "Query",
"tag": "STEP 4",
"q": "How do we answer our question?",
"h": "Follow the links",
"b": "<p>A graph query starts at espresso machines, follows <b>makes</b> backwards to Acme, then follows <b>works at</b> backwards to a person.</p><p>Joining facts is just walking the links.</p>",
"k": "Answers come from walking the graph."
},
{
"t": "Compare",
"tag": "STEP 5",
"q": "When is a graph better than text search?",
"h": "Text search or graph",
"b": "<p>Text search is good for finding a passage. A graph is good for joining facts and counting links.</p><p>A graph costs effort to build and keep correct.</p>",
"k": "Use a graph when relationships carry the answer."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "Who works at an espresso machine maker?",
"h": "Ada",
"b": "<p>The query walked two links and returned <b>Ada</b>.</p><p>No single sentence said that; the graph joined three facts.</p>",
"k": "Triples plus links turn text into answers you can follow."
}
];
const LEARN=["Entities", "Relationships", "Triples", "A graph query", "Text search versus graph", "The question answered"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Subject, relation and object", 1, "Right. For example Ada, works at, Acme."], ["Key, value and index", 0, "No. That describes a key-value store."], ["Question, answer and source", 0, "No. A triple is one fact, not a Q and A."]];
