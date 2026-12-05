/* Running example: finding the refund deadline in a very long report. The report size is an invented example. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const bx0=mk("g",{},svg);box(bx0,20,140,560,158);txt(bx0,40,168,"Size in units (example, not tokens)",{fs:12,fill:MUTE,wt:600});
const bars0=[];
const br0_0=mk("g",{},svg);txt(br0_0,40,211,"Context window",{fs:13.5,wt:700});mk("rect",{x:215,y:197,width:260,height:18,rx:5,fill:"#e8dfd2"},br0_0);const bf0_0=mk("rect",{x:215,y:197,width:0,height:18,rx:5,fill:"#1d4ed8"},br0_0);const bt0_0=txt(br0_0,560,211,"0",{fs:14,wt:700,a:"end"});bars0.push({f:bf0_0,t:bt0_0,v:100,m:1000,u:""});
const br0_1=mk("g",{},svg);txt(br0_1,40,265,"Our report",{fs:13.5,wt:700});mk("rect",{x:215,y:251,width:260,height:18,rx:5,fill:"#e8dfd2"},br0_1);const bf0_1=mk("rect",{x:215,y:251,width:0,height:18,rx:5,fill:"#b4561c"},br0_1);const bt0_1=txt(br0_1,560,265,"0",{fs:14,wt:700,a:"end"});bars0.push({f:bf0_1,t:bt0_1,v:1000,m:1000,u:""});
const nt0_0=txt(svg,300,512,"The report is about ten times the window in this example.",{fs:13,fill:MUTE,a:"middle"});
E0.push(bx0,br0_0,br0_1,nt0_0);
Object.assign(W,{bx0,br0_0,br0_1,nt0_0,bars0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Long report",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n1_0,{x:170,y:156});
const a1_0=arrow(svg,170,173,170,235);
const t1_0=mk("g",{},svg);
txt(t1_0,330,160,"stored in a variable",{fs:13,fill:MUTE});
const n1_1=pill(svg,"Model sees its length",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n1_1,{x:170,y:252});
const a1_1=arrow(svg,170,269,170,331);
const t1_1=mk("g",{},svg);
txt(t1_1,330,256,"not the text itself",{fs:13,fill:MUTE});
const n1_2=pill(svg,"Writes code to inspect",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"code"});S(n1_2,{x:170,y:348});
const t1_2=mk("g",{},svg);
txt(t1_2,330,352,"runs in a sandbox",{fs:13,fill:MUTE});
const pk1=dot(svg);
E1.push(n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,t1_2);
E1.push(pk1);
Object.assign(W,{n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1});
const E2=[];W.s2=E2;
const tb2=panel(svg,20,140,560,188,"Code the model might write (illustrative)","code",{head:"#dbe7ff"});
txt(tb2,34,202,"Idea",{fs:12,fill:MUTE,wt:600});
txt(tb2,276,202,"What it does",{fs:12,fill:MUTE,wt:600});
const r2_0=mk("g",{},svg);
txt(r2_0,34,242,"print the first part",{fs:13,fill:TXT,wt:700});
txt(r2_0,276,242,"see how it starts",{fs:13,fill:TXT,wt:500});
const r2_1=mk("g",{},svg);
txt(r2_1,34,276,"split by section",{fs:13,fill:TXT,wt:700});
txt(r2_1,276,276,"get a list of parts",{fs:13,fill:TXT,wt:500});
const r2_2=mk("g",{},svg);
txt(r2_2,34,310,"search for refund",{fs:13,fill:TXT,wt:700});
txt(r2_2,276,310,"find matching spots",{fs:13,fill:TXT,wt:500});
E2.push(tb2,r2_0,r2_1,r2_2);
Object.assign(W,{tb2,r2_0,r2_1,r2_2});
const E3=[];W.s3=E3;
const g3_r=pill(svg,"Main model",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(g3_r,{x:300,y:150});
const g3_a=pill(svg,"Sub-call: part 1",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"brain"});S(g3_a,{x:110,y:330});
const g3_b=pill(svg,"Sub-call: part 2",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"brain"});S(g3_b,{x:300,y:420});
const g3_c=pill(svg,"Sub-call: part 3",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"brain"});S(g3_c,{x:490,y:330});
(()=>{const A=g3_r,B=g3_a;const dx=-190,dy=180;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,150+dy*ta,110-dx*tb,330-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:205.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,205.0,244.0,"reads",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_0=[l,lg];})();
(()=>{const A=g3_r,B=g3_b;const dx=0,dy=270;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,150+dy*ta,300-dx*tb,420-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:300.0-lw/2,y:285.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,300.0,289.0,"reads",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_1=[l,lg];})();
(()=>{const A=g3_r,B=g3_c;const dx=190,dy=180;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,150+dy*ta,490-dx*tb,330-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:395.0-lw/2,y:240.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,395.0,244.0,"reads",{fs:12,a:"middle",fill:TXT});E3.push(l);E3.push(lg);W.eg3_2=[l,lg];})();

E3.push(g3_r,g3_a,g3_b,g3_c);
Object.assign(W,{g3_r,g3_a,g3_b,g3_c});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,188,"Sub-call answers (example)","list",{head:"#dbe7ff"});
txt(tb4,34,202,"Part",{fs:12,fill:MUTE,wt:600});
txt(tb4,203,202,"Found",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
txt(r4_0,34,242,"Part 1",{fs:13,fill:TXT,wt:700});
txt(r4_0,203,242,"nothing about refunds",{fs:13,fill:TXT,wt:500});
const r4_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r4_1);
txt(r4_1,34,276,"Part 2",{fs:13,fill:TXT,wt:700});
txt(r4_1,203,276,"refund deadline: 30 days",{fs:13,fill:GOOD,wt:500});
const r4_2=mk("g",{},svg);
txt(r4_2,34,310,"Part 3",{fs:13,fill:TXT,wt:700});
txt(r4_2,203,310,"repeats the deadline",{fs:13,fill:TXT,wt:500});
E4.push(tb4,r4_0,r4_1,r4_2);
Object.assign(W,{tb4,r4_0,r4_1,r4_2});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"RAG / summary","search",{head:"#dbe7ff"});
txt(c5_0,34,206,"pieces chosen first",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,232,"summary may lose detail",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,258,"fixed before reading",{fs:13,fill:BAD,wt:600});
const c5_1=panel(svg,308,140,272,132,"Recursive LM","brain",{head:"#d9ecc6"});
txt(c5_1,322,206,"model decides what",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,232,"full text stays",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,258,"more calls, more cost",{fs:13,fill:BAD,wt:600});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Report in a variable",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Search, split, sub-calls",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"code"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"small prompts only",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Refund deadline: 30 days",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Long input, short prompts",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {bx0,br0_0,br0_1,nt0_0,bars0}=W;tl.to(bx0,{autoAlpha:1,duration:.4},.4);tl.to(br0_0,{autoAlpha:1,duration:.3},0.90);tl.to(bars0[0].f,{attr:{width:260*bars0[0].v/bars0[0].m},duration:.7,ease:"power2.out"},0.90);count(tl,bars0[0].t,0,bars0[0].v,0.90,.7,v=>Math.round(v).toLocaleString("en-US")+bars0[0].u);tl.to(br0_1,{autoAlpha:1,duration:.3},1.70);tl.to(bars0[1].f,{attr:{width:260*bars0[1].v/bars0[1].m},duration:.7,ease:"power2.out"},1.70);count(tl,bars0[1].t,0,bars0[1].v,1.70,.7,v=>Math.round(v).toLocaleString("en-US")+bars0[1].u);inn(tl,nt0_0,2.70);},
tl=>{const {n1_0,a1_0,t1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:170,y0:156});inn(tl,a1_0,0.80);inn(tl,t1_0,0.95);inn(tl,n1_1,1.10,{x:170,y0:252});inn(tl,a1_1,1.40);inn(tl,t1_1,1.55);inn(tl,n1_2,1.70,{x:170,y0:348});inn(tl,t1_2,2.00);tl.set(pk1,{x:170,y:156,autoAlpha:1},2.15);tl.to(pk1,{y:348,duration:1.05,ease:"power1.inOut"},2.15);tl.to(pk1,{autoAlpha:0,duration:.2},3.20);},
tl=>{const {tb2,r2_0,r2_1,r2_2}=W;out(tl,[...W.s1],0,.35);inn(tl,tb2,0.50);inn(tl,r2_0,0.65);inn(tl,r2_1,0.95);inn(tl,r2_2,1.25);},
tl=>{const {g3_r,g3_a,g3_b,g3_c}=W;out(tl,[...W.s2],0,.35);inn(tl,g3_r,0.50,{x:300,y0:150});at_=0;inn(tl,g3_a,0.71,{x:110,y0:330});at_=0;inn(tl,g3_b,0.92,{x:300,y0:420});at_=0;inn(tl,g3_c,1.13,{x:490,y0:330});at_=0;tl.to(W.eg3_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg3_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg3_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {tb4,r4_0,r4_1,r4_2}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);inn(tl,r4_2,1.25);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "What if the input is bigger than the window?",
"h": "Too long to fit",
"b": "<p>Our report is far longer than the model's context window (see Context window). We ask: <b>what is the refund deadline?</b></p><p>Even when text fits, very long contexts can be used unevenly.</p>",
"k": "Some inputs simply do not fit."
},
{
"t": "Environment",
"tag": "STEP 1",
"q": "Where can the input live instead?",
"h": "Input as an environment",
"b": "<p>A <b>recursive language model</b> (RLM) keeps the long input in a variable inside a code sandbox, not in its prompt.</p><p>The model sees only a small note: the variable exists and how long it is.</p>",
"k": "The prompt stays small; the input stays reachable.",
"f": "Simplified: the paper's exact setup differs in detail."
},
{
"t": "Inspect",
"tag": "STEP 2",
"q": "What does it do with code?",
"h": "Peek, split, search",
"b": "<p>The model writes short code to look at the start, split the text into sections or search for a word like refund.</p><p>Only the small outputs come back into its prompt.</p>",
"k": "Code lets the model look at parts, not the whole.",
"f": "The lines are illustrative, not the paper's exact code."
},
{
"t": "Self-calls",
"tag": "STEP 3",
"q": "How does it process each part?",
"h": "Call itself on parts",
"b": "<p>For each promising part the model makes a sub-call: a fresh model call that reads only that snippet and answers a small question.</p><p>The main model collects those answers.</p>",
"k": "Recursion: the model calls itself on smaller pieces."
},
{
"t": "Combine",
"tag": "STEP 4",
"q": "How does it get one answer?",
"h": "Combine the results",
"b": "<p>The sub-calls report back: part 1 has nothing, part 2 mentions a deadline, part 3 repeats it.</p><p>The main model combines them and writes the final answer.</p>",
"k": "Small answers are combined into the final one."
},
{
"t": "Compare",
"tag": "STEP 5",
"q": "How is this different from other approaches?",
"h": "Versus retrieval and summaries",
"b": "<p>RAG picks pieces before the model starts; a summary may drop the detail you need later.</p><p>An RLM lets the model decide what to look at as it goes. The paper reports gains over compaction and other scaffolds on its tests.</p>",
"k": "The model steers its own reading.",
"f": "Reported results are from the paper's benchmarks and models; yours may differ."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What is the refund deadline?",
"h": "30 days",
"b": "<p>The model never loaded the whole report. It searched, read three parts through sub-calls and found the deadline.</p><p>The input could grow far larger without changing the method.</p>",
"k": "Treat long input as an environment, not a prompt."
}
];
const LEARN=["Input as environment", "Inspecting with code", "Self-calls on parts", "Combining", "Compared with RAG and compaction", "The deadline found"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Outside the prompt, in an environment the model inspects with code", 1, "Right. Only small pieces enter the prompt."], ["Inside the prompt, compressed", 0, "No. That is compaction, which RLMs are compared against."], ["In the model weights", 0, "No. The input is read at inference time only."]];
