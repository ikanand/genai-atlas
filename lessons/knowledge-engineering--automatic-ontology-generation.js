/* Running example: a pile of support tickets. Class names are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const n0_0=pill(svg,"Hundreds of tickets",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n0_0,{x:170,y:156});
const a0_0=arrow(svg,170,173,170,235);
const n0_1=pill(svg,"Expert drafts by hand",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"user"});S(n0_1,{x:170,y:252});
const a0_1=arrow(svg,170,269,170,331);
const t0_1=mk("g",{},svg);
txt(t0_1,330,256,"slow, one person",{fs:13,fill:MUTE});
const n0_2=pill(svg,"Ontology v1",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open"});S(n0_2,{x:170,y:348});
const t0_2=mk("g",{},svg);
txt(t0_2,330,352,"finally, much later",{fs:13,fill:MUTE});
const pk0=dot(svg);
E0.push(n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2);
E0.push(pk0);
Object.assign(W,{n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Sample tickets",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n1_0,{x:170,y:156});
const a1_0=arrow(svg,170,173,170,235);
const n1_1=pill(svg,"LLM reads them",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n1_1,{x:170,y:252});
const a1_1=arrow(svg,170,269,170,331);
const t1_1=mk("g",{},svg);
txt(t1_1,330,256,"asked for classes and links",{fs:13,fill:MUTE});
const n1_2=pill(svg,"4 draft classes",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"list"});S(n1_2,{x:170,y:348});
const t1_2=mk("g",{},svg);
txt(t1_2,330,343,"Customer, Ticket,",{fs:13,fill:MUTE});
txt(t1_2,330,361,"Product, Agent",{fs:13,fill:MUTE});
const pk1=dot(svg);
E1.push(n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2);
E1.push(pk1);
Object.assign(W,{n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1});
const E2=[];W.s2=E2;
const g2_c=pill(svg,"Customer",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user"});S(g2_c,{x:100,y:200});
const g2_t=pill(svg,"Ticket",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"file-text"});S(g2_t,{x:320,y:200});
const g2_b=pill(svg,"BillingIssue",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD});S(g2_b,{x:420,y:360});
const g2_g=pill(svg,"BugReport",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD});S(g2_g,{x:170,y:360});
(()=>{const A=g2_c,B=g2_t;const dx=220,dy=0;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,100+dx*ta,200+dy*ta,320-dx*tb,200-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=5*7.2+10;mk("rect",{x:210.0-lw/2,y:200.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,210.0,204.0,"opens",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_b,B=g2_t;const dx=-100,dy=-160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,420+dx*ta,360+dy*ta,320-dx*tb,200-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:370.0-lw/2,y:280.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,370.0,284.0,"kind of",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();
(()=>{const A=g2_g,B=g2_t;const dx=150,dy=-160;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,170+dx*ta,360+dy*ta,320-dx*tb,200-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=7*7.2+10;mk("rect",{x:245.0-lw/2,y:280.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,245.0,284.0,"kind of",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_2=[l,lg];})();

E2.push(g2_c,g2_t,g2_b,g2_g);
Object.assign(W,{g2_c,g2_t,g2_b,g2_g});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,188,"Review of proposals (example)","user",{head:"#dbe7ff"});
txt(tb3,34,202,"Proposal",{fs:12,fill:MUTE,wt:600});
txt(tb3,287,202,"Verdict",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r3_0);
txt(r3_0,34,242,"Customer",{fs:13,fill:TXT,wt:700});
txt(r3_0,287,242,"keep",{fs:13,fill:GOOD,wt:500});
const r3_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#fde68a","fill-opacity":.8},r3_1);
txt(r3_1,34,276,"Issue",{fs:13,fill:TXT,wt:700});
txt(r3_1,287,276,"merge with Ticket",{fs:13,fill:TXT,wt:500});
const r3_2=mk("g",{},svg);
mk("rect",{x:28,y:290,width:544,height:30,rx:6,fill:"#fbd5c8","fill-opacity":.8},r3_2);
txt(r3_2,34,310,"Thing",{fs:13,fill:TXT,wt:700});
txt(r3_2,287,310,"reject: too vague",{fs:13,fill:BAD,wt:500});
E3.push(tb3,r3_0,r3_1,r3_2);
Object.assign(W,{tb3,r3_0,r3_1,r3_2});
const E4=[];W.s4=E4;
const c4_0=panel(svg,20,140,272,132,"Scope","scale",{head:"#fbd5c8"});
txt(c4_0,34,206,"too broad: adds Weather",{fs:13,fill:BAD,wt:600});
txt(c4_0,34,232,"too narrow: misses Refund",{fs:13,fill:BAD,wt:600});
txt(c4_0,34,258,"check against real needs",{fs:13,fill:TXT,wt:500});
const c4_1=panel(svg,308,140,272,132,"Hierarchy","network",{head:"#fbd5c8"});
txt(c4_1,322,206,"wrong parent",{fs:13,fill:BAD,wt:600});
txt(c4_1,322,232,"Refund kind of Customer",{fs:13,fill:BAD,wt:600});
txt(c4_1,322,258,"check each kind of link",{fs:13,fill:TXT,wt:500});
E4.push(c4_0,c4_1);
Object.assign(W,{c4_0,c4_1});
const E5=[];W.s5=E5;
const n5_0=pill(svg,"LLM proposes",{fs:13,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain",w:88});S(n5_0,{x:82,y:190});
const a5_0=arrow(svg,149,190,161,190);
const n5_1=pill(svg,"Review",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"user",w:88});S(n5_1,{x:228,y:190});
const a5_1=arrow(svg,294,190,306,190);
const n5_2=pill(svg,"Ontology v1",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"book-open",w:88});S(n5_2,{x:372,y:190});
const a5_2=arrow(svg,439,190,451,190);
const n5_3=pill(svg,"Extraction",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"search",w:88});S(n5_3,{x:518,y:190});
E5.push(n5_0,a5_0,n5_1,a5_1,n5_2,a5_2,n5_3);
Object.assign(W,{n5_0,a5_0,n5_1,a5_1,n5_2,a5_2,n5_3});
const E6=[];W.s6=E6;
const tb6=panel(svg,20,140,560,222,"Accepted classes (example)","list",{head:"#dbe7ff"});
txt(tb6,34,202,"Class",{fs:12,fill:MUTE,wt:600});
txt(tb6,207,202,"Meaning",{fs:12,fill:MUTE,wt:600});
const r6_0=mk("g",{},svg);
txt(r6_0,34,242,"Customer",{fs:13,fill:TXT,wt:700});
txt(r6_0,207,242,"person who contacts us",{fs:13,fill:TXT,wt:500});
const r6_1=mk("g",{},svg);
txt(r6_1,34,276,"Ticket",{fs:13,fill:TXT,wt:700});
txt(r6_1,207,276,"one support request",{fs:13,fill:TXT,wt:500});
const r6_2=mk("g",{},svg);
txt(r6_2,34,310,"BillingIssue",{fs:13,fill:TXT,wt:700});
txt(r6_2,207,310,"kind of Ticket",{fs:13,fill:TXT,wt:500});
const r6_3=mk("g",{},svg);
txt(r6_3,34,344,"Agent",{fs:13,fill:TXT,wt:700});
txt(r6_3,207,344,"person who answers",{fs:13,fill:TXT,wt:500});
const bd6=pill(svg,"Draft by model, decision by people",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(tb6,r6_0,r6_1,r6_2,r6_3,bd6);
Object.assign(W,{tb6,r6_0,r6_1,r6_2,r6_3,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {n0_0,a0_0,n0_1,a0_1,t0_1,n0_2,t0_2,pk0}=W;inn(tl,n0_0,0.50,{x:170,y0:156});inn(tl,a0_0,0.80);inn(tl,n0_1,0.95,{x:170,y0:252});inn(tl,a0_1,1.25);inn(tl,t0_1,1.40);inn(tl,n0_2,1.55,{x:170,y0:348});inn(tl,t0_2,1.85);tl.set(pk0,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk0,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk0,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {n1_0,a1_0,n1_1,a1_1,t1_1,n1_2,t1_2,pk1}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:170,y0:156});inn(tl,a1_0,0.80);inn(tl,n1_1,0.95,{x:170,y0:252});inn(tl,a1_1,1.25);inn(tl,t1_1,1.40);inn(tl,n1_2,1.55,{x:170,y0:348});inn(tl,t1_2,1.85);tl.set(pk1,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk1,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk1,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {g2_c,g2_t,g2_b,g2_g}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_c,0.50,{x:100,y0:200});at_=0;inn(tl,g2_t,0.71,{x:320,y0:200});at_=0;inn(tl,g2_b,0.92,{x:420,y0:360});at_=0;inn(tl,g2_g,1.13,{x:170,y0:360});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.54);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.84);tl.to(W.eg2_2,{autoAlpha:1,duration:.5},2.14);},
tl=>{const {tb3,r3_0,r3_1,r3_2}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);inn(tl,r3_2,1.25);},
tl=>{const {c4_0,c4_1}=W;out(tl,[...W.s3],0,.35);inn(tl,c4_0,0.50);inn(tl,c4_1,0.80);},
tl=>{const {n5_0,a5_0,n5_1,a5_1,n5_2,a5_2,n5_3}=W;out(tl,[...W.s4],0,.35);inn(tl,n5_0,0.50,{x:82,y0:190});inn(tl,a5_0,1.00);inn(tl,n5_1,1.25,{x:228,y0:190});inn(tl,a5_1,1.75);inn(tl,n5_2,2.00,{x:372,y0:190});inn(tl,a5_2,2.50);inn(tl,n5_3,2.75,{x:518,y0:190});},
tl=>{const {tb6,r6_0,r6_1,r6_2,r6_3,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,tb6,0.50);inn(tl,r6_0,0.65);inn(tl,r6_1,0.95);inn(tl,r6_2,1.25);inn(tl,r6_3,1.55);inn(tl,bd6,2.05,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why not write the ontology by hand?",
"h": "A blank page is slow",
"b": "<p>We have hundreds of support tickets and need an ontology for them. An expert would read them all and draft the classes by hand.</p><p>That takes a long time and the expert is busy.</p>",
"k": "Starting from nothing is the slow part."
},
{
"t": "Propose",
"tag": "STEP 1",
"q": "Can a model write the first draft?",
"h": "The LLM proposes classes",
"b": "<p>Give the model samples of the tickets and ask it to name the kinds of things it sees.</p><p>It might propose Customer, Ticket, Product and Agent.</p>",
"k": "The model drafts; it does not decide.",
"f": "Example output; a real model's list will differ."
},
{
"t": "Hierarchy",
"tag": "STEP 2",
"q": "What else can it propose?",
"h": "Properties and hierarchy",
"b": "<p>It can also propose how classes relate: a Customer opens a Ticket, and a BillingIssue is a kind of Ticket.</p><p>This gives a draft graph of the vocabulary.</p>",
"k": "Classes, relations and a tree of kinds."
},
{
"t": "Review",
"tag": "STEP 3",
"q": "Who checks the draft?",
"h": "Human review",
"b": "<p>A person who knows the domain goes through each proposal: keep, merge, rename or reject.</p><p>Without this step, mistakes become the vocabulary.</p>",
"k": "A draft is only a starting point."
},
{
"t": "Weak points",
"tag": "STEP 4",
"q": "Where do models go wrong?",
"h": "Scope and hierarchy",
"b": "<p><b>Scope</b>: the model may include things outside the domain or miss ones inside it.</p><p><b>Hierarchy</b>: it may nest wrongly, such as calling Refund a kind of Customer.</p>",
"k": "Check scope and hierarchy first."
},
{
"t": "Loop",
"tag": "STEP 5",
"q": "How does this fit into a pipeline?",
"h": "Propose, review, use",
"b": "<p>The accepted ontology goes into the extraction prompt as the schema, so later extraction uses the agreed types.</p><p>When new documents show gaps, run the loop again.</p>",
"k": "The model proposes, people approve, extraction uses it."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "What did we end up with?",
"h": "A reviewed ontology",
"b": "<p>From the tickets we got a short, reviewed set of classes.</p><p>The expert started from a draft, not a blank page, and still made the decisions.</p>",
"k": "Draft by model, decide by people.",
"f": "Research results on ontology learning with LLMs are mixed and change fast."
}
];
const LEARN=["LLM-proposed classes", "Properties and hierarchy", "Human review", "The two weak points", "The loop", "The ticket ontology"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Scope and hierarchy", 1, "Right. These are where proposals most often go wrong."], ["Font and layout", 0, "No. Layout is not the weak point."], ["File size and speed", 0, "No. The risk is in meaning, not size."]];
