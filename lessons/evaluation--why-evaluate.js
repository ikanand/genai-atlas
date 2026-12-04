/* Running example: a support bot asked "How do I get a refund?" (policy in this example: 30 days). All counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
function buildWorld(){resetWorld();
W.q=pill(svg,"User asks: How do I get a refund?",{fs:15,icon:"message-square"});S(W.q,{x:300,y:60});
/* step 1: three different answers */
const AN=[["Run 1","Refunds within 30 days, in Orders.","check",GOOD],["Run 2","Please contact us, we will look.","minus","#b45309"],["Run 3","Refunds are possible within 90 days.","x",BAD]];
W.an=AN.map((a,i)=>{const g=mk("g",{},svg),y=110+i*82;box(g,50,y,500,66,{flat:1});txt(g,70,y+26,a[0],{fs:12,fill:MUTE,wt:600});txt(g,70,y+50,a[1],{fs:15,wt:600});ic(g,a[2],516,y+33,26,a[3]);return g});
W.same=pill(svg,"same question, same prompt, three different answers",{fs:13.5,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.same,{x:300,y:392});
W.same2=txt(svg,300,430,"Run 3 is wrong: our example policy says 30 days.",{fs:13,fill:MUTE,a:"middle"});
/* step 2: five tries */
const R5=[1,1,0,1,0];W.r5=R5.map((v,i)=>{const g=mk("g",{},svg),x=70+i*92;box(g,x,150,80,100,{flat:1,fill:v?GREENBG:AMBER,stroke:v?GOOD:BAD});txt(g,x+40,182,"run "+(i+1),{fs:13,a:"middle",wt:600});ic(g,v?"check":"x",x+40,222,30,v?GOOD:BAD);return g});
W.sc5=txt(svg,300,320,"0 of 5",{fs:34,wt:700,a:"middle"});W.sc5b=txt(svg,300,352,"passed",{fs:14,fill:MUTE,a:"middle"});
W.n5=txt(svg,300,410,"One try tells you almost nothing: the model picks words with some",{fs:13,fill:MUTE,a:"middle"});W.n5b=txt(svg,300,432,"chance, so the same prompt can pass today and fail a minute later.",{fs:13,fill:MUTE,a:"middle"});
W.n5c=txt(svg,300,470,"So we measure many tries and count.",{fs:14,wt:700,a:"middle"});
/* step 3: grid of 20 questions */
const GR=[1,1,0,1,1,1,0,1,1,1,1,0,1,1,0,1,1,0,1,1];W.gr=GR.map((v,i)=>{const r=Math.floor(i/5),c=i%5,g=mk("g",{},svg),x=105+c*72,y=110+r*72;box(g,x,y,60,60,{flat:1,rx:8,fill:v?"#cfe5b4":"#f6c9c4",stroke:v?GOOD:BAD});txt(g,x+30,y+37,String(i+1),{fs:14,a:"middle",fill:MUTE,wt:600});return g});
W.pr=txt(svg,300,450,"0 of 20 passed",{fs:22,wt:700,a:"middle"});W.pr2=txt(svg,300,490,"0%",{fs:36,wt:700,a:"middle",fill:GOOD});W.pr3=txt(svg,300,525,"20 test questions, each marked pass or fail (example)",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: compare A and B on 20 */
W.cp=mk("g",{},svg);box(W.cp,40,110,520,250);txt(W.cp,60,140,"Pass rate on the same 20 questions (example)",{fs:12,fill:MUTE,wt:600});
const CMP=[["Prompt A (current)",70,"#6aa5d6"],["Prompt B (new)",80,GOOD]];W.cb=CMP.map((c,i)=>{const y=190+i*80;txt(W.cp,60,y,c[0],{fs:15,wt:700});mk("rect",{x:60,y:y+14,width:400,height:20,rx:6,fill:"#e8dfd2"},W.cp);const f=mk("rect",{x:60,y:y+14,width:0,height:20,rx:6,fill:c[2]},W.cp);const t=txt(W.cp,540,y+30,"0%",{fs:20,wt:700,a:"end"});return{f,t,v:c[1]}});
W.cn=txt(svg,300,400,"The gap is 2 questions out of 20.",{fs:16,wt:700,a:"middle"});W.cn2=txt(svg,300,430,"A few lucky or unlucky answers could create that gap,",{fs:13,fill:MUTE,a:"middle"});W.cn3=txt(svg,300,452,"so we cannot say B is better yet.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: bigger set */
W.bg=mk("g",{},svg);box(W.bg,40,110,520,250);txt(W.bg,60,140,"Pass rate on 200 questions (example)",{fs:12,fill:MUTE,wt:600});
const BIG=[["Prompt A (current)",70,"#6aa5d6",140],["Prompt B (new)",79,GOOD,158]];W.bb=BIG.map((c,i)=>{const y=190+i*80;txt(W.bg,60,y,c[0],{fs:15,wt:700});mk("rect",{x:60,y:y+14,width:400,height:20,rx:6,fill:"#e8dfd2"},W.bg);const f=mk("rect",{x:60,y:y+14,width:0,height:20,rx:6,fill:c[2]},W.bg);const t=txt(W.bg,540,y+30,"0%",{fs:20,wt:700,a:"end"});txt(W.bg,470,y+30,c[3]+"/200",{fs:12,fill:MUTE,a:"end"});return{f,t,v:c[1]}});
W.bn=txt(svg,300,400,"Now the gap is 18 questions out of 200.",{fs:16,wt:700,a:"middle"});W.bn2=txt(svg,300,430,"More questions make a gap much harder to explain by luck.",{fs:13,fill:MUTE,a:"middle"});W.bn3=txt(svg,300,452,"The questions must be ones real users ask.",{fs:13,fill:MUTE,a:"middle"});
/* step 6: release gate flow */
const NODES=[["Change","git-branch",70,"#dbe7ff"],["Run eval","gauge",215,"#dbe7ff"],["Gate","shield-check",360,"#fde68a"]];
W.fl=NODES.map(n=>{const g=pill(svg,n[0],{fs:15,icon:n[1],fill:n[3]});S(g,{x:n[2],y:200});return g});
W.fa=[[120,200,158,200],[272,200,308,200]].map(a=>arrow(svg,a[0],a[1],a[2],a[3]));
W.ship=pill(svg,"Ship",{fs:15,icon:"rocket",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.ship,{x:500,y:150});
W.blk=pill(svg,"Blocked",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.blk,{x:500,y:260});
W.ga1=arrow(svg,396,188,456,158,{stroke:GOOD});W.ga2=arrow(svg,396,212,452,250,{stroke:BAD});
W.rule=mk("g",{},svg);box(W.rule,60,320,480,130,{flat:1});txt(W.rule,80,350,"Example gate rule",{fs:12,fill:MUTE,wt:600});txt(W.rule,80,382,"Pass rate at least as high as the current prompt",{fs:14,wt:600});txt(W.rule,80,410,"and no new failures on the safety questions",{fs:14,wt:600});
/* step 7: recap */
W.rc=mk("g",{},svg);box(W.rc,40,110,520,290);const RC=[["1","Same question gives different answers","shuffle"],["2","So run many questions and count","list-checks"],["3","Compare A and B on the same set","scale"],["4","Gate the release on the numbers","shield-check"]];
RC.forEach((r,i)=>{const y=150+i*60;ic(W.rc,r[2],76,y,22,"#2b2621");txt(W.rc,104,y+5,r[1],{fs:14.5,wt:600})});
W.fin=pill(svg,"Prompt B: 79% vs 70%, so it ships",{fs:15,icon:"rocket",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fin,{x:300,y:470});
hid(W.q,...W.an,W.same,W.same2,...W.r5,W.sc5,W.sc5b,W.n5,W.n5b,W.n5c,...W.gr,W.pr,W.pr2,W.pr3,W.cp,W.cn,W.cn2,W.cn3,W.bg,W.bn,W.bn2,W.bn3,...W.fl,...W.fa,W.ship,W.blk,W.ga1,W.ga2,W.rule,W.rc,W.fin);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{x:300,y0:60});W.an.forEach((g,i)=>inn(tl,g,1.2+i*.9));inn(tl,W.same,4.2,{x:300,y0:392});inn(tl,W.same2,5.0)},
tl=>{out(tl,[...W.an,W.same,W.same2],0,.4);W.r5.forEach((g,i)=>inn(tl,g,.6+i*.5));count(tl,W.sc5,0,3,3.4,.8,v=>Math.round(v)+" of 5");tl.to(W.sc5,{autoAlpha:1,duration:.3},3.2);tl.to(W.sc5b,{autoAlpha:1,duration:.3},3.4);inn(tl,W.n5,4.4);inn(tl,W.n5b,4.8);inn(tl,W.n5c,5.8)},
tl=>{out(tl,[W.q,...W.r5,W.sc5,W.sc5b,W.n5,W.n5b,W.n5c],0,.4);W.gr.forEach((g,i)=>inn(tl,g,.5+i*.12));tl.to(W.pr,{autoAlpha:1,duration:.3},3.2);count(tl,W.pr,0,14,3.2,.9,v=>Math.round(v)+" of 20 passed");tl.to(W.pr2,{autoAlpha:1,duration:.3},4.2);count(tl,W.pr2,0,70,4.2,.8,v=>Math.round(v)+"%");inn(tl,W.pr3,5.2)},
tl=>{out(tl,[...W.gr,W.pr,W.pr2,W.pr3],0,.4);tl.to(W.cp,{autoAlpha:1,duration:.5},.6);W.cb.forEach((b,i)=>{const at=1.2+i*1.2;tl.to(b.f,{attr:{width:400*b.v/100},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v)+"%")});inn(tl,W.cn,4.0);inn(tl,W.cn2,4.6);inn(tl,W.cn3,5.0)},
tl=>{out(tl,[W.cp,W.cn,W.cn2,W.cn3],0,.4);tl.to(W.bg,{autoAlpha:1,duration:.5},.6);W.bb.forEach((b,i)=>{const at=1.2+i*1.2;tl.to(b.f,{attr:{width:400*b.v/100},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v)+"%")});inn(tl,W.bn,4.0);inn(tl,W.bn2,4.6);inn(tl,W.bn3,5.0)},
tl=>{out(tl,[W.bg,W.bn,W.bn2,W.bn3],0,.4);W.fl.forEach((g,i)=>inn(tl,g,.6+i*.6,{x:[70,215,360][i],y0:200}));W.fa.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.0+i*.6));tl.to([W.ga1,W.ga2],{autoAlpha:1,duration:.4},2.6);inn(tl,W.ship,3.0,{x:500,y0:150});inn(tl,W.blk,3.3,{x:500,y0:260});inn(tl,W.rule,4.2)},
tl=>{out(tl,[...W.fl,...W.fa,W.ship,W.blk,W.ga1,W.ga2,W.rule],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);inn(tl,W.fin,2.4,{x:300,y0:470})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is one answer not enough to judge a prompt?",h:"The same question gets different answers",b:`<p>Our support bot is asked <b>"How do I get a refund?"</b> three times with the same prompt. It answers correctly, vaguely and wrongly.</p><p>A teammate says the new prompt "feels better". How would we know?</p>`,k:"A language model can answer the same question differently each time.",f:"Answers are made-up examples. The example policy says refunds are allowed within 30 days."},
{t:"Chance",tag:"STEP 1",q:"How big is the effect of chance?",h:"One try can pass or fail by luck",b:`<p>We ask the same question 5 times. The model chooses each next word with some chance (called <b>sampling</b>), so 3 runs pass and 2 fail.</p><p>Whether we saw a pass or a fail first was luck. We need many tries.</p>`,k:"A single try is an anecdote. Count many tries instead.",f:"Sampling settings such as temperature are covered in the Temperature lesson. The 3 of 5 here is an example."},
{t:"Count",tag:"STEP 2",q:"What do we count?",h:"Run many questions and count passes",b:`<p>Write down 20 questions real users ask. Run the bot on each and mark every answer <b>pass</b> or <b>fail</b>.</p><p>14 passes out of 20 gives a <b>pass rate</b> of 70%. Now quality is a number we can write down.</p>`,k:"A pass rate turns \"it feels fine\" into a number.",f:"The 14 of 20 is an example."},
{t:"Compare",tag:"STEP 3",q:"Is the new prompt better than the old one?",h:"Compare versions on the same questions",b:`<p>Run <b>prompt A</b> (current) and <b>prompt B</b> (new) on the same 20 questions. A scores 70% and B scores 80%.</p><p>That gap is only 2 questions. Luck alone could produce it.</p>`,k:"Compare versions on the same test set, and look at how big the gap is.",f:"Scores are examples."},
{t:"Bigger set",tag:"STEP 4",q:"How do we trust a gap?",h:"More questions make the gap more trustworthy",b:`<p>On 200 questions, A passes 140 (70%) and B passes 158 (79%). The gap is now 18 questions.</p><p>A bigger set is harder to fool by luck, but only if the questions look like real traffic.</p>`,k:"A small gap on a small set is noise. A larger set shows what is real.",f:"Numbers are examples. Building the question set is covered in Golden datasets."},
{t:"Gate",tag:"STEP 5",q:"How do we stop a worse version from shipping?",h:"A release gate checks the numbers",b:`<p>Every change runs the evaluation first. A <b>release gate</b> is a rule on the result, for example: at least as good as today and no new safety failures.</p><p>If the rule fails, the release is blocked.</p>`,k:"A gate makes the numbers decide, not the mood of the day.",f:"The rule is an example. Wiring it into your pipeline is covered in Regression tests and eval gates."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we answer \"is B better?\"",h:"We measured it",b:`<p>Instead of one lucky answer, we ran 200 questions on both prompts. B passed 79% and A passed 70%.</p><p>B beats the current prompt, passes the gate and ships. The next change gets the same test.</p>`,k:"Evaluation: many questions, one number, one rule.",f:"Numbers are examples."}];
const LEARN=["Why one answer proves nothing","What a pass rate is","How to compare two versions","Why the size of the test set matters","What a release gate does"];
const LMAP=[0,1,2,3,4,4,5];
const MQ=[["Run many test questions, compare pass rates, and check the gap is real",1,"Right. Many questions on the same set, then a rule, beat a feeling."],["Ask the model once and read the answer carefully",0,"No. One answer can be a lucky or unlucky draw."],["Ship it and wait for complaints",0,"No. That finds problems after users are hurt."]];
