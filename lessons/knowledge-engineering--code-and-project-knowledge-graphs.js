/* Running example: who calls the function parse_order in a codebase. Names are invented. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,256,"Search for parse_order (example hits)","search",{head:"#dbe7ff"});
txt(tb0,34,202,"File",{fs:12,fill:MUTE,wt:600});
txt(tb0,276,202,"Line kind",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"checkout.py",{fs:13,fill:TXT,wt:700});
txt(r0_0,276,242,"real call",{fs:13,fill:GOOD,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"api.py",{fs:13,fill:TXT,wt:700});
txt(r0_1,276,276,"real call",{fs:13,fill:GOOD,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"notes.md",{fs:13,fill:TXT,wt:700});
txt(r0_2,276,310,"mention in a comment",{fs:13,fill:BAD,wt:500});
const r0_3=mk("g",{},svg);
txt(r0_3,34,344,"orders.py",{fs:13,fill:TXT,wt:700});
txt(r0_3,276,344,"the definition",{fs:13,fill:BAD,wt:500});
const r0_4=mk("g",{},svg);
txt(r0_4,34,378,"tests.py",{fs:13,fill:TXT,wt:700});
txt(r0_4,276,378,"text inside a string",{fs:13,fill:BAD,wt:500});
E0.push(tb0,r0_0,r0_1,r0_2,r0_3,r0_4);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,r0_3,r0_4});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Source file",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"code"});S(n1_0,{x:170,y:121});
const a1_0=arrow(svg,170,138,170,200);
const n1_1=pill(svg,"Parser",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"settings"});S(n1_1,{x:170,y:217});
const a1_1=arrow(svg,170,234,170,296);
const t1_1=mk("g",{},svg);
txt(t1_1,330,221,"follows the grammar",{fs:13,fill:MUTE});
const n1_2=pill(svg,"Syntax tree",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"network"});S(n1_2,{x:170,y:313});
const a1_2=arrow(svg,170,330,170,392);
const t1_2=mk("g",{},svg);
txt(t1_2,330,317,"functions, classes, calls",{fs:13,fill:MUTE});
const n1_3=pill(svg,"Graph facts",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"database"});S(n1_3,{x:170,y:409});
const t1_3=mk("g",{},svg);
txt(t1_3,330,413,"A calls B; A defined in F",{fs:13,fill:MUTE});
const pk1=dot(svg);
E1.push(n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3);
E1.push(pk1);
Object.assign(W,{n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3,pk1});
const E2=[];W.s2=E2;
const g2_c=pill(svg,"checkout()",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"code"});S(g2_c,{x:110,y:200});
const g2_a=pill(svg,"api_handler()",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"code"});S(g2_a,{x:110,y:360});
const g2_p=pill(svg,"parse_order()",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"code"});S(g2_p,{x:360,y:280});
const g2_f=pill(svg,"orders.py",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"file-text"});S(g2_f,{x:480,y:420});
(()=>{const A=g2_c,B=g2_p;const dx=250,dy=80;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,200+dy*ta,360-dx*tb,280-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:235.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,235.0,244.0,"calls",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_a,B=g2_p;const dx=250,dy=-80;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,360+dy*ta,360-dx*tb,280-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:235.0-lw/2,y:320.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,235.0,324.0,"calls",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();
(()=>{const A=g2_p,B=g2_f;const dx=120,dy=140;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,360+dx*ta,280+dy*ta,480-dx*tb,420-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=10*7.2+10;mk("rect",{x:440.0-lw/2,y:350.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,440.0,354.0,"defined in",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_2=[l,lg];})();

E2.push(g2_c,g2_a,g2_p,g2_f);
Object.assign(W,{g2_c,g2_a,g2_p,g2_f});
const E3=[];W.s3=E3;
const c3_0=panel(svg,20,140,272,132,"Code","code",{head:"#d9ecc6"});
txt(c3_0,34,206,"parsed by grammar",{fs:13,fill:GOOD,wt:600});
txt(c3_0,34,232,"exact links",{fs:13,fill:GOOD,wt:600});
txt(c3_0,34,258,"rebuild on change",{fs:13,fill:GOOD,wt:600});
const c3_1=panel(svg,308,140,272,132,"Docs, images","file-text",{head:"#fde68a"});
txt(c3_1,322,206,"read by an LLM",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,232,"links can be wrong",{fs:13,fill:BAD,wt:600});
txt(c3_1,322,258,"mark as less certain",{fs:13,fill:TXT,wt:500});
E3.push(c3_0,c3_1);
Object.assign(W,{c3_0,c3_1});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Callers of parse_order",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square"});S(n4_0,{x:170,y:156});
const a4_0=arrow(svg,170,173,170,235);
const n4_1=pill(svg,"Graph query",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"database"});S(n4_1,{x:170,y:252});
const a4_1=arrow(svg,170,269,170,331);
const t4_1=mk("g",{},svg);
txt(t4_1,330,256,"follow calls edges backwards",{fs:13,fill:MUTE});
const n4_2=pill(svg,"checkout(), api_handler()",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n4_2,{x:170,y:348});
const t4_2=mk("g",{},svg);
txt(t4_2,330,352,"two exact results",{fs:13,fill:MUTE});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,188,"Which tool","scale",{head:"#dbe7ff"});
txt(tb5,34,202,"Question",{fs:12,fill:MUTE,wt:600});
txt(tb5,280,202,"grep",{fs:12,fill:MUTE,wt:600});
txt(tb5,423,202,"graph",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"Who calls a function",{fs:13,fill:TXT,wt:700});
txt(r5_0,280,242,"noisy",{fs:13,fill:TXT,wt:500});
txt(r5_0,423,242,"exact",{fs:13,fill:GOOD,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"Callers of callers",{fs:13,fill:TXT,wt:700});
txt(r5_1,280,276,"manual",{fs:13,fill:TXT,wt:500});
txt(r5_1,423,276,"one query",{fs:13,fill:GOOD,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"Find an error message",{fs:13,fill:TXT,wt:700});
txt(r5_2,280,310,"good",{fs:13,fill:GOOD,wt:500});
txt(r5_2,423,310,"weak",{fs:13,fill:TXT,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2);
Object.assign(W,{tb5,r5_0,r5_1,r5_2});
const E6=[];W.s6=E6;
const g6_c=pill(svg,"checkout()",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(g6_c,{x:110,y:200});
const g6_a=pill(svg,"api_handler()",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(g6_a,{x:110,y:360});
const g6_p=pill(svg,"parse_order()",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"code"});S(g6_p,{x:380,y:280});
(()=>{const A=g6_c,B=g6_p;const dx=270,dy=80;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,200+dy*ta,380-dx*tb,280-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:245.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,245.0,244.0,"calls",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_0=[l,lg];})();
(()=>{const A=g6_a,B=g6_p;const dx=270,dy=-80;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,110+dx*ta,360+dy*ta,380-dx*tb,280-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:245.0-lw/2,y:320.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,245.0,324.0,"calls",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_1=[l,lg];})();

const bd6=pill(svg,"Two exact callers",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(g6_c,g6_a,g6_p,bd6);
Object.assign(W,{g6_c,g6_a,g6_p,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,r0_3,r0_4}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,r0_3,1.55);inn(tl,r0_4,1.85);},
tl=>{const {n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,a1_2,t1_2,n1_3,t1_3,pk1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:170,y0:121});inn(tl,a1_0,0.80);inn(tl,n1_1,0.95,{x:170,y0:217});inn(tl,a1_1,1.25);inn(tl,t1_1,1.40);inn(tl,n1_2,1.55,{x:170,y0:313});inn(tl,a1_2,1.85);inn(tl,t1_2,2.00);inn(tl,n1_3,2.15,{x:170,y0:409});inn(tl,t1_3,2.45);tl.set(pk1,{x:170,y:121,autoAlpha:1},2.60);tl.to(pk1,{y:409,duration:1.40,ease:"power1.inOut"},2.60);tl.to(pk1,{autoAlpha:0,duration:.2},4.00);},
tl=>{const {g2_c,g2_a,g2_p,g2_f}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_c,0.50,{x:110,y0:200});at_=0;inn(tl,g2_a,0.71,{x:110,y0:360});at_=0;inn(tl,g2_p,0.92,{x:360,y0:280});at_=0;inn(tl,g2_f,1.13,{x:480,y0:420});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg2_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {c3_0,c3_1}=W;out(tl,[...W.s2],0,.35);inn(tl,c3_0,0.50);inn(tl,c3_1,0.80);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:156});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:252});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:348});inn(tl,t4_2,1.85);tl.set(pk4,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk4,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk4,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {tb5,r5_0,r5_1,r5_2}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);},
tl=>{const {g6_c,g6_a,g6_p,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,g6_c,0.50,{x:110,y0:200});at_=0;inn(tl,g6_a,0.71,{x:110,y0:360});at_=0;inn(tl,g6_p,0.92,{x:380,y0:280});at_=0;tl.to(W.eg6_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg6_1,{autoAlpha:1,duration:.5},1.63);inn(tl,bd6,1.93,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is searching text not enough?",
"h": "grep finds words, not meaning",
"b": "<p>We ask: <b>who calls parse_order()?</b> Searching the text for parse_order returns every line that contains the word.</p><p>Comments, strings and the definition itself are mixed in with real calls.</p>",
"k": "Text search cannot tell a call from a mention."
},
{
"t": "Syntax tree",
"tag": "STEP 1",
"q": "How can we get exact structure?",
"h": "Parse the code",
"b": "<p>A <b>parser</b> reads source code by the language rules and builds a <b>syntax tree</b>: functions, classes and calls as nodes.</p><p>A parser such as tree-sitter needs no guessing: a call is a call.</p>",
"k": "For code, structure can be extracted exactly."
},
{
"t": "Graph",
"tag": "STEP 2",
"q": "What does the graph look like?",
"h": "Functions as nodes, calls as edges",
"b": "<p>Each function is a node. Each call is an edge, and each definition links a function to its file.</p><p>Our two real callers are now clearly linked.</p>",
"k": "The graph holds exactly the links we care about."
},
{
"t": "Docs and media",
"tag": "STEP 3",
"q": "What about docs and diagrams?",
"h": "Docs and media need an LLM",
"b": "<p>Documentation, design notes and images have no grammar. An LLM extracts the entities and links from them (see Entity and relation extraction).</p><p>Those links can be wrong, so mark them as less certain than parsed ones.</p>",
"k": "Exact for code, probabilistic for everything else."
},
{
"t": "Query",
"tag": "STEP 4",
"q": "How does the agent use it?",
"h": "Query, do not grep",
"b": "<p>The agent asks the graph for callers of parse_order and gets two answers.</p><p>It opens only those two files instead of reading everything.</p>",
"k": "The agent reads less and finds more."
},
{
"t": "Compare",
"tag": "STEP 5",
"q": "What do we gain over grep?",
"h": "Search versus graph",
"b": "<p>For a refactor, the graph also shows what else would break: callers of the callers.</p><p>grep stays useful for plain text, such as error messages.</p>",
"k": "Use the graph for structure and grep for text."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So who calls parse_order()?",
"h": "checkout() and api_handler()",
"b": "<p>The graph answered with exactly two callers, with no comments or strings.</p><p>Next the agent can read those two files and plan its change.</p>",
"k": "Parse code, extract the rest, query the graph.",
"f": "The graph is only as fresh as its last build."
}
];
const LEARN=["Syntax-tree extraction", "The code graph", "Docs and media", "Querying the graph", "Search versus graph", "The question answered"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["A parser follows the language grammar, so definitions and calls are exact", 1, "Right. A parser does not guess."], ["A parser is smarter than an LLM", 0, "No. It is simply exact for syntax, not smarter."], ["LLMs cannot read code", 0, "No. They can; they are just less exact for structure."]];
