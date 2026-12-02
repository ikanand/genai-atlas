/* Running example: "3 coffees at $4.50 and 2 muffins at $3.25: what is the total?" Token counts and prices are examples. */
const R=[],H=[];const G=()=>{const g=mk("g",{},svg);R.push(g);return g};const c=e=>(H.push(e),e);
const NT={};const note=(k,g,y,a,b)=>{NT[k]=[c(txt(g,300,y,a,{fs:14,fill:MUTE,a:"middle"}))];if(b)NT[k].push(c(txt(g,300,y+22,b,{fs:14,fill:MUTE,a:"middle"})))};
const Q1="3 coffees at $4.50 and",Q2="2 muffins at $3.25: total?";
const LV=[["low",100,"#1d4ed8"],["medium",800,"#7c3aed"],["high",4000,"#b45309"]];
function qbox(g,y){box(g,60,y,480,76);txt(g,76,y+26,"Question",{fs:12,fill:MUTE,wt:600});txt(g,76,y+50,Q1,{fs:15,wt:600});txt(g,76,y+68,Q2,{fs:15,wt:600})}
function buildWorld(){resetWorld();
/* 0 problem */
W.g0=G();qbox(W.g0,50);W.a0=c(arrow(W.g0,300,128,300,176));
W.m0=c(pill(W.g0,"model answers at once",{fs:14,icon:"zap",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"}));S(W.m0,{x:300,y:200});
W.r0=c(pill(W.g0,"$19.50",{fs:28,fill:"#fde9d6",stroke:BAD,tc:BAD}));S(W.r0,{x:300,y:290});
W.x0=c(pill(W.g0,"wrong: the total is $20.00",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.x0,{x:300,y:350});
note(0,W.g0,410,"A quick answer saves time but can slip on","multi-step sums. The model had no room to work.");
/* 1 thinking */
W.g1=G();qbox(W.g1,40);arrow(W.g1,300,118,300,148);
box(W.g1,60,150,480,150,{fill:"#e4dcf7"});txt(W.g1,76,176,"Thinking tokens (often hidden or summarized)",{fs:12.5,fill:MUTE,wt:600});
W.t1=["3 x 4.50 = 13.50","2 x 3.25 = 6.50","13.50 + 6.50 = 20.00"].map((s,i)=>c(txt(W.g1,80,214+i*30,s,{fs:16,wt:600})));
W.ar1=c(arrow(W.g1,300,302,300,330));
W.r1=c(pill(W.g1,"$20.00",{fs:28,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"}));S(W.r1,{x:300,y:362});
note(1,W.g1,415,"A reasoning model first writes working steps, called","thinking or reasoning tokens, then the final answer.");
/* 2 levels */
W.g2=G();txt(W.g2,300,60,"reasoning effort (names differ by provider)",{fs:13,fill:MUTE,a:"middle",wt:600});
W.lv=LV.map((r,i)=>{const g=c(mk("g",{},W.g2));const y=100+i*88;box(g,40,y,520,68,{flat:1});const p=pill(g,r[0],{fs:15,fill:PAPER,stroke:r[2],tc:r[2]});S(p,{x:100,y:y+34});mk("rect",{x:170,y:y+24,width:290,height:20,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:170,y:y+24,width:0,height:20,rx:5,fill:r[2]},g);const t=txt(g,540,y+40,"0",{fs:15,wt:700,a:"end"});g.f=f;g.t=t;g.v=r[1];return g});
txt(W.g2,300,372,"thinking tokens (example)",{fs:12.5,fill:MUTE,a:"middle"});
note(2,W.g2,420,"One effort setting picks how long the model thinks.","Low for easy questions, high for hard ones.");
/* 3 ignored */
W.g3=G();panel(W.g3,40,50,520,300,"Settings on many reasoning models","sliders-horizontal");
const TB=[["reasoning effort","check","used",GOOD],["temperature","x","often fixed or rejected",BAD],["top_p","x","often fixed or rejected",BAD],["max tokens","alert-circle","limit covers thinking too","#b4561c"]];
W.tb=TB.map((r,i)=>{const g=c(mk("g",{},W.g3));const y=110+i*58;mk("rect",{x:54,y:y-8,width:492,height:46,rx:6,fill:"#fff7ea"},g);txt(g,70,y+20,r[0],{fs:15,wt:700});const e=iconEl(r[1],20);e.setAttribute("x",270);e.setAttribute("y",y+4);e.setAttribute("color",r[3]);g.appendChild(e);txt(g,300,y+20,r[2],{fs:13.5,wt:600,fill:r[3]});return g});
note(3,W.g3,400,"Read your provider's documentation: which settings a","reasoning model accepts differs, and it changes over time.");
/* 4 cost */
W.g4=G();panel(W.g4,40,50,520,260,"Cost of thinking (example $10 per million tokens)","coins");
["effort","tokens","cost"].forEach((h,i)=>txt(W.g4,[64,230,470][i],104,h,{fs:12.5,fill:MUTE,wt:600}));
const CS=["$0.001","$0.008","$0.04"];
W.cs=LV.map((r,i)=>{const g=c(mk("g",{},W.g4));const y=145+i*50;txt(g,64,y+5,r[0],{fs:16,wt:700,fill:r[2]});txt(g,230,y+5,r[1].toLocaleString("en-US"),{fs:16,wt:700});txt(g,470,y+5,CS[i],{fs:16,wt:700});return g});
W.q4=c(pill(W.g4,"thinking tokens are billed like output tokens",{fs:13.5,icon:"receipt",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.q4,{x:300,y:350});
note(4,W.g4,400,"More thinking is slower and costs more. Quality usually rises","too, but with smaller gains at each step up.");
/* 5 solved */
W.g5=G();qbox(W.g5,40);W.e5=c(pill(W.g5,"effort: medium",{fs:15,icon:"brain",fill:"#e4dcf7",stroke:"#7c3aed",tc:"#4c1d95",ic:"#7c3aed"}));S(W.e5,{x:300,y:170});
W.r5=c(pill(W.g5,"$20.00",{fs:28,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"}));S(W.r5,{x:300,y:240});
W.a5=c(arrow(W.g5,300,118,300,144));W.b5=c(arrow(W.g5,300,194,300,208));
W.rule=c(mk("g",{},W.g5));box(W.rule,60,300,480,120,{flat:1});txt(W.rule,76,330,"Rule of thumb",{fs:12.5,fill:MUTE,wt:600});txt(W.rule,76,362,"easy lookup or rewrite  ->  low effort",{fs:14.5,wt:600});txt(W.rule,76,390,"multi-step maths or planning  ->  higher",{fs:14.5,wt:600});
note(5,W.g5,460,"Same question, now correct: the model had room to think.","Raise effort only as far as your tests show you need.");
hid(...R,...H);
}
const rv=(tl,els,at,st=.4)=>tl.to(els,{autoAlpha:1,duration:.5,stagger:st},at);
const STEPS=[
tl=>{tl.to(W.g0,{autoAlpha:1,duration:.4},.2);rv(tl,[W.a0,W.m0],1,.4);tl.fromTo(W.r0,{autoAlpha:0,y:300},{autoAlpha:1,y:290,duration:.5},2.4);rv(tl,W.x0,3.6);rv(tl,NT[0],4.6)},
tl=>{out(tl,[W.g0,W.a0,W.m0,W.r0,W.x0,...NT[0]],0);tl.to(W.g1,{autoAlpha:1,duration:.5},.4);rv(tl,W.t1,1.5,.9);rv(tl,[W.ar1,W.r1],4.4,.5);rv(tl,NT[1],5.6)},
tl=>{out(tl,[W.g1,...W.t1,W.ar1,W.r1,...NT[1]],0);tl.to(W.g2,{autoAlpha:1,duration:.5},.4);W.lv.forEach((g,i)=>{const at=1+i*1.2;tl.to(g,{autoAlpha:1,duration:.4},at);tl.to(g.f,{attr:{width:290*Math.sqrt(g.v/4000)},duration:.8},at+.3);count(tl,g.t,0,g.v,at+.3,.8,v=>Math.round(v).toLocaleString("en-US"))});rv(tl,NT[2],5)},
tl=>{out(tl,[W.g2,...W.lv,...NT[2]],0);tl.to(W.g3,{autoAlpha:1,duration:.5},.4);rv(tl,W.tb,1,.8);rv(tl,NT[3],4.8)},
tl=>{out(tl,[W.g3,...W.tb,...NT[3]],0);tl.to(W.g4,{autoAlpha:1,duration:.5},.4);rv(tl,W.cs,1,.8);rv(tl,W.q4,3.6);rv(tl,NT[4],4.6)},
tl=>{out(tl,[W.g4,...W.cs,W.q4,...NT[4]],0);tl.to(W.g5,{autoAlpha:1,duration:.5},.4);rv(tl,[W.a5,W.e5,W.b5,W.r5],1,.6);rv(tl,W.rule,3.6);rv(tl,NT[5],4.6)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why did the model get a simple sum wrong?",h:"A quick answer can slip",b:`<p>We ask: <b>3 coffees at $4.50 and 2 muffins at $3.25, what is the total?</b> The model answers $19.50 straight away.</p><p>The right total is $20.00. With no room to work, it skipped a step.</p>`,k:"Answering at once can fail on multi-step problems.",f:"The wrong answer is an illustration, not a recorded output."},
{t:"Thinking",tag:"STEP 1",q:"What if it could work it out first?",h:"Reasoning models think before answering",b:`<p>A <b>reasoning model</b> writes working steps first. These <b>thinking tokens</b> are often hidden or only summarized.</p><p>Here it multiplies, multiplies again, adds, and then answers $20.00.</p>`,k:"Thinking tokens are scratch work written before the final answer.",f:"Reasoning models are covered in Reasoning models; why more thinking helps in Test-time compute."},
{t:"Effort",tag:"STEP 2",q:"Can we choose how long it thinks?",h:"One setting: reasoning effort",b:`<p><b>Reasoning effort</b> sets how much the model thinks, with levels such as low, medium and high. Names and levels differ by provider.</p><p>Easy questions need little, hard ones need more.</p>`,k:"Effort is a dial for the amount of thinking.",f:"Token counts are examples. Bars use a square-root scale so the low bar stays visible."},
{t:"Other settings",tag:"STEP 3",q:"What happens to temperature and top_p?",h:"Many classic settings are ignored",b:`<p>On many reasoning models, temperature and top_p are fixed or rejected, and effort replaces them. The token limit still applies, and it usually covers thinking and answer together.</p><p>Always check your provider's documentation.</p>`,k:"Reasoning models often take effort instead of the sampling settings.",f:"This varies by provider and model, and changes over time, so it is stated cautiously."},
{t:"Cost",tag:"STEP 4",q:"What does thinking cost?",h:"More effort means more tokens and time",b:`<p>Thinking tokens are usually billed like output tokens. At an example $10 per million tokens, 4,000 thinking tokens cost $0.04.</p><p>It is also slower. Quality usually improves, with smaller gains each step.</p>`,k:"Effort trades money and time for answer quality.",f:"Prices are examples. Check your provider's price list."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we set for our sum?",h:"Enough effort, no more",b:`<p>With effort at medium, the model works through the steps and answers <b>$20.00</b>.</p><p>Start low, test on your own questions, and raise effort only where answers are still wrong.</p>`,k:"Pick the lowest effort that passes your tests."}];
const LEARN=["Why quick answers slip","What thinking tokens are","What reasoning effort sets","Which settings are ignored","Cost versus quality"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Pick the lowest effort that passes your tests, since more thinking costs time and money",1,"Right. Raise it only where answers are still wrong."],["Always use the highest effort",0,"No. It costs more and is slower, often with small extra gains."],["Set temperature to 0 on every reasoning model",0,"No. Many reasoning models fix or reject temperature; check the docs."]];
