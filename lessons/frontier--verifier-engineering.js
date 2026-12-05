/* Running example: four candidate answers to one coding task. Scores are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const tb0=panel(svg,20,140,560,222,"Four candidates (example)","list",{head:"#dbe7ff"});
txt(tb0,34,202,"Candidate",{fs:12,fill:MUTE,wt:600});
txt(tb0,300,202,"Looks right",{fs:12,fill:MUTE,wt:600});
const r0_0=mk("g",{},svg);
txt(r0_0,34,242,"answer A",{fs:13,fill:TXT,wt:700});
txt(r0_0,300,242,"yes",{fs:13,fill:TXT,wt:500});
const r0_1=mk("g",{},svg);
txt(r0_1,34,276,"answer B",{fs:13,fill:TXT,wt:700});
txt(r0_1,300,276,"yes",{fs:13,fill:TXT,wt:500});
const r0_2=mk("g",{},svg);
txt(r0_2,34,310,"answer C",{fs:13,fill:TXT,wt:700});
txt(r0_2,300,310,"yes",{fs:13,fill:TXT,wt:500});
const r0_3=mk("g",{},svg);
txt(r0_3,34,344,"answer D",{fs:13,fill:TXT,wt:700});
txt(r0_3,300,344,"yes",{fs:13,fill:TXT,wt:500});
const nt0_0=txt(svg,300,512,"We need an automatic way to tell them apart.",{fs:13,fill:MUTE,a:"middle"});
E0.push(tb0,r0_0,r0_1,r0_2,r0_3,nt0_0);
Object.assign(W,{tb0,r0_0,r0_1,r0_2,r0_3,nt0_0});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,222,"Tests passed (example)","flask-conical",{head:"#dbe7ff"});
txt(tb1,34,202,"Candidate",{fs:12,fill:MUTE,wt:600});
txt(tb1,300,202,"Tests passed",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
txt(r1_0,34,242,"answer A",{fs:13,fill:TXT,wt:700});
txt(r1_0,300,242,"1 of 3",{fs:13,fill:BAD,wt:500});
const r1_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r1_1);
txt(r1_1,34,276,"answer B",{fs:13,fill:TXT,wt:700});
txt(r1_1,300,276,"3 of 3",{fs:13,fill:GOOD,wt:500});
const r1_2=mk("g",{},svg);
txt(r1_2,34,310,"answer C",{fs:13,fill:TXT,wt:700});
txt(r1_2,300,310,"2 of 3",{fs:13,fill:BAD,wt:500});
const r1_3=mk("g",{},svg);
txt(r1_3,34,344,"answer D",{fs:13,fill:TXT,wt:700});
txt(r1_3,300,344,"0 of 3",{fs:13,fill:BAD,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2,r1_3);
Object.assign(W,{tb1,r1_0,r1_1,r1_2,r1_3});
const E2=[];W.s2=E2;
const c2_0=panel(svg,20,140,272,132,"Rule grader","list",{head:"#dbe7ff"});
txt(c2_0,34,206,"exact match",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,232,"regex or format",{fs:13,fill:TXT,wt:500});
txt(c2_0,34,258,"cheap, strict",{fs:13,fill:TXT,wt:500});
const c2_1=panel(svg,308,140,272,132,"Model grader","brain",{head:"#dbe7ff"});
txt(c2_1,322,206,"rubric prompt",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,232,"handles nuance",{fs:13,fill:TXT,wt:500});
txt(c2_1,322,258,"can be wrong",{fs:13,fill:TXT,wt:500});
E2.push(c2_0,c2_1);
Object.assign(W,{c2_0,c2_1});
const E3=[];W.s3=E3;
const bx3=mk("g",{},svg);box(bx3,20,136,560,266);txt(bx3,40,164,"Reward model scores (example)",{fs:12,fill:MUTE,wt:600});
const bars3=[];
const br3_0=mk("g",{},svg);txt(br3_0,40,207,"answer A",{fs:13.5,wt:700});mk("rect",{x:215,y:193,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_0);const bf3_0=mk("rect",{x:215,y:193,width:0,height:18,rx:5,fill:"#b45309"},br3_0);const bt3_0=txt(br3_0,560,207,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_0,t:bt3_0,v:40,m:100,u:""});
const br3_1=mk("g",{},svg);txt(br3_1,40,261,"answer B",{fs:13.5,wt:700});mk("rect",{x:215,y:247,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_1);const bf3_1=mk("rect",{x:215,y:247,width:0,height:18,rx:5,fill:"#3f7a22"},br3_1);const bt3_1=txt(br3_1,560,261,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_1,t:bt3_1,v:85,m:100,u:""});
const br3_2=mk("g",{},svg);txt(br3_2,40,315,"answer C",{fs:13.5,wt:700});mk("rect",{x:215,y:301,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_2);const bf3_2=mk("rect",{x:215,y:301,width:0,height:18,rx:5,fill:"#b45309"},br3_2);const bt3_2=txt(br3_2,560,315,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_2,t:bt3_2,v:55,m:100,u:""});
const br3_3=mk("g",{},svg);txt(br3_3,40,369,"answer D",{fs:13.5,wt:700});mk("rect",{x:215,y:355,width:260,height:18,rx:5,fill:"#e8dfd2"},br3_3);const bf3_3=mk("rect",{x:215,y:355,width:0,height:18,rx:5,fill:"#b4561c"},br3_3);const bt3_3=txt(br3_3,560,369,"0",{fs:14,wt:700,a:"end"});bars3.push({f:bf3_3,t:bt3_3,v:20,m:100,u:""});
E3.push(bx3,br3_0,br3_1,br3_2,br3_3);
Object.assign(W,{bx3,br3_0,br3_1,br3_2,br3_3,bars3});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"n answers",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"list",w:88});S(n4_0,{x:82,y:190});
const a4_0=arrow(svg,149,190,161,190);
const n4_1=pill(svg,"Verifier",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"scale",w:88});S(n4_1,{x:228,y:190});
const a4_1=arrow(svg,294,190,306,190);
const n4_2=pill(svg,"Best answer",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check",w:88});S(n4_2,{x:372,y:190});
const a4_2=arrow(svg,439,190,451,190);
const n4_3=pill(svg,"Reward",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"coins",w:88});S(n4_3,{x:518,y:190});
E4.push(n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3});
const E5=[];W.s5=E5;
const tb5=panel(svg,20,140,560,188,"Weakness and exploit (examples)","shield",{head:"#dbe7ff"});
txt(tb5,34,202,"Weak verifier",{fs:12,fill:MUTE,wt:600});
txt(tb5,276,202,"Exploit",{fs:12,fill:MUTE,wt:600});
const r5_0=mk("g",{},svg);
txt(r5_0,34,242,"tests one input",{fs:13,fill:TXT,wt:700});
txt(r5_0,276,242,"hard-code that answer",{fs:13,fill:TXT,wt:500});
const r5_1=mk("g",{},svg);
txt(r5_1,34,276,"grader reads only length",{fs:13,fill:TXT,wt:700});
txt(r5_1,276,276,"write longer text",{fs:13,fill:TXT,wt:500});
const r5_2=mk("g",{},svg);
txt(r5_2,34,310,"reward model blind spot",{fs:13,fill:TXT,wt:700});
txt(r5_2,276,310,"flatter the judge",{fs:13,fill:TXT,wt:500});
E5.push(tb5,r5_0,r5_1,r5_2);
Object.assign(W,{tb5,r5_0,r5_1,r5_2});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"4 candidates",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"list"});S(n6_0,{x:170,y:154});
const a6_0=arrow(svg,170,171,170,233);
const n6_1=pill(svg,"Tests + reward model",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"scale"});S(n6_1,{x:170,y:250});
const a6_1=arrow(svg,170,267,170,329);
const t6_1=mk("g",{},svg);
txt(t6_1,330,254,"B: 3 of 3 tests, score 85",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Keep answer B",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_2,{x:170,y:346});
const pk6=dot(svg);
const bd6=pill(svg,"Check, score, select",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {tb0,r0_0,r0_1,r0_2,r0_3,nt0_0}=W;inn(tl,tb0,0.50);inn(tl,r0_0,0.65);inn(tl,r0_1,0.95);inn(tl,r0_2,1.25);inn(tl,r0_3,1.55);inn(tl,nt0_0,2.05);},
tl=>{const {tb1,r1_0,r1_1,r1_2,r1_3}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);inn(tl,r1_3,1.55);},
tl=>{const {c2_0,c2_1}=W;out(tl,[...W.s1],0,.35);inn(tl,c2_0,0.50);inn(tl,c2_1,0.80);},
tl=>{const {bx3,br3_0,br3_1,br3_2,br3_3,bars3}=W;out(tl,[...W.s2],0,.35);tl.to(bx3,{autoAlpha:1,duration:.4},.4);tl.to(br3_0,{autoAlpha:1,duration:.3},0.90);tl.to(bars3[0].f,{attr:{width:260*bars3[0].v/bars3[0].m},duration:.7,ease:"power2.out"},0.90);count(tl,bars3[0].t,0,bars3[0].v,0.90,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[0].u);tl.to(br3_1,{autoAlpha:1,duration:.3},1.70);tl.to(bars3[1].f,{attr:{width:260*bars3[1].v/bars3[1].m},duration:.7,ease:"power2.out"},1.70);count(tl,bars3[1].t,0,bars3[1].v,1.70,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[1].u);tl.to(br3_2,{autoAlpha:1,duration:.3},2.50);tl.to(bars3[2].f,{attr:{width:260*bars3[2].v/bars3[2].m},duration:.7,ease:"power2.out"},2.50);count(tl,bars3[2].t,0,bars3[2].v,2.50,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[2].u);tl.to(br3_3,{autoAlpha:1,duration:.3},3.30);tl.to(bars3[3].f,{attr:{width:260*bars3[3].v/bars3[3].m},duration:.7,ease:"power2.out"},3.30);count(tl,bars3[3].t,0,bars3[3].v,3.30,.7,v=>Math.round(v).toLocaleString("en-US")+bars3[3].u);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:82,y0:190});inn(tl,a4_0,1.00);inn(tl,n4_1,1.25,{x:228,y0:190});inn(tl,a4_1,1.75);inn(tl,n4_2,2.00,{x:372,y0:190});inn(tl,a4_2,2.50);inn(tl,n4_3,2.75,{x:518,y0:190});},
tl=>{const {tb5,r5_0,r5_1,r5_2}=W;out(tl,[...W.s4],0,.35);inn(tl,tb5,0.50);inn(tl,r5_0,0.65);inn(tl,r5_1,0.95);inn(tl,r5_2,1.25);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:154});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:250});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:346});inn(tl,bd6,2.05,{x:300,y0:482});tl.set(pk6,{x:170,y:154,autoAlpha:1},2.25);tl.to(pk6,{y:346,duration:1.05,ease:"power1.inOut"},2.25);tl.to(pk6,{autoAlpha:0,duration:.2},3.30);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "How do we pick among answers?",
"h": "Four answers, all plausible",
"b": "<p>We ask a model for a function and sample four candidate answers. All look reasonable and are written confidently.</p><p>Reading each by hand does not scale.</p>",
"k": "Plausible is not the same as correct."
},
{
"t": "Tests",
"tag": "STEP 1",
"q": "What is the simplest checker?",
"h": "Tests",
"b": "<p>A <b>test</b> runs the code on known inputs and compares the output with the expected one: pass or fail.</p><p>It is exact, but only for what the tests cover.</p>",
"k": "Tests give hard, cheap verdicts."
},
{
"t": "Graders",
"tag": "STEP 2",
"q": "What if there is no test?",
"h": "Graders",
"b": "<p>For essays or advice there is no exact answer. A <b>grader</b> scores against a rubric: a rule, or a model prompted to judge (see LLM-as-judge).</p><p>Rules are strict and cheap; model graders are flexible.</p>",
"k": "A grader turns quality into a score."
},
{
"t": "Reward model",
"tag": "STEP 3",
"q": "Can a checker be learned?",
"h": "Reward models",
"b": "<p>A <b>reward model</b> is trained on human or automatic judgments to predict how good an answer is, as one number.</p><p>It can score any text, but it is only as good as its training data.</p>",
"k": "A learned scorer for open-ended answers.",
"f": "Scores here are invented examples."
},
{
"t": "Use",
"tag": "STEP 4",
"q": "What do we do with the scores?",
"h": "Select and train",
"b": "<p>At inference, keep the best-scoring answer (best of n). In training, use the score as a reward so the model learns to produce high-scoring answers (see RLVR).</p><p>The same verifier serves both jobs.</p>",
"k": "Scores select answers now and shape the model later."
},
{
"t": "Risks",
"tag": "STEP 5",
"q": "What can go wrong?",
"h": "Exploiting weak verifiers",
"b": "<p>A model rewarded by a weak verifier may find shortcuts. If the test checks only one input, hard-coding that answer passes.</p><p>Better verifiers cover more cases and are audited.</p>",
"k": "A verifier is only as strong as its coverage."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "Which of the four answers do we keep?",
"h": "Answer B",
"b": "<p>Tests and the reward model agree: answer B passes all three tests and scores highest.</p><p>The verifier picked it without a person reading every candidate.</p>",
"k": "Good verifiers make selection and learning reliable."
}
];
const LEARN=["Tests", "Graders", "Reward models", "Using a verifier", "Reward hacking", "The best answer chosen"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["Exploit it, for example by hard-coding the expected answer", 1, "Right. This is called reward hacking."], ["Nothing, tests are always complete", 0, "No. Tests can be incomplete and exploitable."], ["Pass it only if it is correct", 0, "No. A weak check can be passed incorrectly."]];
