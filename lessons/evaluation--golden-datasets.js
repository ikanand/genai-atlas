/* Running example: the support bot from "Why evaluate". Questions, answers and counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
function buildWorld(){resetWorld();
/* step 0: neat vs messy */
W.dv=panel(svg,30,90,260,220,"Written by the developer","user-round");W.rl=panel(svg,310,90,260,220,"Sent by real customers","users",{head:"#fde68a"});
["How do I get a refund?","What is the return window?","Where is my order?"].forEach((s,i)=>txt(W.dv,48,150+i*48,s,{fs:13}));
["refund?? its broken","sent back, where is my $$","return after 40 days?"].forEach((s,i)=>txt(W.rl,328,150+i*48,s,{fs:13}));
W.r1=pill(svg,"Bot passes the neat ones",{fs:14,icon:"check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.r1,{x:160,y:370});
W.r2=pill(svg,"and fails the messy ones",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.r2,{x:440,y:370});
W.r3=txt(svg,300,440,"A test set must look like what users really send.",{fs:14,wt:700,a:"middle"});
/* step 1: collect */
const SRC=[["Support tickets","ticket"],["Chat logs","messages-square"],["Search box","search"]];
W.src=SRC.map((s,i)=>{const g=pill(svg,s[0],{fs:14,icon:s[1],fill:"#dbe7ff"});S(g,{x:110,y:160+i*90});return g});
W.sa=SRC.map((s,i)=>arrow(svg,190,160+i*90,258,215+i*30-30+30,{}));
W.ql=panel(svg,260,100,310,300,"Collected questions","list");
const QS=["refund?? its broken","sent back, where is my $$","return after 40 days?","how long does refund take","cant log in since update","parcel says delivered, no parcel"];
W.qr=QS.map((s,i)=>{const g=mk("g",{},svg);mk("rect",{x:274,y:150+i*38,width:282,height:30,rx:6,fill:"#f3ebdd"},g);txt(g,284,170+i*38,s,{fs:12.5});return g});
W.pv=pill(svg,"remove names and card numbers first",{fs:13,icon:"shield",fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.pv,{x:300,y:450});
/* step 2: expected answers */
W.tb=panel(svg,30,90,540,300,"Golden dataset (example rows)","table-2");
txt(W.tb,50,150,"Question",{fs:12,fill:MUTE,wt:600});txt(W.tb,300,150,"Expected answer (the facts)",{fs:12,fill:MUTE,wt:600});
const EX=[["return after 40 days?","No. Window is 30 days."],["sent back, where is my $$","Refund after item arrives."],["refund?? its broken","Refund or replacement."],["how long does refund take","5 to 10 days (example)."]];
W.er=EX.map((r,i)=>{const g=mk("g",{},svg),y=185+i*48;mk("rect",{x:44,y:y-4,width:512,height:38,rx:6,fill:i%2?"#f3ebdd":"#fbf5ea"},g);txt(g,54,y+20,r[0],{fs:13});txt(g,300,y+20,r[1],{fs:13,wt:600});return g});
W.en=txt(svg,300,430,"The expected answer is the facts a good answer must contain,",{fs:13,fill:MUTE,a:"middle"});W.en2=txt(svg,300,452,"not one exact wording. Experts or the support team write them.",{fs:13,fill:MUTE,a:"middle"});
/* step 3: coverage */
W.cv=panel(svg,30,90,540,290,"Cases per topic (example)","layout-grid");
const CV=[["Refunds",40,"#6aa5d6"],["Shipping",32,"#6aa5d6"],["Account",18,"#6aa5d6"],["Damaged item",0,BAD]];
W.cb=CV.map((c,i)=>{const y=162+i*52;txt(W.cv,50,y,c[0],{fs:14,wt:700});mk("rect",{x:190,y:y-16,width:300,height:20,rx:6,fill:"#e8dfd2"},W.cv);const f=mk("rect",{x:190,y:y-16,width:0,height:20,rx:6,fill:c[2]},W.cv);const t=txt(W.cv,550,y,"0",{fs:16,wt:700,a:"end"});return{f,t,v:c[1]}});
W.gp=pill(svg,"no damaged-item cases: untested area",{fs:14,icon:"triangle-alert",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.gp,{x:300,y:430});
W.gp2=txt(svg,300,475,"Aim for every topic, and for easy and hard cases in each.",{fs:13,fill:MUTE,a:"middle"});
/* step 4: keep fresh */
W.f1=pill(svg,"Failure in production",{fs:14,icon:"triangle-alert",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.f1,{x:150,y:150});
W.f2=pill(svg,"New row added",{fs:14,icon:"plus",fill:"#dbe7ff"});S(W.f2,{x:450,y:150});
W.f3=pill(svg,"Golden set v2",{fs:14,icon:"database",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.f3,{x:300,y:300});
W.fa1=arrow(svg,250,150,350,150);W.fa2=arrow(svg,420,172,340,278);W.fv=txt(svg,300,342,"90 cases become 96 (example)",{fs:13,fill:MUTE,a:"middle"});
W.fr=mk("g",{},svg);box(W.fr,60,390,480,100,{flat:1});txt(W.fr,80,422,"Every month",{fs:12,fill:MUTE,wt:600});txt(W.fr,80,450,"Remove cases whose policy changed. Keep the rest.",{fs:14,wt:600});txt(W.fr,80,474,"Old cases stay as a check against going backwards.",{fs:13,fill:MUTE});
/* step 5: recap */
W.rc=mk("g",{},svg);box(W.rc,40,100,520,300);const RC=[["file-text","Real questions from tickets and logs"],["list-checks","Expected answer written for each"],["layout-grid","Every topic and difficulty covered"],["refresh-cw","New failures added over time"]];RC.forEach((r,i)=>{ic(W.rc,r[0],76,150+i*62,22,"#2b2621");txt(W.rc,104,155+i*62,r[1],{fs:14.5,wt:600})});
W.fin=pill(svg,"96 cases: the test set prompt B must pass",{fs:14.5,icon:"database",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fin,{x:300,y:460});
hid(W.dv,W.rl,W.r1,W.r2,W.r3,...W.src,...W.sa,W.ql,...W.qr,W.pv,W.tb,...W.er,W.en,W.en2,W.cv,W.gp,W.gp2,W.f1,W.f2,W.f3,W.fa1,W.fa2,W.fv,W.fr,W.rc,W.fin);
}
const STEPS=[
tl=>{inn(tl,W.dv,.4);inn(tl,W.rl,1.2);inn(tl,W.r1,3.2,{x:160,y0:370});inn(tl,W.r2,4.0,{x:440,y0:370});inn(tl,W.r3,5.2)},
tl=>{out(tl,[W.dv,W.rl,W.r1,W.r2,W.r3],0,.4);W.src.forEach((g,i)=>inn(tl,g,.6+i*.3,{x:110,y0:160+i*90}));tl.to(W.ql,{autoAlpha:1,duration:.5},1.2);W.sa.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.4+i*.2));W.qr.forEach((g,i)=>inn(tl,g,2.0+i*.4));inn(tl,W.pv,5.0,{x:300,y0:450})},
tl=>{out(tl,[...W.src,...W.sa,W.ql,...W.qr,W.pv],0,.4);tl.to(W.tb,{autoAlpha:1,duration:.5},.5);W.er.forEach((g,i)=>inn(tl,g,1.0+i*.7));inn(tl,W.en,4.6);inn(tl,W.en2,5.0)},
tl=>{out(tl,[W.tb,...W.er,W.en,W.en2],0,.4);tl.to(W.cv,{autoAlpha:1,duration:.5},.5);W.cb.forEach((b,i)=>{const at=1.0+i*.7;tl.to(b.f,{attr:{width:300*b.v/40},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v))});inn(tl,W.gp,4.4,{x:300,y0:430});inn(tl,W.gp2,5.2)},
tl=>{out(tl,[W.cv,W.gp,W.gp2],0,.4);inn(tl,W.f1,.6,{x:150,y0:150});tl.to(W.fa1,{autoAlpha:1,duration:.4},1.4);inn(tl,W.f2,1.8,{x:450,y0:150});tl.to(W.fa2,{autoAlpha:1,duration:.4},2.8);inn(tl,W.f3,3.2,{x:300,y0:300});inn(tl,W.fv,4.0);inn(tl,W.fr,4.8)},
tl=>{out(tl,[W.f1,W.f2,W.f3,W.fa1,W.fa2,W.fv,W.fr],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);inn(tl,W.fin,2.2,{x:300,y0:460})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why did the bot pass every test and still fail customers?",h:"Our test questions are too neat",b:`<p>The developer wrote the test questions: clean, polite and complete. Real customers write "refund?? its broken".</p><p>The bot passes the neat ones and fails the messy ones, so the test says "fine" when it is not.</p>`,k:"A test set only helps if it looks like real use.",f:"Messages are made-up examples."},
{t:"Collect",tag:"STEP 1",q:"Where do realistic questions come from?",h:"Collect questions from real use",b:`<p>Pull them from support tickets, chat logs and the search box. Each real message becomes one test question.</p><p>Remove names, card numbers and other private details before you store them.</p>`,k:"Start from what users really wrote.",f:"Which sources you have depends on the product. A new product with no users yet can start with questions written by the team, then replace them with real ones."},
{t:"Expected answers",tag:"STEP 2",q:"How do we know if the answer is right?",h:"Write the expected answer for each question",b:`<p>Next to every question, write the facts a good answer must contain, for example "No. The window is 30 days."</p><p>This table of questions and expected answers is a <b>golden dataset</b>: the set you trust and score against.</p>`,k:"Golden dataset: real questions paired with answers you trust.",f:"Rows and answers are examples. Write the facts, not one exact sentence, because good answers can be worded many ways."},
{t:"Coverage",tag:"STEP 3",q:"Does it cover everything users ask?",h:"Check coverage by topic",b:`<p>Count the cases per topic. Here refunds, shipping and account questions have cases, but damaged items have none.</p><p>Nobody tests that area, so a failure there would stay hidden. Add cases until each topic, easy and hard, is covered.</p>`,k:"Coverage shows which areas the test never looks at.",f:"Counts are examples."},
{t:"Keep fresh",tag:"STEP 4",q:"What happens when things change?",h:"Keep the set fresh",b:`<p>Real users keep finding new failures. Each one becomes a new row, so the set grows from 90 to 96 cases.</p><p>Review it every month: remove cases whose policy changed, and keep the rest as a guard against going backwards.</p>`,k:"A golden dataset is maintained, not finished.",f:"Case counts are examples. Finding which failures to add is covered in Error analysis."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we test the new prompt on?",h:"A test set that looks like real users",b:`<p>Real messy questions, an expected answer for each, every topic covered, and new failures added over time.</p><p>Now a pass rate means something: it is the share of real questions the bot gets right.</p>`,k:"Real questions, trusted answers, full coverage, kept up to date.",f:"Numbers are examples."}];
const LEARN=["Why neat test questions mislead","Where to collect questions","What an expected answer is","How to check coverage","How to keep the set fresh"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["A set of real questions with trusted expected answers, covering your topics",1,"Right. It is the set you score every change against."],["Questions the developer found interesting",0,"No. They tend to be neat and miss what users really send."],["The public benchmark with the highest score",0,"No. A public benchmark does not cover your own use case."]];
