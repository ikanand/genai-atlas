/* Running example: a coding agent at step 5 that can choose between two fixes. Results are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,188,"A linear run (example)","list",{head:"#dbe7ff"});
txt(tb0,34,202,"Step",{fs:12,fill:MUTE,wt:600});
txt(tb0,167,202,"What happened",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"1 to 4",{fs:13,fill:TXT,wt:700});
txt(r0_0,167,242,"read code, plan (good)",{fs:13,fill:TXT,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"5",{fs:13,fill:TXT,wt:700});
txt(r0_1,167,276,"chose fix A",{fs:13,fill:BAD,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"6 to 15",{fs:13,fill:TXT,wt:700});
txt(r0_2,167,310,"built on fix A, tests fail",{fs:13,fill:BAD,wt:500});
const nt0_0=txt(svg,300,512,"Everything after step 5 is wasted.",{fs:13,fill:MUTE,a:"middle"});
E0.push(tb0,r0_0,r0_1,r0_2,nt0_0);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,nt0_0});
const E1=[];W.s1=E1;
const n1_0=pill(svg,"Conversation",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"message-square",w:123});S(n1_0,{x:100,y:190});
const t1_0=mk("g",{},svg);
txt(t1_0,100,226,"steps 1 to 5",{fs:12,fill:MUTE,a:"middle"});
const a1_0=arrow(svg,184,190,216,190);
const n1_1=pill(svg,"Workspace files",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"folder",w:123});S(n1_1,{x:300,y:190});
const t1_1=mk("g",{},svg);
txt(t1_1,300,226,"as of step 5",{fs:12,fill:MUTE,a:"middle"});
const a1_1=arrow(svg,384,190,416,190);
const n1_2=pill(svg,"Snapshot S5",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history",w:123});S(n1_2,{x:500,y:190});
const t1_2=mk("g",{},svg);
txt(t1_2,500,226,"resume point",{fs:12,fill:MUTE,a:"middle"});
E1.push(n1_0,t1_0,a1_0,n1_1,t1_1,a1_1,n1_2,t1_2);
Object.assign(W,{n1_0,t1_0,a1_0,n1_1,t1_1,a1_1,n1_2,t1_2});
const E2=[];W.s2=E2;
const g2_s=pill(svg,"Snapshot S5",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history"});S(g2_s,{x:300,y:160});
const g2_a=pill(svg,"Branch A: fix A",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench"});S(g2_a,{x:140,y:350});
const g2_b=pill(svg,"Branch B: fix B",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench"});S(g2_b,{x:460,y:350});
(()=>{const A=g2_s,B=g2_a;const dx=-160,dy=190;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,160+dy*ta,140-dx*tb,350-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:220.0-lw/2,y:255.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,259.0,"fork",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_0=[l,lg];})();
(()=>{const A=g2_s,B=g2_b;const dx=160,dy=190;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,160+dy*ta,460-dx*tb,350-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:380.0-lw/2,y:255.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,380.0,259.0,"fork",{fs:12,a:"middle",fill:TXT});E2.push(l);E2.push(lg);W.eg2_1=[l,lg];})();

E2.push(g2_s,g2_a,g2_b);
Object.assign(W,{g2_s,g2_a,g2_b});
const E3=[];W.s3=E3;
const tb3=panel(svg,20,140,560,154,"Branch results (example)","scale",{head:"#dbe7ff"});
txt(tb3,34,202,"Branch",{fs:12,fill:MUTE,wt:600});
txt(tb3,300,202,"Tests",{fs:12,fill:MUTE,wt:600});
const r3_0=mk("g",{},svg);
txt(r3_0,34,242,"A: fix A",{fs:13,fill:TXT,wt:700});
txt(r3_0,300,242,"2 failing",{fs:13,fill:BAD,wt:500});
const r3_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r3_1);
txt(r3_1,34,276,"B: fix B",{fs:13,fill:TXT,wt:700});
txt(r3_1,300,276,"all pass",{fs:13,fill:GOOD,wt:500});
E3.push(tb3,r3_0,r3_1);
Object.assign(W,{tb3,r3_0,r3_1});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Recorded run",{fs:13.5,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history"});S(n4_0,{x:170,y:156});
const a4_0=arrow(svg,170,173,170,235);
const n4_1=pill(svg,"Replay from S5",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"repeat"});S(n4_1,{x:170,y:252});
const a4_1=arrow(svg,170,269,170,331);
const t4_1=mk("g",{},svg);
txt(t4_1,330,256,"change prompt or model",{fs:13,fill:MUTE});
const n4_2=pill(svg,"Compare outcomes",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"scale"});S(n4_2,{x:170,y:348});
const t4_2=mk("g",{},svg);
txt(t4_2,330,352,"what changed",{fs:13,fill:MUTE});
const pk4=dot(svg);
E4.push(n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2);
E4.push(pk4);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,222,"What a fork can copy","shield",{head:"#dbe7ff"});
txt(tb5,34,202,"Piece",{fs:12,fill:MUTE,wt:600});
txt(tb5,338,202,"Forkable",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"conversation",{fs:13,fill:TXT,wt:700});
txt(r5_0,338,242,"yes",{fs:13,fill:GOOD,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"workspace files",{fs:13,fill:TXT,wt:700});
txt(r5_1,338,276,"yes, in a sandbox",{fs:13,fill:GOOD,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"email already sent",{fs:13,fill:TXT,wt:700});
txt(r5_2,338,310,"no",{fs:13,fill:BAD,wt:500});
const r5_3=mk("g",{},svg);
txt(r5_3,34,344,"payment made",{fs:13,fill:TXT,wt:700});
txt(r5_3,338,344,"no",{fs:13,fill:BAD,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2,r5_3);
Object.assign(W,{tb5,r5_0,r5_1,r5_2,r5_3});
const E6=[];W.s6=E6;
const g6_s=pill(svg,"Snapshot S5",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"history"});S(g6_s,{x:300,y:160});
const g6_a=pill(svg,"Branch A: fails",{fs:13,fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD,icon:"x"});S(g6_a,{x:140,y:350});
const g6_b=pill(svg,"Branch B: passes",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(g6_b,{x:460,y:350});
(()=>{const A=g6_s,B=g6_a;const dx=-160,dy=190;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,160+dy*ta,140-dx*tb,350-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:220.0-lw/2,y:255.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,220.0,259.0,"fork",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_0=[l,lg];})();
(()=>{const A=g6_s,B=g6_b;const dx=160,dy=190;const L=Math.hypot(dx,dy);const ta=Math.min((A.pw/2+3)/Math.max(Math.abs(dx),.01),(A.getBBox().height/2+3)/Math.max(Math.abs(dy),.01)),tb=Math.min((B.pw/2+6)/Math.max(Math.abs(dx),.01),(B.getBBox().height/2+6)/Math.max(Math.abs(dy),.01));const l=arrow(svg,300+dx*ta,160+dy*ta,460-dx*tb,350-dy*tb,{stroke:undefined,dash:false});svg.insertBefore(l,A);const lg=mk("g",{},svg);const lw=4*7.2+10;mk("rect",{x:380.0-lw/2,y:255.0-10,width:lw,height:20,rx:6,fill:PAPER,stroke:EDGE,"stroke-width":1},lg);txt(lg,380.0,259.0,"fork",{fs:12,a:"middle",fill:TXT});E6.push(l);E6.push(lg);W.eg6_1=[l,lg];})();

const bd6=pill(svg,"No restart from step 1",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(g6_s,g6_a,g6_b,bd6);
Object.assign(W,{g6_s,g6_a,g6_b,bd6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,nt0_0}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,nt0_0,1.75);},
tl=>{const {n1_0,t1_0,a1_0,n1_1,t1_1,a1_1,n1_2,t1_2}=W;out(tl,[...W.s0],0,.35);inn(tl,n1_0,0.50,{x:100,y0:190});inn(tl,t1_0,1.00);inn(tl,a1_0,1.25);inn(tl,n1_1,1.50,{x:300,y0:190});inn(tl,t1_1,2.00);inn(tl,a1_1,2.25);inn(tl,n1_2,2.50,{x:500,y0:190});inn(tl,t1_2,3.00);},
tl=>{const {g2_s,g2_a,g2_b}=W;out(tl,[...W.s1],0,.35);inn(tl,g2_s,0.50,{x:300,y0:160});at_=0;inn(tl,g2_a,0.71,{x:140,y0:350});at_=0;inn(tl,g2_b,0.92,{x:460,y0:350});at_=0;tl.to(W.eg2_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg2_1,{autoAlpha:1,duration:.5},1.63);},
tl=>{const {tb3,r3_0,r3_1}=W;out(tl,[...W.s2],0,.35);inn(tl,tb3,0.50);inn(tl,r3_0,0.65);inn(tl,r3_1,0.95);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,t4_1,n4_2,t4_2,pk4}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:170,y0:156});inn(tl,a4_0,0.80);inn(tl,n4_1,0.95,{x:170,y0:252});inn(tl,a4_1,1.25);inn(tl,t4_1,1.40);inn(tl,n4_2,1.55,{x:170,y0:348});inn(tl,t4_2,1.85);tl.set(pk4,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk4,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk4,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {tb5,r5_0,r5_1,r5_2,r5_3}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);inn(tl,r5_3,1.55);},
tl=>{const {g6_s,g6_a,g6_b,bd6}=W;out(tl,[...W.s5],0,.35);inn(tl,g6_s,0.50,{x:300,y0:160});at_=0;inn(tl,g6_a,0.71,{x:140,y0:350});at_=0;inn(tl,g6_b,0.92,{x:460,y0:350});at_=0;tl.to(W.eg6_0,{autoAlpha:1,duration:.5},1.33);tl.to(W.eg6_1,{autoAlpha:1,duration:.5},1.63);inn(tl,bd6,1.93,{x:300,y0:482});}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "What if the agent picks the wrong path?",
"h": "One line, no way back",
"b": "<p>Our coding agent reaches step 5 and picks fix A. Ten steps later the tests still fail.</p><p>The only option is to start over from step 1 and repeat all the work.</p>",
"k": "A single linear run wastes the work before the wrong turn."
},
{
"t": "Snapshot",
"tag": "STEP 1",
"q": "How can we save a moment?",
"h": "Snapshots",
"b": "<p>A <b>snapshot</b> saves enough to resume exactly: the conversation so far, the files in the workspace and any tool state.</p><p>We take one at step 5, called S5.</p>",
"k": "A snapshot is a save point.",
"f": "Real systems differ in what a snapshot includes."
},
{
"t": "Branch",
"tag": "STEP 2",
"q": "What do we do with it?",
"h": "Branching",
"b": "<p>From S5 we start two runs: one tries fix A, the other fix B. Each begins with identical state.</p><p>Both can run at the same time.</p>",
"k": "One save point, many futures."
},
{
"t": "Compare",
"tag": "STEP 3",
"q": "How do we choose?",
"h": "Run and compare",
"b": "<p>Each branch runs its own tests. A verifier (see Verifier engineering) compares the results.</p><p>We keep the winner and discard the other.</p>",
"k": "Explore in parallel, then keep the best.",
"f": "Results are an example."
},
{
"t": "Replay",
"tag": "STEP 4",
"q": "What else can snapshots do?",
"h": "Replay",
"b": "<p>To debug, replay the run from S5 with a changed prompt or a different model, and compare with the original.</p><p>A recorded run becomes something you can experiment on.</p>",
"k": "Replay turns a bad run into a test case."
},
{
"t": "Limits",
"tag": "STEP 5",
"q": "What cannot be forked?",
"h": "Side effects",
"b": "<p>Files and your own state can be copied. An email already sent, a payment made or a record changed in another system cannot be undone by a snapshot.</p><p>Run branches in a sandbox, and keep outside actions behind approval.</p>",
"k": "Snapshots cover your state, not the world.",
"f": "Support and features vary by tool; no single standard is assumed."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "How did the agent recover?",
"h": "Branch B won",
"b": "<p>The agent forked at S5, tried both fixes at once, and kept the one that passed.</p><p>It never repeated steps 1 to 4.</p>",
"k": "Save, branch, compare, keep the best."
}
];
const LEARN=["Snapshots", "Branching", "Parallel exploration", "Replay", "What is hard", "The recovery"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["The email already left the system, outside the snapshot", 1, "Right. Snapshots cover your own state, not the outside world."], ["Snapshots only store text", 0, "No. They can include files and tool state."], ["Emails are too small to save", 0, "No. Size is not the reason."]];
