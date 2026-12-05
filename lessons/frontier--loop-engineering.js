/* Running example: an agent told to make the test suite pass. Attempts are invented examples. */
function buildWorld(){resetWorld();
const E0=[];W.s0=E0;
const c0_0=panel(svg,20,140,272,106,"Never stops","repeat",{head:"#fbd5c8"});
txt(c0_0,34,206,"same attempt again",{fs:13,fill:BAD,wt:600});
txt(c0_0,34,232,"cost keeps growing",{fs:13,fill:BAD,wt:600});
const c0_1=panel(svg,308,140,272,106,"Stops falsely","x",{head:"#fbd5c8"});
txt(c0_1,322,206,"says done",{fs:13,fill:BAD,wt:600});
txt(c0_1,322,232,"tests still fail",{fs:13,fill:BAD,wt:600});
E0.push(c0_0,c0_1);
Object.assign(W,{c0_0,c0_1});
const E1=[];W.s1=E1;
const tb1=panel(svg,20,140,560,222,"Stop conditions (examples)","timer",{head:"#dbe7ff"});
txt(tb1,34,202,"Condition",{fs:12,fill:MUTE,wt:600});
txt(tb1,202,202,"Example",{fs:12,fill:MUTE,wt:600});
const r1_0=mk("g",{},svg);
txt(r1_0,34,242,"Success",{fs:13,fill:TXT,wt:700});
txt(r1_0,202,242,"all tests pass",{fs:13,fill:TXT,wt:500});
const r1_1=mk("g",{},svg);
txt(r1_1,34,276,"Turn limit",{fs:13,fill:TXT,wt:700});
txt(r1_1,202,276,"at most 10 turns",{fs:13,fill:TXT,wt:500});
const r1_2=mk("g",{},svg);
txt(r1_2,34,310,"Cost limit",{fs:13,fill:TXT,wt:700});
txt(r1_2,202,310,"token budget used up",{fs:13,fill:TXT,wt:500});
const r1_3=mk("g",{},svg);
txt(r1_3,34,344,"Stuck",{fs:13,fill:TXT,wt:700});
txt(r1_3,202,344,"same error 3 times",{fs:13,fill:TXT,wt:500});
E1.push(tb1,r1_0,r1_1,r1_2,r1_3);
Object.assign(W,{tb1,r1_0,r1_1,r1_2,r1_3});
const E2=[];W.s2=E2;
const tb2=panel(svg,20,140,560,188,"Kind of failure","repeat",{head:"#dbe7ff"});
txt(tb2,34,202,"Failure",{fs:12,fill:MUTE,wt:600});
txt(tb2,276,202,"Response",{fs:12,fill:MUTE,wt:600});
const r2_0=mk("g",{},svg);
txt(r2_0,34,242,"Timeout, rate limit",{fs:13,fill:TXT,wt:700});
txt(r2_0,276,242,"wait, then retry",{fs:13,fill:TXT,wt:500});
const r2_1=mk("g",{},svg);
txt(r2_1,34,276,"Test assertion fails",{fs:13,fill:TXT,wt:700});
txt(r2_1,276,276,"read it, change the code",{fs:13,fill:TXT,wt:500});
const r2_2=mk("g",{},svg);
txt(r2_2,34,310,"Same fix fails twice",{fs:13,fill:TXT,wt:700});
txt(r2_2,276,310,"try another approach",{fs:13,fill:TXT,wt:500});
E2.push(tb2,r2_0,r2_1,r2_2);
Object.assign(W,{tb2,r2_0,r2_1,r2_2});
const E3=[];W.s3=E3;
const n3_0=pill(svg,"Model says: done",{fs:13.5,fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3",icon:"brain"});S(n3_0,{x:170,y:156});
const a3_0=arrow(svg,170,173,170,235);
const n3_1=pill(svg,"Run the test suite",{fs:13.5,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"flask-conical"});S(n3_1,{x:170,y:252});
const a3_1=arrow(svg,170,269,170,331);
const t3_1=mk("g",{},svg);
txt(t3_1,330,256,"external check",{fs:13,fill:MUTE});
const n3_2=pill(svg,"Result decides",{fs:13.5,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"circle-check"});S(n3_2,{x:170,y:348});
const t3_2=mk("g",{},svg);
txt(t3_2,330,352,"pass: stop. fail: continue",{fs:13,fill:MUTE});
const pk3=dot(svg);
E3.push(n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,t3_2);
E3.push(pk3);
Object.assign(W,{n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,t3_2,pk3});
const E4=[];W.s4=E4;
const n4_0=pill(svg,"Try",{fs:13,fill:"#dbe7ff",stroke:EDGE,tc:TXT,ic:TXT,icon:"wrench",w:88});S(n4_0,{x:82,y:190});
const a4_0=arrow(svg,149,190,161,190);
const n4_1=pill(svg,"Check",{fs:13,fill:"#d9ecc6",stroke:GOOD,tc:TXT,ic:GOOD,icon:"flask-conical",w:88});S(n4_1,{x:228,y:190});
const a4_1=arrow(svg,294,190,306,190);
const n4_2=pill(svg,"Decide",{fs:13,fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:TXT,icon:"scale",w:88});S(n4_2,{x:372,y:190});
const a4_2=arrow(svg,439,190,451,190);
const n4_3=pill(svg,"Stop or loop",{fs:13,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD,icon:"repeat",w:88});S(n4_3,{x:518,y:190});
const nt4_0=txt(svg,300,512,"Turn and cost counters run the whole time.",{fs:13,fill:MUTE,a:"middle"});
E4.push(n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3,nt4_0);
Object.assign(W,{n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3,nt4_0});
const E5=[];W.s5=E5;
const c5_0=panel(svg,20,140,272,132,"Bad ending","x",{head:"#fbd5c8"});
txt(c5_0,34,206,"stops silently",{fs:13,fill:BAD,wt:600});
txt(c5_0,34,232,"no record",{fs:13,fill:BAD,wt:600});
txt(c5_0,34,258,"person starts over",{fs:13,fill:BAD,wt:600});
const c5_1=panel(svg,308,140,272,132,"Good ending","circle-check",{head:"#d9ecc6"});
txt(c5_1,322,206,"lists attempts",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,232,"shows last error",{fs:13,fill:GOOD,wt:600});
txt(c5_1,322,258,"suggests next step",{fs:13,fill:GOOD,wt:600});
E5.push(c5_0,c5_1);
Object.assign(W,{c5_0,c5_1});
const E6=[];W.s6=E6;
const tb6=panel(svg,20,140,560,188,"Attempts (example)","list",{head:"#dbe7ff"});
txt(tb6,34,202,"Attempt",{fs:12,fill:MUTE,wt:600});
txt(tb6,150,202,"Check result",{fs:12,fill:MUTE,wt:600});
txt(tb6,335,202,"Decision",{fs:12,fill:MUTE,wt:600});
const r6_0=mk("g",{},svg);
txt(r6_0,34,242,"1",{fs:13,fill:TXT,wt:700});
txt(r6_0,150,242,"tests fail",{fs:13,fill:BAD,wt:500});
txt(r6_0,335,242,"change approach",{fs:13,fill:TXT,wt:500});
const r6_1=mk("g",{},svg);
txt(r6_1,34,276,"2",{fs:13,fill:TXT,wt:700});
txt(r6_1,150,276,"tests fail",{fs:13,fill:BAD,wt:500});
txt(r6_1,335,276,"read error, fix",{fs:13,fill:TXT,wt:500});
const r6_2=mk("g",{},svg);
mk("rect",{x:28,y:290,width:544,height:30,rx:6,fill:"#d9ecc6","fill-opacity":.8},r6_2);
txt(r6_2,34,310,"3",{fs:13,fill:TXT,wt:700});
txt(r6_2,150,310,"tests pass",{fs:13,fill:GOOD,wt:500});
txt(r6_2,335,310,"stop: success",{fs:13,fill:TXT,wt:500});
E6.push(tb6,r6_0,r6_1,r6_2);
Object.assign(W,{tb6,r6_0,r6_1,r6_2});
hid(...W.s0,...W.s1,...W.s2,...W.s3,...W.s4,...W.s5,...W.s6);
}
const STEPS=[
tl=>{const {c0_0,c0_1}=W;inn(tl,c0_0,0.50);inn(tl,c0_1,0.80);},
tl=>{const {tb1,r1_0,r1_1,r1_2,r1_3}=W;out(tl,[...W.s0],0,.35);inn(tl,tb1,0.50);inn(tl,r1_0,0.65);inn(tl,r1_1,0.95);inn(tl,r1_2,1.25);inn(tl,r1_3,1.55);},
tl=>{const {tb2,r2_0,r2_1,r2_2}=W;out(tl,[...W.s1],0,.35);inn(tl,tb2,0.50);inn(tl,r2_0,0.65);inn(tl,r2_1,0.95);inn(tl,r2_2,1.25);},
tl=>{const {n3_0,a3_0,n3_1,a3_1,t3_1,n3_2,t3_2,pk3}=W;out(tl,[...W.s2],0,.35);inn(tl,n3_0,0.50,{x:170,y0:156});inn(tl,a3_0,0.80);inn(tl,n3_1,0.95,{x:170,y0:252});inn(tl,a3_1,1.25);inn(tl,t3_1,1.40);inn(tl,n3_2,1.55,{x:170,y0:348});inn(tl,t3_2,1.85);tl.set(pk3,{x:170,y:156,autoAlpha:1},2.00);tl.to(pk3,{y:348,duration:1.05,ease:"power1.inOut"},2.00);tl.to(pk3,{autoAlpha:0,duration:.2},3.05);},
tl=>{const {n4_0,a4_0,n4_1,a4_1,n4_2,a4_2,n4_3,nt4_0}=W;out(tl,[...W.s3],0,.35);inn(tl,n4_0,0.50,{x:82,y0:190});inn(tl,a4_0,1.00);inn(tl,n4_1,1.25,{x:228,y0:190});inn(tl,a4_1,1.75);inn(tl,n4_2,2.00,{x:372,y0:190});inn(tl,a4_2,2.50);inn(tl,n4_3,2.75,{x:518,y0:190});inn(tl,nt4_0,3.45);},
tl=>{const {c5_0,c5_1}=W;out(tl,[...W.s4],0,.35);inn(tl,c5_0,0.50);inn(tl,c5_1,0.80);},
tl=>{const {tb6,r6_0,r6_1,r6_2}=W;out(tl,[...W.s5],0,.35);inn(tl,tb6,0.50);inn(tl,r6_0,0.65);inn(tl,r6_1,0.95);inn(tl,r6_2,1.25);}
];
const N=[
{
"t": "Problem",
"tag": "THE PROBLEM",
"q": "What goes wrong with a naive loop?",
"h": "Loops fail in two ways",
"b": "<p>The agent is told to make the tests pass and simply loops.</p><p>Either it never stops and the cost grows, or it stops early and claims success while tests still fail.</p>",
"k": "A loop needs rules for stopping and checking."
},
{
"t": "Stop",
"tag": "STEP 1",
"q": "When should it stop?",
"h": "Stop conditions",
"b": "<p>Define in advance when the loop ends: success, a turn limit, a cost limit, or being stuck, for example the same error three times.</p><p>The limits are a safety net, not the plan.</p>",
"k": "Decide the exits before starting."
},
{
"t": "Retries",
"tag": "STEP 2",
"q": "What should happen after a failure?",
"h": "Retries",
"b": "<p>Some errors are temporary, like a timeout. Retry them after a short wait.</p><p>A real failure, like a failing assertion, needs a different approach, not the same step again.</p>",
"k": "Retry temporary errors; rethink real ones."
},
{
"t": "Verify",
"tag": "STEP 3",
"q": "How do we know it is done?",
"h": "Verification steps",
"b": "<p>When the model says done, run the real check: the tests.</p><p>If they fail, the claim was wrong and the loop continues with the failure output.</p>",
"k": "Trust the check, not the claim."
},
{
"t": "Shape",
"tag": "STEP 4",
"q": "What does the whole loop look like?",
"h": "The designed loop",
"b": "<p>Each turn: try a step, check, then decide whether to stop, retry or change approach.</p><p>Counters for turns and cost run alongside.</p>",
"k": "Try, check, decide."
},
{
"t": "Give up",
"tag": "STEP 5",
"q": "What if it cannot succeed?",
"h": "Failing well",
"b": "<p>When a limit is hit, the agent should report what it tried, the last error and what it suggests.</p><p>A clear hand-off to a person beats a silent stop.</p>",
"k": "A good failure report is part of the design."
},
{
"t": "Solved",
"tag": "PROBLEM SOLVED",
"q": "How does our agent behave now?",
"h": "Pass, then stop",
"b": "<p>Attempt 1 and 2 fail and each failure is read. Attempt 3 passes the real test run, so the loop stops.</p><p>If it had reached the limit it would have reported instead.</p>",
"k": "Stops, retries and checks make a loop trustworthy.",
"f": "Attempts are an example run."
}
];
const LEARN=["Stop conditions", "Retries", "Verification", "The loop shape", "Giving up", "The attempts"];
const LMAP=[0, 1, 2, 3, 4, 5, 6];
const MQ=[["The model may say done when the work is not", 1, "Right. An external check does not depend on the model's confidence."], ["It makes the loop shorter", 0, "No. It may add a step, but it makes the result trustworthy."], ["It replaces the stop limit", 0, "No. You still need limits as a safety net."]];
