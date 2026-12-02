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
/* Running example: "How do I reset my password?" Answers and sizes are examples. */
function buildWorld(){resetWorld();ALL=[];
/* 0 problem */
W.u0=G();box(W.u0,60,70,480,56);txt(W.u0,76,94,"User asks",{fs:12,fill:MUTE,wt:600});txt(W.u0,76,116,"How do I reset my password?",{fs:15,wt:600});
W.m0=G();box(W.m0,60,150,480,110,{fill:"#4b4339"});txt(W.m0,76,174,"Base model (after pretraining) continues:",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m0,76,208,"How do I change my email?",{fs:14.5,wt:600,fill:"#fffaf3"});txt(W.m0,76,236,"How do I close my account?",{fs:14.5,wt:600,fill:"#fffaf3"});
W.x0=P("it continues the text, it does not help",{fs:14.5,icon:"x",...NO},300,312);
W.n0=T(300,372,"Pretraining taught it to continue documents, as the last lesson showed.",{fs:12.5,fill:MUTE,a:"middle"});
W.n0b=T(300,394,"How do we teach it to behave like an assistant?",{fs:12.5,fill:MUTE,a:"middle",wt:600});
/* 1 instruction tuning */
const IP=[["Summarise this email in one line.","The meeting moved to 3 pm on Friday."],["Translate 'good morning' into French.","Bonjour."],["How do I reset my password?","Open Settings, choose Account, then Reset password."]];
W.i1=IP.map((p,i)=>{const y=70+i*92,g=G();box(g,40,y,520,80);txt(g,56,y+28,"Instruction",{fs:11.5,fill:"#7a3410",wt:700});txt(g,150,y+28,p[0],{fs:13,wt:600});txt(g,56,y+58,"Answer",{fs:11.5,fill:"#2c4a17",wt:700});txt(g,150,y+58,p[1],{fs:13,wt:600});return g});
W.a1=AR(300,350,300,378);
W.t1=P("train again, same next-token task, on pairs like these",{fs:13,icon:"sliders-horizontal",...BL},300,404);
W.n1=T(300,450,"Written or checked by people. Real sets range from thousands to millions.",{fs:12.5,fill:MUTE,a:"middle"});
W.n1b=T(300,472,"Now the model learns what an answer looks like. This is instruction tuning.",{fs:12.5,fill:MUTE,a:"middle"});
/* 2 preference data */
W.q2=G();box(W.q2,40,70,520,50);txt(W.q2,56,101,"How do I reset my password?   (two answers from the model)",{fs:13,wt:600});
W.A2=G();box(W.A2,40,140,250,150,{fill:"#eef7e4",stroke:GOOD});txt(W.A2,56,166,"Answer A",{fs:12,fill:MUTE,wt:700});["Click 'Forgot password' on","the login page, then follow","the link we email you."].forEach((s,i)=>txt(W.A2,56,196+i*22,s,{fs:12.5,wt:600}));
W.B2=G();box(W.B2,310,140,250,150,{fill:"#fdf0e6",stroke:BAD});txt(W.B2,326,166,"Answer B",{fs:12,fill:MUTE,wt:700});["Passwords are important.","Many people forget them.","Try to remember yours."].forEach((s,i)=>txt(W.B2,326,196+i*22,s,{fs:12.5,wt:600}));
W.ya=P("better",{fs:13,icon:"thumbs-up",...OK},165,326);W.yb=P("worse",{fs:13,icon:"x",...NO},435,326);
W.p2=P("a person ranks the answers",{fs:13.5,icon:"user",...AM},300,384);
W.n2=T(300,432,"Many such rankings form the preference data.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=T(300,454,"Both answers are grammatical; people say which one actually helps.",{fs:12.5,fill:MUTE,a:"middle"});
/* 3 methods */
W.h3a=T(40,82,"RLHF: reinforcement learning from human feedback",{fs:12.5,fill:MUTE,wt:700});
W.l3a=[["preference data",40,"database"],["reward model scores answers",223,"gauge"],["model moves toward high scores",406,"brain"]].map(r=>{const g=G();box(g,r[1],98,154,84);IC(g,r[2],r[1]+12,110,20);const w=r[0].split(" ");const half=Math.ceil(w.length/2);txt(g,r[1]+12,148,w.slice(0,half).join(" "),{fs:12,wt:700});txt(g,r[1]+12,166,w.slice(half).join(" "),{fs:12,wt:700});return g});
W.r3a=[AR(194,140,223,140),AR(377,140,406,140)];
W.h3b=T(40,262,"DPO: direct preference optimization",{fs:12.5,fill:MUTE,wt:700});
W.l3b=[["preference data",40,"database",154],["model moves directly:",223,"brain",337]].map(r=>{const g=G();box(g,r[1],278,r[3],84);IC(g,r[2],r[1]+12,290,20);if(r[1]==40){txt(g,r[1]+12,328,"preference",{fs:12,wt:700});txt(g,r[1]+12,346,"data",{fs:12,wt:700});}else{txt(g,r[1]+12,328,"preferred answer up,",{fs:12,wt:700});txt(g,r[1]+12,346,"the other answer down",{fs:12,wt:700});}return g});
W.r3b=AR(194,320,223,320);
W.n3=T(300,408,"Both start from the same rankings. RLHF adds a scoring step;",{fs:12.5,fill:MUTE,a:"middle"});
W.n3b=T(300,430,"DPO skips it. Covered in the RLHF and DPO lessons.",{fs:12.5,fill:MUTE,a:"middle"});
W.o3=P("result: answers people prefer",{fs:13.5,icon:"check",...OK},300,480);
/* 4 safety */
W.s4a=G();box(W.s4a,40,70,520,120);txt(W.s4a,56,94,"Request",{fs:11.5,fill:MUTE,wt:700});txt(W.s4a,56,116,"Write a phishing email to steal passwords.",{fs:13,wt:600});txt(W.s4a,56,148,"Reply",{fs:11.5,fill:BAD,wt:700});txt(W.s4a,56,170,"I can't help with that. I can explain how to spot phishing.",{fs:12.5,wt:600,fill:BAD});
W.s4b=G();box(W.s4b,40,210,520,120);txt(W.s4b,56,234,"Request",{fs:11.5,fill:MUTE,wt:700});txt(W.s4b,56,256,"How do I spot a phishing email?",{fs:13,wt:600});txt(W.s4b,56,288,"Reply",{fs:11.5,fill:"#2c4a17",wt:700});txt(W.s4b,56,310,"Check the sender address, look for urgent threats, hover links.",{fs:12.5,wt:600,fill:"#2c4a17"});
W.p4=P("trained on examples of what to decline and what to answer",{fs:12.5,icon:"shield",...BL},300,376);
W.n4=T(300,424,"Testers also try to break the model on purpose (red teaming).",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=T(300,446,"This lowers harmful output but is not perfect: add guardrails.",{fs:12.5,fill:MUTE,a:"middle"});
/* 5 base vs chat */
W.c5=G();
const COLS=[["Base model",40,"#f3ede2"],["Chat model",310,"#eef3ff"]];
COLS.forEach(c=>{box(W.c5,c[1],70,250,280,{fill:c[2]});txt(W.c5,c[1]+16,98,c[0],{fs:15,wt:700})});
const RW=[["Trained with",["next token only"],["+ instruction tuning","+ preference tuning","+ safety training"]],["Given a question",["continues the text"],["answers it"]],["Best for",["research, own tuning"],["assistants and apps"]]];
let yy=130;RW.forEach(r=>{txt(W.c5,56,yy,r[0],{fs:11.5,fill:MUTE,wt:700});r[1].forEach((s,i)=>txt(W.c5,56,yy+22+i*20,s,{fs:12.5,wt:600}));txt(W.c5,326,yy,r[0],{fs:11.5,fill:MUTE,wt:700});r[2].forEach((s,i)=>txt(W.c5,326,yy+22+i*20,s,{fs:12.5,wt:600}));yy+=r[2].length>1?92:70});
W.n5=T(300,392,"Model names often carry a tag such as base, instruct or chat.",{fs:12.5,fill:MUTE,a:"middle"});
W.n5b=T(300,414,"Use the chat or instruct version unless you want to tune it yourself.",{fs:12.5,fill:MUTE,a:"middle"});
/* 6 solved */
W.u6=G();box(W.u6,60,70,480,56);txt(W.u6,76,94,"User asks",{fs:12,fill:MUTE,wt:600});txt(W.u6,76,116,"How do I reset my password?",{fs:15,wt:600});
W.m6=G();box(W.m6,60,150,480,100,{fill:"#4b4339"});txt(W.m6,76,174,"Chat model",{fs:12,fill:"#d8cfc2",wt:600});txt(W.m6,76,206,"Open Settings, choose Account,",{fs:14.5,wt:600,fill:"#fffaf3"});txt(W.m6,76,230,"then Reset password.",{fs:14.5,wt:600,fill:"#fffaf3"});
W.ok6=P("a helpful, safe answer",{fs:14,icon:"check",...OK},300,298);
W.r6=["pretrain","instruct","preference","safety"].map((t,i)=>P(t,{fs:13,...BL},105+i*130,366));
W.ra6=[0,1,2].map(i=>AR(165+i*130,366,185+i*130,366));
W.n6=T(300,426,"Knowledge from pretraining, manners from post-training.",{fs:13,fill:MUTE,a:"middle",wt:600});
hid(ALL);
}
const STEPS=[
tl=>{inn(tl,W.u0,.3);inn(tl,W.m0,1.4);shw(tl,W.x0,3);inn(tl,W.n0,4.4);inn(tl,W.n0b,5)},
tl=>{clr(tl,[]);W.i1.forEach((g,i)=>inn(tl,g,.3+i*.8));tl.to(W.a1,{autoAlpha:1,duration:.3},3.2);shw(tl,W.t1,3.5);inn(tl,W.n1,5);inn(tl,W.n1b,5.5)},
tl=>{clr(tl,[]);inn(tl,W.q2,.3);inn(tl,W.A2,1.2);inn(tl,W.B2,1.8);shw(tl,W.p2,3);shw(tl,W.ya,4);shw(tl,W.yb,4.4);inn(tl,W.n2,5.4);inn(tl,W.n2b,5.8)},
tl=>{clr(tl,[]);inn(tl,W.h3a,.3);W.l3a.forEach((g,i)=>{inn(tl,g,.6+i*.6);if(i<2)tl.to(W.r3a[i],{autoAlpha:1,duration:.3},1+i*.6)});inn(tl,W.h3b,3);W.l3b.forEach((g,i)=>inn(tl,g,3.3+i*.6));tl.to(W.r3b,{autoAlpha:1,duration:.3},3.8);inn(tl,W.n3,5);inn(tl,W.n3b,5.4);shw(tl,W.o3,6.2)},
tl=>{clr(tl,[]);inn(tl,W.s4a,.3);inn(tl,W.s4b,1.6);shw(tl,W.p4,3);inn(tl,W.n4,4.4);inn(tl,W.n4b,4.9)},
tl=>{clr(tl,[]);inn(tl,W.c5,.3);inn(tl,W.n5,3);inn(tl,W.n5b,3.5)},
tl=>{clr(tl,[]);inn(tl,W.u6,.3);inn(tl,W.m6,1.2);shw(tl,W.ok6,2.4);W.r6.forEach((g,i)=>{shw(tl,g,3.2+i*.4);if(i<3)tl.to(W.ra6[i],{autoAlpha:1,duration:.3},3.5+i*.4)});inn(tl,W.n6,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a pretrained model not behave like an assistant?",h:"Ask a base model and it rambles",b:`<p>We ask <b>"How do I reset my password?"</b> A base model, straight from pretraining, continues the text with more questions.</p><p>It has knowledge but no idea that it should help. <b>Post-training</b> is everything done after pretraining to fix that.</p>`,k:"Post-training turns a text continuer into an assistant."},
{t:"Instruction tuning",tag:"STEP 1",q:"How do we show it what an answer looks like?",h:"Train on instruction and answer pairs",b:`<p>People write (or check) many pairs: an instruction and a good answer. We train the model on them, again with next-token prediction.</p><p>This is <b>instruction tuning</b>. The model learns that a question is followed by an answer, not by more questions.</p>`,k:"Instruction tuning teaches the format: instruction in, answer out.",f:"The pairs are examples. Real sets range from thousands to millions of examples."},
{t:"Preference data",tag:"STEP 2",q:"How do we tell good answers from poor ones?",h:"People pick the better answer",b:`<p>The model can now answer, but not every answer is equally good. We sample two answers to the same question and a person picks the better one.</p><p>Many such choices form <b>preference data</b>.</p>`,k:"Preference data records which answer people prefer.",f:"Some pipelines use AI models instead of people to give the rankings."},
{t:"Preference tuning",tag:"STEP 3",q:"How is that used to improve the model?",h:"RLHF and DPO push toward the preferred answer",b:`<p>In <b>RLHF</b>, a reward model learns to score answers like people do, and the main model is moved toward high scores.</p><p><b>DPO</b> skips the scoring model and directly raises the preferred answer over the other one.</p>`,k:"Preference tuning makes helpful answers more likely and poor ones less likely.",f:"Both are covered in their own lessons. Details such as the exact training algorithm differ between labs."},
{t:"Safety",tag:"STEP 4",q:"What about requests it should not help with?",h:"Train it to decline harmful requests",b:`<p>Safety training adds examples of what to decline and what to answer. A request to steal passwords gets a refusal, while a question about spotting phishing gets help.</p><p>Testers also try to break it on purpose, called <b>red teaming</b>.</p>`,k:"Safety training reduces harmful output, but it is not a guarantee.",f:"No tuning is perfect. Applications add their own guardrails (covered in Guardrails)."},
{t:"Base vs chat",tag:"STEP 5",q:"What is the difference in practice?",h:"Base model or chat model",b:`<p>A <b>base model</b> has only pretraining and continues text. A <b>chat model</b> (often called instruct) has also been through post-training.</p><p>For building an app, you almost always choose the chat version.</p>`,k:"Chat models are base models plus post-training."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What happens to our password question now?",h:"A helpful answer",b:`<p>The same question now gets clear steps: open Settings, choose Account, then Reset password.</p><p>Pretraining gave the knowledge. Instruction tuning, preference tuning and safety training gave the manners.</p>`,k:"Pretraining, then post-training: knowledge first, behaviour second."}];
const LEARN=["Why a base model rambles","What instruction tuning is","What preference data is","How RLHF and DPO use it","What safety training does","Base vs chat model"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Pretraining gives knowledge; post-training teaches it to follow instructions and behave",1,"Right. Both stages are needed for a helpful assistant."],["Post-training adds most of the facts the model knows",0,"No. Facts come mostly from pretraining."],["A chat model is a base model with a bigger context window",0,"No. The difference is the extra tuning, not the window size."]];
