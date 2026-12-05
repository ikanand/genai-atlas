/* Running example: should a refund request be approved. Probabilities are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const ex0=pill(svg,"Approve this refund request?",{fs:14,icon:"message-square",fill:"#fffaf3"});S(ex0,{x:300,y:40});
const c0_0=panel(svg,20,168,272,132,"Chat model says","message-square",{head:"#fde68a"});
txt(c0_0,34,234,"Probably yes, but it",{fs:13,fill:TXT,wt:500});
txt(c0_0,34,260,"depends on policy...",{fs:13,fill:TXT,wt:500});
const c0_1=panel(svg,308,168,272,132,"Code needs","settings",{head:"#d9ecc6"});
txt(c0_1,322,234,"approve, review",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,260,"or reject",{fs:13,fill:TXT,wt:500});
txt(c0_1,322,286,"and how sure",{fs:13,fill:TXT,wt:500});
E0.push(ex0,c0_0,c0_1);
Object.assign(W,{ex0,c0_0,c0_1});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,188,"Question type and output (examples)","table-2",{head:"#dbe7ff"});
txt(tb1,34,202,"Question type",{fs:12,fill:MUTE,wt:600});
txt(tb1,252,202,"Typed output",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
txt(r1_0,34,242,"yes or no",{fs:13,fill:TXT,wt:700});
txt(r1_0,252,242,"probability of yes",{fs:13,fill:TXT,wt:500});
const r1_1=mk("g",{},svg);
txt(r1_1,34,276,"pick one of 3",{fs:13,fill:TXT,wt:700});
txt(r1_1,252,276,"probability of each",{fs:13,fill:TXT,wt:500});
const r1_2=mk("g",{},svg);
txt(r1_2,34,310,"number in a range",{fs:13,fill:TXT,wt:700});
txt(r1_2,252,310,"one bounded number",{fs:13,fill:TXT,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2);
Object.assign(W,{tb1,r1_0,r1_1,r1_2});
const E2=[];W.s2=E2;
const bx2=mk("g",{},svg);box(bx2,20,140,560,212);txt(bx2,40,168,"Refund decision (example values, percent)",{fs:12,fill:MUTE,wt:600});
const bars2=[];
const br2_0=mk("g",{},svg);txt(br2_0,40,211,"approve",{fs:13.5,wt:700});mk("rect",{x:215,y:197,width:260,height:18,rx:5,fill:"#e8dfd2"},br2_0);const bf2_0=mk("rect",{x:215,y:197,width:0,height:18,rx:5,fill:"#3f7a22"},br2_0);const bt2_0=txt(br2_0,560,211,"0",{fs:14,wt:700,a:"end"});bars2.push({f:bf2_0,t:bt2_0,v:72,m:100,u:"%"});
const br2_1=mk("g",{},svg);txt(br2_1,40,265,"review",{fs:13.5,wt:700});mk("rect",{x:215,y:251,width:260,height:18,rx:5,fill:"#e8dfd2"},br2_1);const bf2_1=mk("rect",{x:215,y:251,width:0,height:18,rx:5,fill:"#b45309"},br2_1);const bt2_1=txt(br2_1,560,265,"0",{fs:14,wt:700,a:"end"});bars2.push({f:bf2_1,t:bt2_1,v:20,m:100,u:"%"});
const br2_2=mk("g",{},svg);txt(br2_2,40,319,"reject",{fs:13.5,wt:700});mk("rect",{x:215,y:305,width:260,height:18,rx:5,fill:"#e8dfd2"},br2_2);const bf2_2=mk("rect",{x:215,y:305,width:0,height:18,rx:5,fill:"#b4561c"},br2_2);const bt2_2=txt(br2_2,560,319,"0",{fs:14,wt:700,a:"end"});bars2.push({f:bf2_2,t:bt2_2,v:8,m:100,u:"%"});
const nt2_0=txt(svg,300,512,"Example numbers; they add up to 100.",{fs:13,fill:MUTE,a:"middle"});
E2.push(bx2,br2_0,br2_1,br2_2,nt2_0);
Object.assign(W,{bx2,br2_0,br2_1,br2_2,nt2_0,bars2});
const E3=[];W.s3=E3;
const c3_0=panel(svg,20,140,272,132,"Chat model","message-square",{head:"#fde68a"});
txt(c3_0,34,206,"writes a paragraph",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,232,"parse the text",{fs:13,fill:TXT,wt:500});
txt(c3_0,34,258,"format can drift",{fs:13,fill:BAD,wt:600});
const c3_1=panel(svg,308,140,272,132,"Decision model","settings",{head:"#d9ecc6"});
txt(c3_1,322,206,"returns the value",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,232,"use it directly",{fs:13,fill:TXT,wt:500});
txt(c3_1,322,258,"fixed shape",{fs:13,fill:GOOD,wt:600});
E3.push(c3_0,c3_1);
Object.assign(W,{c3_0,c3_1});
const E4=[];W.s4=E4;
const tb4=panel(svg,20,140,560,154,"Calibration check (illustration)","gauge",{head:"#dbe7ff"});
txt(tb4,34,202,"Said",{fs:12,fill:MUTE,wt:600});
txt(tb4,152,202,"Right in",{fs:12,fill:MUTE,wt:600});
txt(tb4,330,202,"Verdict",{fs:12,fill:MUTE,wt:600});
const r4_0=mk("g",{},svg);
mk("rect",{x:28,y:222,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r4_0);
txt(r4_0,34,242,"70%",{fs:13,fill:TXT,wt:700});
txt(r4_0,152,242,"about 70%",{fs:13,fill:TXT,wt:500});
txt(r4_0,330,242,"calibrated",{fs:13,fill:GOOD,wt:500});
const r4_1=mk("g",{},svg);
mk("rect",{x:28,y:256,width:544,height:30,rx:6,fill:"#fbd5c8","fill-opacity":.8},r4_1);
txt(r4_1,34,276,"90%",{fs:13,fill:TXT,wt:700});
txt(r4_1,152,276,"about 60%",{fs:13,fill:TXT,wt:500});
txt(r4_1,330,276,"overconfident",{fs:13,fill:BAD,wt:500});
E4.push(tb4,r4_0,r4_1);
Object.assign(W,{tb4,r4_0,r4_1});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"JEPA research","brain",{head:"#dbe7ff"});
txt(c5_0,34,206,"predicts in representation",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,232,"space, not in words",{fs:13,fill:TXT,wt:500});
txt(c5_0,34,258,"e.g. I-JEPA on images",{fs:13,fill:TXT,wt:500});
const c5_1=panel(svg,308,140,272,132,"Decision models","scale",{head:"#dbe7ff"});
txt(c5_1,322,206,"typed output",{fs:13,fill:TXT,wt:500});
txt(c5_1,322,232,"probabilities",{fs:13,fill:TXT,wt:500});
txt(c5_1,322,258,"link to JEPA unconfirmed",{fs:13,fill:TXT,wt:500});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const n6_0=pill(svg,"Refund request",{fs:13.5,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"file-text"});S(n6_0,{x:170,y:106});
const a6_0=arrow(svg,170,123,170,185);
const n6_1=pill(svg,"Decision model",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"scale"});S(n6_1,{x:170,y:202});
const a6_1=arrow(svg,170,219,170,281);
const t6_1=mk("g",{},svg);
txt(t6_1,330,206,"approve 72, review 20, reject 8",{fs:13,fill:MUTE});
const n6_2=pill(svg,"Rule: under 90, human",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"user"});S(n6_2,{x:170,y:298});
const a6_2=arrow(svg,170,315,170,377);
const t6_2=mk("g",{},svg);
txt(t6_2,330,302,"threshold in code",{fs:13,fill:MUTE});
const n6_3=pill(svg,"Sent to review",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n6_3,{x:170,y:394});
const pk6=dot(svg);
const bd6=pill(svg,"Typed value, no parsing",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"sparkles"});S(bd6,{x:300,y:482});
E6.push(n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,a6_2,t6_2,n6_3,bd6);
E6.push(pk6);
Object.assign(W,{n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,a6_2,t6_2,n6_3,bd6,pk6});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {ex0,c0_0,c0_1}=W;inn(tl,ex0,.3,{x:300,y0:40});inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);},
tl=>{const {tb1,r1_0,r1_1,r1_2}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);},
tl=>{const {bx2,br2_0,br2_1,br2_2,nt2_0,bars2}=W;out(tl,[...W.s1],0,.35);tl.to(bx2,{autoAlpha:1,duration:.4},.4);tl.to(br2_0,{autoAlpha:1,duration:.3},0.90);tl.to(bars2[0].f,{attr:{width:260*bars2[0].v/bars2[0].m},duration:.7,ease:"power2.out"},0.90);count(tl,bars2[0].t,0,bars2[0].v,0.90,.7,v=>Math.round(v).toLocaleString("en-US")+bars2[0].u);tl.to(br2_1,{autoAlpha:1,duration:.3},1.70);tl.to(bars2[1].f,{attr:{width:260*bars2[1].v/bars2[1].m},duration:.7,ease:"power2.out"},1.70);count(tl,bars2[1].t,0,bars2[1].v,1.70,.7,v=>Math.round(v).toLocaleString("en-US")+bars2[1].u);tl.to(br2_2,{autoAlpha:1,duration:.3},2.50);tl.to(bars2[2].f,{attr:{width:260*bars2[2].v/bars2[2].m},duration:.7,ease:"power2.out"},2.50);count(tl,bars2[2].t,0,bars2[2].v,2.50,.7,v=>Math.round(v).toLocaleString("en-US")+bars2[2].u);inn(tl,nt2_0,3.50);},
tl=>{const {c3_0,c3_1}=W;out(tl,[...W.s2],0,.35);inn(tl,c3_0,0.50);inn(tl,c3_1,0.80);},
tl=>{const {tb4,r4_0,r4_1}=W;out(tl,[...W.s3],0,.35);inn(tl,tb4,0.50);inn(tl,r4_0,0.65);inn(tl,r4_1,0.95);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {n6_0,a6_0,n6_1,a6_1,t6_1,n6_2,a6_2,t6_2,n6_3,bd6,pk6}=W;out(tl,[...W.s5],0,.35);inn(tl,n6_0,0.50,{x:170,y0:106});inn(tl,a6_0,0.80);inn(tl,n6_1,0.95,{x:170,y0:202});inn(tl,a6_1,1.25);inn(tl,t6_1,1.40);inn(tl,n6_2,1.55,{x:170,y0:298});inn(tl,a6_2,1.85);inn(tl,t6_2,2.00);inn(tl,n6_3,2.15,{x:170,y0:394});inn(tl,bd6,2.65,{x:300,y0:482});tl.set(pk6,{x:170,y:106,autoAlpha:1},2.85);tl.to(pk6,{y:394,duration:1.40,ease:"power1.inOut"},2.85);tl.to(pk6,{autoAlpha:0,duration:.2},4.25);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "Why is free text a poor decision?",
"h": "A paragraph is not a decision",
"b": "<p>A workflow asks: <b>approve this refund?</b> A chat model answers with a paragraph: probably yes, but it depends on the policy.</p><p>Code cannot compare that to a threshold.</p>",
"k": "Software needs a value of a known type."
},
{
"t": "Typed decision",
"tag": "STEP 1",
"q": "What would a better output look like?",
"h": "A typed decision",
"b": "<p>A <b>decision model</b> is asked a question with a response type fixed in advance, for example one choice from three options.</p><p>It returns exactly that type, with no prose to parse.</p>",
"k": "The output type is part of the request.",
"f": "Jev is a decision model named in 2026 sources; how it works inside is not covered here."
},
{
"t": "Probabilities",
"tag": "STEP 2",
"q": "What does 'how sure' look like?",
"h": "Probabilities",
"b": "<p>For our refund the output is a probability for each option: approve, review, reject. They add up to 100 percent.</p><p>A threshold in code can now auto-approve above, say, 90 percent.</p>",
"k": "A probability lets code choose how much to trust."
},
{
"t": "No parsing",
"tag": "STEP 3",
"q": "How does it fit into a program?",
"h": "Typed output, no parsing",
"b": "<p>Compare asking a chat model and parsing its text with asking a decision model and reading its value.</p><p>The typed path has fewer steps to break.</p>",
"k": "A fixed shape removes the fragile parsing step."
},
{
"t": "Check it",
"tag": "STEP 4",
"q": "Can we trust the probabilities?",
"h": "Calibration and consistency",
"b": "<p>A probability is only useful if it is <b>calibrated</b>: of all cases where it says 70 percent, about 70 percent should be right.</p><p>Research benchmarks also test whether results change when options are merely reordered.</p>",
"k": "Test probabilities; do not assume them.",
"f": "Table values are an illustration, not measurements."
},
{
"t": "JEPA",
"tag": "STEP 5",
"q": "What is the link to JEPA?",
"h": "JEPA is a separate line of work",
"b": "<p>JEPA stands for Joint Embedding Predictive Architecture: it learns by predicting a representation of missing data, not text.</p><p>Some sources group such non-text models together, but we have not confirmed that decision models are built on JEPA.</p>",
"k": "Do not assume decision models are JEPA models.",
"f": "Verify: no source we checked ties Jev to JEPA, so treat the link as unconfirmed."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "So what happens to our refund?",
"h": "A value the workflow can use",
"b": "<p>The model returned approve 72, review 20, reject 8. A rule sends anything under 90 percent to a human.</p><p>The workflow ran without parsing a sentence.</p>",
"k": "Typed output plus a threshold rule makes a reliable step."
}
];
const LEARN=["Typed decisions", "Probabilities", "Text path versus typed path", "Checking a decision model", "JEPA world models", "The refund decided"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["It has a fixed shape, so code can compare it to a threshold", 1, "Right. A typed value can be used without parsing prose."], ["It is always more accurate", 0, "No. Typed does not mean correct; check calibration."], ["It needs no testing", 0, "No. Probabilities need calibration tests."]];
