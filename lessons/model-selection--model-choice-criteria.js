/* Running example: a team that summarises support emails must pick one of three models. All scores, prices and times are made-up examples. */
const MC=["#4b6cb7","#3f7a22","#b4561c"],MN=["Model A","Model B","Model C"];
function barPanel(title,icon,rows,maxV,fmt,note){const g={};g.p=panel(svg,40,100,520,290,title,icon);g.rows=rows.map((v,i)=>{const y=190+i*66;const e=mk("g",{},g.p);txt(e,60,y+5,MN[i],{fs:15,wt:700});mk("rect",{x:150,y:y-12,width:290,height:24,rx:6,fill:"#e8dfd2"},e);const f=mk("rect",{x:150,y:y-12,width:0,height:24,rx:6,fill:MC[i]},e);const t=txt(e,540,y+6,"",{fs:18,wt:700,a:"end"});t.textContent=fmt(0);return{f,t,v,w:290*v/maxV}});g.n=note.map((s,i)=>txt(svg,300,430+i*24,s,{fs:13,fill:MUTE,a:"middle"}));return g}
function showBars(tl,g,prev){out(tl,prev,0,.4);tl.to(g.p,{autoAlpha:1,duration:.5},.5);g.rows.forEach((r,i)=>{const at=1.2+i*.9;tl.to(r.f,{attr:{width:r.w},duration:.8,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.8,g.fmt)});g.n.forEach((t,i)=>inn(tl,t,4.4+i*.6))}
let G=[];
function buildWorld(){resetWorld();
W.task=pill(svg,"Task: summarise support emails",{fs:17,icon:"mail",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.task,{x:300,y:70});
W.cards=MN.map((n,i)=>{const g=mk("g",{},svg);box(g,0,0,150,150);mk("rect",{x:0,y:0,width:150,height:40,rx:12,fill:"#4b4339",stroke:EDGE,"stroke-width":1.8},g);mk("rect",{x:1,y:26,width:148,height:14,fill:"#4b4339"},g);txt(g,75,26,n,{fs:16,wt:700,a:"middle",fill:"#fffaf3"});txt(g,75,84,"a candidate",{fs:13,fill:MUTE,a:"middle"});txt(g,75,108,"model",{fs:13,fill:MUTE,a:"middle"});S(g,{x:40+i*180,y:150});return g});
W.p0=txt(svg,300,360,"Three models could do the job.",{fs:15,wt:700,a:"middle"});
W.p1=txt(svg,300,390,"Which one is right depends on what we need.",{fs:13.5,fill:MUTE,a:"middle"});
const B1=barPanel("Quality: emails summarised well, out of 20","clipboard-check",[18,15,12],20,v=>Math.round(v)+"/20",["A reviewer accepted or rejected each summary.","Quality is measured on our own emails, not on a public score."]);B1.fmt=v=>Math.round(v)+"/20";
const B2=barPanel("Cost per 1,000 emails (example prices)","coins",[12,4,1],12,v=>"$"+Math.round(v),["Cost = tokens in × input price + tokens out × output price.","Same emails, very different bills."]);B2.fmt=v=>"$"+Math.round(v);
const B3=barPanel("Seconds until the reply is complete","timer",[3,1.4,.8],3,v=>v.toFixed(1)+"s",["Latency is the wait for the answer.","A chat user feels it; a nightly batch job barely does."]);B3.fmt=v=>v.toFixed(1)+"s";
W.B=[B1,B2,B3];
/* step 4 context */
W.cx=panel(svg,40,100,520,290,"Does it fit our longest thread","file-text");
txt(W.cx,60,172,"Our longest thread is about 30,000 tokens",{fs:13.5,fill:MUTE,wt:600});
const CTX=[["128k",1],["32k",1],["8k",0]];
W.cxr=CTX.map((c,i)=>{const y=215+i*52;const e=mk("g",{},W.cx);txt(e,60,y+5,MN[i],{fs:15,wt:700});txt(e,200,y+5,"window "+c[0],{fs:15});const p=pill(e,c[1]?"fits":"too small",{fs:14,icon:c[1]?"check":"x",fill:c[1]?GREENBG:"#fde9d6",stroke:c[1]?GOOD:BAD,tc:c[1]?"#2c4a17":BAD,ic:c[1]?GOOD:BAD});S(p,{x:450,y:y});return e});
W.cxi=mk("g",{},W.cx);txt(W.cxi,60,372,"Image input: none of them reads images, and we do not need it.",{fs:12,fill:MUTE});
W.cxn=txt(svg,300,430,"Context window and modalities are limits, not scores:",{fs:13,fill:MUTE,a:"middle"});
W.cxn2=txt(svg,300,454,"a model that cannot hold the thread is out, however good it is.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 region */
W.rg=panel(svg,40,100,520,290,"Can it run in our EU region","map-pin");
txt(W.rg,60,172,"Contract: customer data must stay in the EU (example)",{fs:13.5,fill:MUTE,wt:600});
const RG=[["not offered in the EU",0],["EU region available",1],["EU region available",1]];
W.rgr=RG.map((c,i)=>{const y=215+i*52;const e=mk("g",{},W.rg);txt(e,60,y+5,MN[i],{fs:15,wt:700});const p=pill(e,c[0],{fs:13.5,icon:c[1]?"check":"x",fill:c[1]?GREENBG:"#fde9d6",stroke:c[1]?GOOD:BAD,tc:c[1]?"#2c4a17":BAD,ic:c[1]?GOOD:BAD});S(p,{x:390,y:y});return e});
W.rgn=txt(svg,300,430,"Region, privacy and legal rules decide where data may go.",{fs:13,fill:MUTE,a:"middle"});
W.rgn2=txt(svg,300,454,"Check this early: it removes options before you compare anything else.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 scorecard */
W.sc=panel(svg,30,100,540,290,"Scorecard (example numbers)","table-2");
const HD=["Quality","Cost","Speed","Context","Region"];W.scc=HD.map((h,i)=>txt(W.sc,190+i*80,170,h,{fs:12,fill:MUTE,wt:600,a:"middle"}));
const VAL=[["18/20","$12","3.0s","128k","no EU"],["15/20","$4","1.4s","32k","EU ok"],["12/20","$1","0.8s","8k","EU ok"]];const BADC=[[0,0,0,0,1],[0,0,0,0,0],[0,0,0,1,0]];
const RB=["#fde9d6","#cfe5b4","#fde9d6"];
W.scr=VAL.map((r,i)=>{const y=210+i*56;const e=mk("g",{},W.sc);mk("rect",{x:44,y:y-22,width:512,height:44,rx:8,fill:RB[i],"fill-opacity":.8},e);txt(e,58,y+5,MN[i],{fs:14,wt:700});r.forEach((v,j)=>txt(e,190+j*80,y+5,v,{fs:14,wt:700,a:"middle",fill:BADC[i][j]?BAD:TXT}));return e});
W.v=pill(svg,"Model B passes every must-have",{fs:16,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.v,{x:300,y:440});
W.vn=txt(svg,300,484,"A fails on region, C on context. B is left, with good quality.",{fs:13,fill:MUTE,a:"middle"});
W.vn2=txt(svg,300,508,"Must-haves filter first. Then compare quality, cost and speed.",{fs:13,fill:MUTE,a:"middle"});
hid(W.task,...W.cards,W.p0,W.p1,...W.B.map(b=>[b.p,...b.n]),W.cx,W.cxi,W.cxn,W.cxn2,W.rg,W.rgn,W.rgn2,W.sc,W.v,W.vn,W.vn2);
S(W.scr,{autoAlpha:0});S(W.scc,{autoAlpha:0});S(W.cxr,{autoAlpha:0});S(W.rgr,{autoAlpha:0});
}
const STEPS=[
tl=>{inn(tl,W.task,.3,{y0:70});W.cards.forEach((c,i)=>tl.fromTo(c,{autoAlpha:0,y:170},{autoAlpha:1,y:150,duration:.5},1+i*.4));inn(tl,W.p0,3);inn(tl,W.p1,3.6)},
tl=>{out(tl,[...W.cards,W.p0,W.p1],0,.4);showBars(tl,W.B[0],[]);out(tl,[W.task],0,.4)},
tl=>{showBars(tl,W.B[1],[W.B[0].p,...W.B[0].n])},
tl=>{showBars(tl,W.B[2],[W.B[1].p,...W.B[1].n])},
tl=>{out(tl,[W.B[2].p,...W.B[2].n],0,.4);tl.to(W.cx,{autoAlpha:1,duration:.5},.5);tl.to(W.cxr,{autoAlpha:1,duration:.4,stagger:.5},1.2);tl.to(W.cxi,{autoAlpha:1,duration:.4},3.2);inn(tl,W.cxn,4);inn(tl,W.cxn2,4.5)},
tl=>{out(tl,[W.cx,W.cxr,W.cxi,W.cxn,W.cxn2],0,.4);tl.to(W.rg,{autoAlpha:1,duration:.5},.5);tl.to(W.rgr,{autoAlpha:1,duration:.4,stagger:.5},1.2);inn(tl,W.rgn,3.4);inn(tl,W.rgn2,3.9)},
tl=>{out(tl,[W.rg,W.rgr,W.rgn,W.rgn2],0,.4);tl.to(W.sc,{autoAlpha:1,duration:.5},.5);tl.to(W.scc,{autoAlpha:1,duration:.4},1);tl.to(W.scr,{autoAlpha:1,duration:.4,stagger:.5},1.4);inn(tl,W.v,3.6,{y0:440});inn(tl,W.vn,4.4);inn(tl,W.vn2,4.9)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Our team must summarise support emails. Which model?",h:"Three models, one job",b:`<p>Our team wants a model to <b>summarise support emails</b>. Three models could do it, called A, B and C.</p><p>They differ in many ways. Which things should decide the pick?</p>`,k:"Choosing a model means weighing several criteria, not one score."},
{t:"Quality",tag:"STEP 1",q:"Which model does the job best?",h:"Quality on your own test set",b:`<p>Take 20 real emails. A reviewer checks each summary and accepts or rejects it. A gets 18, B gets 15, C gets 12.</p><p>A <b>test set</b> is a fixed set of examples you reuse to compare models.</p>`,k:"Quality is the share of your own examples a model gets right.",f:"All scores in this lesson are made-up examples."},
{t:"Cost",tag:"STEP 2",q:"What does that quality cost?",h:"Cost per token adds up",b:`<p>Providers charge per <b>token</b>, the small pieces of text a model reads and writes (covered in Token). The price has two parts: tokens in and tokens out.</p><p>For 1,000 emails, A costs $12, B $4 and C $1.</p>`,k:"Multiply tokens by price, then by how many requests you expect.",f:"Prices are examples. Real prices differ by model and change over time."},
{t:"Latency",tag:"STEP 3",q:"How long does the user wait?",h:"Latency is the wait",b:`<p><b>Latency</b> is the time from sending a request to getting the answer. Here A takes 3.0 seconds, B 1.4 and C 0.8.</p><p>A person waiting in a chat feels this. A nightly batch job does not.</p>`,k:"Bigger models are usually slower. Decide how much waiting is acceptable.",f:"Times are examples. Measure on your own prompts and traffic."},
{t:"Limits",tag:"STEP 4",q:"Can it even take our input?",h:"Context window and modalities",b:`<p>The <b>context window</b> is how much text fits in one request (covered in Context window). Our longest thread is about 30,000 tokens, so C, with 8,000, is out.</p><p>A <b>modality</b> is a kind of input, such as images. We only send text, so image support does not matter here.</p>`,k:"A limit is pass or fail. Only the limits you actually need count.",f:"Window sizes are examples."},
{t:"Region",tag:"STEP 5",q:"Are we allowed to use it?",h:"Region and compliance",b:`<p>Our contract says customer data must stay in the EU. Model A is not offered in an EU region, so it is out.</p><p>Rules about where data may go, who may see it and how long it is kept can remove a model before quality even matters.</p>`,k:"Check legal and data rules first. They remove options early.",f:"The contract rule is an example. Your rules will differ."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which model do we pick?",h:"Filter, then compare",b:`<p>A fails on region and C fails on context. B passes both, and its quality (15 of 20) is good enough at a low cost.</p><p>We picked B by dropping what cannot work, then trading quality, cost and speed.</p>`,k:"Must-haves first, then trade off quality, cost and speed on your own test set.",f:"Numbers are examples. A model that wins today may not win after a re-test."}];
const LEARN=["Why one score is not enough","Measuring quality on your own test set","How token cost adds up","What latency is","Context window and modality limits","Region and compliance rules"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Drop models that fail a must-have, then compare quality, cost and speed on your own examples",1,"Right. Limits remove options; the test set ranks the rest."],["Pick the model with the highest public score",0,"No. A public score may not match your task, your limits or your budget."],["Pick the cheapest model",0,"No. Cheap but low quality can cost more in rework."]];
