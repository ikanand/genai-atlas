let ALL;
const R=e=>{ALL.push(e);return e};
const P=(text,o,x,y)=>{const g=pill(svg,text,o);S(g,{x,y});g.px=x;g.py=y;ALL.push(g);return g};
const shw=(tl,g,at)=>inn(tl,g,at,{x:g.px,y0:g.py});
const clr=(tl,keep=[],at=0)=>out(tl,ALL.filter(e=>!keep.flat().includes(e)),at);
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,o));
const TL=(x,y,lines,o={})=>lines.map((s,i)=>T(x,y+i*(o.lh||21),s,o));
const RC=(x,y,w,h,fill,o={})=>R(mk("rect",{x,y,width:w,height:h,rx:o.rx??6,fill,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.6,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const LN=(x1,y1,x2,y2,o={})=>R(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"6 4"}:{})},svg));
const AR=(x1,y1,x2,y2,o={})=>R(arrow(svg,x1,y1,x2,y2,o));
const G=()=>R(mk("g",{},svg));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const AM={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"},MD={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},BL={fill:BLUE,stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const fmt=v=>Math.round(v).toLocaleString("en-US");
const showAll=(tl,els,at,gap=.3)=>els.forEach((e,i)=>inn(tl,e,at+i*gap));
const TCOL=["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7","#fde68a","#d9ecc6","#fbe3b8"];
const chipRow=(items,cy,fs=15,x0)=>{const ws=items.map(s=>s.length*fs*.6+22),gap=6,tot=ws.reduce((a,b)=>a+b,0)+gap*(items.length-1);let x=x0===undefined?300-tot/2:x0;const g=G();items.forEach((s,i)=>{mk("rect",{x,y:cy-18,width:ws[i],height:36,rx:8,fill:TCOL[i%7],stroke:EDGE,"stroke-width":1.8},g);txt(g,x+ws[i]/2,cy+5,s,{fs,wt:700,a:"middle"});x+=ws[i]+gap});return g};
const IC=(g,name,x,y,sz=20,col)=>{const e=iconEl(name,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",col||TXT);g.appendChild(e);return e};
const BAR=(g,x,y,w,v,max,fill,h=18)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2"},g);return mk("rect",{x,y,width:Math.max(1,w*v/max),height:h,rx:5,fill},g)};
/* Running example: "What is 17 x 24?" The right answer is 408. Accuracy, costs and sample outputs are examples. */
function buildWorld(){resetWorld();ALL=[];
const Q=(g)=>{box(g,60,70,480,56);txt(g,76,94,"Question",{fs:12,fill:MUTE,wt:600});txt(g,76,116,"What is 17 x 24?",{fs:15,wt:600})};
/* 0 problem */
W.u0=G();Q(W.u0);
W.m0=G();box(W.m0,60,150,480,90,{fill:"#4b4339"});txt(W.m0,76,174,"One quick try",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,76,216,"418",{fs:22,wt:700,fill:"#fffaf3"});
W.x0=P("wrong: one try, no checking (correct is 408)",{fs:14,icon:"x",...NO},300,290);
W.n0=T(300,350,"The model is the same size it was at release. Its knowledge is fixed.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,372,"Can we get a better answer from the same model?",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 1 two dials */
W.d1=[["Training compute","Spent once, by the provider, before release","Builds the model",40,"database"],["Test-time compute","Spent on every answer, when you ask","Chosen per question",310,"sliders-horizontal"]].map(r=>{const g=G();box(g,r[3],80,250,200,{fill:r[3]>100?"#eef3ff":"#f3ede2",stroke:r[3]>100?"#1d4ed8":EDGE});IC(g,r[4],r[3]+16,96,24);txt(g,r[3]+16,148,r[0],{fs:14,wt:700});const w=r[1].split(", ");txt(g,r[3]+16,176,w[0]+",",{fs:12,fill:MUTE});txt(g,r[3]+16,194,w[1],{fs:12,fill:MUTE});txt(g,r[3]+16,244,r[2],{fs:12.5,wt:700,fill:r[3]>100?"#1e3a8a":TXT});return g});
W.p1=P("test-time = the work done while answering",{fs:13.5,icon:"timer",...BL},300,332);
W.n1=T(300,382,"More compute per answer can buy better answers, with no new training.",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,404,"Three ways to spend it follow: think longer, try again, check.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 longer thinking */
W.w2=G();box(W.w2,40,70,520,134,{fill:"#eef3ff",stroke:"#1d4ed8"});IC(W.w2,"brain",56,80,18,"#1d4ed8");txt(W.w2,84,94,"Thinking longer: split the problem",{fs:12.5,fill:"#1e3a8a",wt:700});
["17 x 24 = 17 x 20 + 17 x 4","= 340 + 68","= 408"].forEach((s,i)=>txt(W.w2,56,128+i*26,s,{fs:14,wt:600}));
W.b2=G();box(W.b2,40,224,520,200);txt(W.b2,56,250,"Share of questions answered correctly (example)",{fs:12,fill:MUTE,wt:600});
const LV=[["no thinking",40],["short",60],["medium",75],["long",82]];
W.bb2=LV.map((r,i)=>{const y=270+i*34;txt(W.b2,56,y+15,r[0],{fs:13,wt:700});const f=mk("rect",{x:170,y,width:0,height:20,rx:5,fill:"#1d4ed8"},W.b2);mk("rect",{x:170,y,width:300,height:20,rx:5,fill:"none",stroke:"#e0d6c6"},W.b2);const t=txt(W.b2,540,y+16,"0%",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
W.n2=T(300,466,"Each extra step helps less than the one before: returns diminish.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,488,"This is the idea behind the reasoning models of the last lesson.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 multiple samples */
const SMP=["408","418","408","408","398"];
W.t3=T(300,86,"Ask the same question 5 times (answers differ each time)",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.s3=SMP.map((s,i)=>{const g=G();const x=60+i*98;mk("rect",{x,y:104,width:84,height:56,rx:8,fill:TCOL[i],stroke:EDGE,"stroke-width":1.8},g);txt(g,x+42,126,"try "+(i+1),{fs:11.5,fill:MUTE,a:"middle",wt:600});txt(g,x+42,150,s,{fs:18,wt:700,a:"middle"});return g});
W.v3=G();box(W.v3,40,196,520,150);txt(W.v3,56,222,"Votes",{fs:12,fill:MUTE,wt:600});
W.vb3=[["408",3,GOOD],["418",1,"#b45309"],["398",1,"#b45309"]].map((r,i)=>{const y=240+i*34;txt(W.v3,56,y+16,r[0],{fs:15,wt:700});const f=mk("rect",{x:130,y,width:0,height:22,rx:5,fill:r[2]},W.v3);txt(W.v3,540,y+17,r[1]+(r[1]>1?" votes":" vote"),{fs:13,wt:700,a:"end"});return{f,w:r[1]*100}});
W.p3=P("most common answer wins: 408",{fs:14,icon:"check",...OK},300,386);
W.n3=T(300,436,"This is called majority voting. It works when mistakes are scattered",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,458,"and the right answer repeats. Covered in the Self-consistency lesson.",{fs:12.5,fill:MUTE,a:"middle"});
/* 4 verification */
W.h4=T(300,86,"A verifier checks each candidate and scores it",{fs:12.5,fill:MUTE,a:"middle",wt:600});
const VR=[["408","408 / 24 = 17","passes",1],["418","418 / 24 = 17.4","fails",0],["398","398 / 24 = 16.6","fails",0]];
W.r4=VR.map((r,i)=>{const y=108+i*86,g=G();box(g,40,y,520,72,{fill:r[3]?"#eef7e4":"#fdf0e6",stroke:r[3]?GOOD:BAD});txt(g,56,y+30,"candidate",{fs:11.5,fill:MUTE,wt:700});txt(g,56,y+56,r[0],{fs:20,wt:700});txt(g,170,y+30,"check: multiply back",{fs:11.5,fill:MUTE,wt:700});txt(g,170,y+56,r[1],{fs:14,wt:600});IC(g,r[3]?"check":"x",500,y+24,24,r[3]?GOOD:BAD);return g});
W.n4=T(300,386,"A verifier can be a program, a second model or a trained scorer.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=T(300,408,"Keep the best-scoring candidate. A search can also check partial",{fs:12.5,fill:MUTE,a:"middle"});
W.n4c=T(300,430,"reasoning steps and keep only the promising paths.",{fs:12.5,fill:MUTE,a:"middle"});
W.o4=P("verified answer: 408",{fs:14,icon:"check",...OK},300,474);
/* 5 trade-off */
W.c5=G();box(W.c5,40,70,520,244);txt(W.c5,56,96,"Cost compared with one quick try (example)",{fs:12,fill:MUTE,wt:600});
const CS=[["One quick try",1],["Longer thinking",5],["5 samples + vote",5],["5 samples + verifier",6]];
W.cb5=CS.map((r,i)=>{const y=118+i*44;txt(W.c5,56,y+16,r[0],{fs:13,wt:700});const f=mk("rect",{x:250,y,width:0,height:22,rx:5,fill:"#b45309"},W.c5);const t=txt(W.c5,540,y+17,"0x",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
txt(W.c5,56,300,"Samples can run in parallel, so waiting time grows less than cost.",{fs:12,fill:MUTE});
W.p5=P("quality gains flatten while cost keeps growing",{fs:13.5,icon:"trending-down",...NO},300,360);
W.n5=T(300,410,"Pick the cheapest setting that is good enough for the task,",{fs:12.5,fill:MUTE,a:"middle"});
W.n5b=T(300,432,"and measure it on your own questions.",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.u6=G();Q(W.u6);
W.m6=G();box(W.m6,60,150,480,90,{fill:"#4b4339"});txt(W.m6,76,174,"Same model, more compute at answer time",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m6,76,216,"408",{fs:22,wt:700,fill:"#fffaf3"});
W.ok6=P("correct, with the same model",{fs:14,icon:"check",...OK},300,290);
W.r6=["think","sample","check","pick"].map((t,i)=>P(t,{fs:13,...BL},105+i*130,356));
W.ra6=[0,1,2].map(i=>AR(150+i*130,356,170+i*130,356));
W.n6=T(300,416,"Spend more at answer time where it matters, less where it does not.",{fs:13,fill:MUTE,a:"middle",wt:600});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.4);shw(tl,W.x0,3);inn(tl,W.n0,4.4);inn(tl,W.n0b,5.2)},
tl=>{clr(tl,[]);W.d1.forEach((g,i)=>inn(tl,g,.3+i*1.2));shw(tl,W.p1,3.6);inn(tl,W.n1,4.8);inn(tl,W.n1b,5.3)},
tl=>{clr(tl,[]);inn(tl,W.w2,.3);inn(tl,W.b2,2.2);W.bb2.forEach((b,i)=>{const at=2.8+i*.8;tl.to(b.f,{attr:{width:300*b.v/100},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v)+"%")});inn(tl,W.n2,6.4);inn(tl,W.n2b,6.8)},
tl=>{clr(tl,[]);inn(tl,W.t3,.3);W.s3.forEach((g,i)=>inn(tl,g,.8+i*.5));inn(tl,W.v3,3.6);W.vb3.forEach((b,i)=>tl.to(b.f,{attr:{width:b.w},duration:.6,ease:"power2.out"},4+i*.5));shw(tl,W.p3,5.8);inn(tl,W.n3,6.8);inn(tl,W.n3b,7.2)},
tl=>{clr(tl,[]);inn(tl,W.h4,.3);W.r4.forEach((g,i)=>inn(tl,g,.8+i*1));inn(tl,W.n4,4.2);inn(tl,W.n4b,4.7);inn(tl,W.n4c,5.1);shw(tl,W.o4,6)},
tl=>{clr(tl,[]);inn(tl,W.c5,.3);W.cb5.forEach((b,i)=>{const at=.9+i*.8;tl.to(b.f,{attr:{width:40*b.v},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v)+"x")});shw(tl,W.p5,4.4);inn(tl,W.n5,5.4);inn(tl,W.n5b,5.8)},
tl=>{clr(tl,[]);inn(tl,W.u6,.3);inn(tl,W.m6,1.2);shw(tl,W.ok6,2.4);W.r6.forEach((g,i)=>{shw(tl,g,3.2+i*.4);if(i<3)tl.to(W.ra6[i],{autoAlpha:1,duration:.3},3.5+i*.4)});inn(tl,W.n6,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can a model give a better answer without being retrained?",h:"One quick try gets it wrong",b:`<p>We ask <b>"What is 17 x 24?"</b> and the model answers 418 on its first try. The right answer is 408.</p><p>The model itself is fixed. Can we still get a better answer from it?</p>`,k:"A single quick try is the cheapest way to answer, and often not the best.",f:"The wrong answer is an example of a slip, not a measured result."},
{t:"Two dials",tag:"STEP 1",q:"Where else can effort go?",h:"Compute at training time and at answer time",b:`<p>Training compute is spent once by the provider to build the model. <b>Test-time compute</b> is spent on each answer, at the moment you ask.</p><p>You cannot change the first, but you can often choose the second.</p>`,k:"Test-time compute is the work done while answering, and it can be turned up."},
{t:"Longer thinking",tag:"STEP 2",q:"What is the first way to spend more?",h:"Think longer before answering",b:`<p>Let the model write its working: 17 x 20 is 340, 17 x 4 is 68, and 340 + 68 is 408. More steps catch more mistakes.</p><p>Each extra step helps less than the one before.</p>`,k:"Longer thinking improves accuracy, with diminishing returns.",f:"The percentages are made-up examples of a typical shape, not data from one model."},
{t:"Multiple samples",tag:"STEP 3",q:"What if one line of thought still slips?",h:"Try several times and vote",b:`<p>Ask five times. Answers vary: 408, 418, 408, 408 and 398. The most common answer, 408, wins the vote.</p><p>This works when wrong answers are scattered but the right one repeats.</p>`,k:"Several samples plus a vote filter out one-off mistakes.",f:"The five answers are an example. Voting fails if the same wrong answer is the most common."},
{t:"Verification",tag:"STEP 4",q:"Can we do better than a vote?",h:"Check each candidate",b:`<p>A <b>verifier</b> checks each candidate. Here it multiplies back: 408 divided by 24 is 17, so 408 passes, while 418 and 398 fail.</p><p>Search methods go further and check partial steps, keeping only promising paths.</p>`,k:"A verifier picks the best answer by checking it, not by counting votes.",f:"Verifiers can be programs, models or trained scorers. They are only as reliable as the check itself."},
{t:"Trade-off",tag:"STEP 5",q:"What does all this cost?",h:"More quality costs more tokens",b:`<p>Five tries cost about five times one try. Longer thinking costs more tokens too. Gains flatten while cost keeps growing.</p><p>So choose the cheapest setting that is good enough, and test it on your own questions.</p>`,k:"Test-time compute is a dial: turn it up only where the task needs it.",f:"The cost multiples are examples. Real overhead depends on the model and method."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What happens to 17 x 24 now?",h:"408, with the same model",b:`<p>With careful thinking, several tries and a check, the model settles on <b>408</b>. We changed no weights, only how much effort each answer gets.</p><p>Reasoning models build this in; applications can add the rest around any model.</p>`,k:"Better answers can come from spending more at answer time."}];
const LEARN=["Why one try is not enough","Training vs test-time compute","Thinking longer","Sampling and voting","Verification and search","The cost trade-off"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Spending more compute on each answer: longer thinking, several tries or checks",1,"Right. The model stays the same; the effort per answer grows."],["Training the model for longer",0,"No. That is training compute, spent before release."],["Making the context window bigger",0,"No. The window is how much text fits, not how much work goes into an answer."]];
