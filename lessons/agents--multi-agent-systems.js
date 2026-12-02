/* Running example: "Write a brief on electric bikes" with three sub-questions: prices, batteries, rules. Numbers are examples. */
let A=[];const R=e=>(A.push(e),e);
function buildWorld(){resetWorld();A=[];
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});return g};
const T=(x,y,s,fs=14,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",...o}));
const BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const SEG=["#dbe7ff","#cfe5b4","#fde68a"],SN=["prices","batteries","rules"];
/* step 1: one agent, one window */
W.task=P("Task: brief on electric bikes",300,50,{fs:15,icon:"file-text",fill:AMBER});
W.ag=P("One agent",300,120,{fs:16,icon:"bot",fill:BLUE});
W.bx=R(mk("g",{},svg));box(W.bx,50,190,500,50,{flat:1,fill:"#efe6d8"});txt(W.bx,50,178,"context window (example)",{fs:12,fill:MUTE,wt:600});
W.sg=SEG.map((c,i)=>{const g=R(mk("g",{},svg));mk("rect",{x:51,y:191,width:166,height:48,fill:c,stroke:EDGE,"stroke-width":1.2},g);txt(g,134,221,SN[i],{fs:14,wt:700,a:"middle"});S(g,{x:i*166});return g});
W.o1=P("window full, slow, early details lost",300,300,{fs:14,icon:"x",...BADP});
W.n1=T(300,370,"The agent reads the three topics one after another,",13.5,{fill:MUTE});W.n2=T(300,394,"and everything piles up in one window.",13.5,{fill:MUTE});
/* step 2: roles */
W.lead=P("Lead agent",300,60,{fs:16,icon:"bot",fill:BLUE});
const WK=[["Prices","tag","find prices"],["Batteries","battery-charging","compare batteries"],["Rules","scale","check road rules"]];
W.wk=WK.map((w,i)=>{const x=30+i*185,g=R(mk("g",{},svg));const p=panel(g,x,170,170,170,w[0],w[1],{head:SEG[i]});txt(g,x+14,230,"job: "+w[0].toLowerCase(),{fs:12.5,wt:600});txt(g,x+14,262,"tools: web search",{fs:12.5,fill:MUTE});txt(g,x+14,290,"own prompt",{fs:12.5,fill:MUTE});txt(g,x+14,318,"own context window",{fs:12.5,fill:MUTE});return g});
W.la=[0,1,2].map(i=>R(arrow(svg,300,88,115+i*185,164)));
W.n3=T(300,390,"A role is a prompt, a set of tools and its own context window.",13,{fill:MUTE});
W.n4=T(300,414,"The lead plans and merges. Each worker sees only its topic.",13,{fill:MUTE});
/* step 3: hand-offs */
W.h1=R(panel(svg,50,50,500,190,"Lead to worker: the task","arrow-right",{head:AMBER}));
W.h1t=R(mk("g",{},svg));[["goal: find typical e-bike prices",116],["scope: three price bands, 5 shops",144],["output: 5 short lines with sources",172],["not your job: batteries, rules",200]].forEach(l=>txt(W.h1t,72,l[1]+4,l[0],{fs:14,wt:600}));
W.h2=R(panel(svg,50,270,500,150,"Worker to lead: the result","arrow-left",{head:"#cfe5b4"}));
W.h2t=R(mk("g",{},svg));[["summary: 5 lines, 3 sources",336],["left out: the 40 pages it read",364],["status: done",392]].forEach(l=>txt(W.h2t,72,l[1]+2,l[0],{fs:14,wt:600}));
W.n5=T(300,466,"The worker sees nothing but the task message, so write it in full.",13,{fill:MUTE});
W.n6=T(300,490,"It hands back a summary, which keeps the lead's window small.",13,{fill:MUTE});
/* step 4: shared state */
W.bd=R(panel(svg,40,40,520,230,"Shared notes (example)","clipboard-list",{head:GREENBG}));
W.bh=R(mk("g",{},svg));txt(W.bh,60,96,"key",{fs:12,fill:MUTE,wt:600});txt(W.bh,170,96,"value",{fs:12,fill:MUTE,wt:600});txt(W.bh,430,96,"written by",{fs:12,fill:MUTE,wt:600});
W.br=[["prices","3 price bands found","worker 1"],["batteries","5 products compared","worker 2"],["rules","2 regions checked","worker 3"],["draft","empty","lead"]].map((r,i)=>{const g=R(mk("g",{},svg));const y=130+i*38;mk("rect",{x:52,y:y-18,width:496,height:32,rx:6,fill:SEG[i]||"#f1e9db","fill-opacity":.8},g);txt(g,60,y+3,r[0],{fs:13.5,wt:700});txt(g,170,y+3,r[1],{fs:13,fill:TXT});txt(g,430,y+3,r[2],{fs:13,fill:MUTE});return g});
W.w1=P("worker 1 writes prices = A",300,325,{fs:14,icon:"pencil",fill:BLUE});W.w2=P("worker 2 writes prices = B",300,370,{fs:14,icon:"pencil",fill:BLUE});
W.w3=P("later write wins, A is lost",300,420,{fs:14,icon:"x",...BADP});
W.n7=T(300,480,"Give each worker its own key, or let only the lead merge.",13.5,{fill:MUTE});
/* step 5: cost bars */
W.cb=R(mk("g",{},svg));box(W.cb,40,60,520,260);txt(W.cb,60,92,"Tokens used, compared with one chat answer",{fs:12.5,fill:MUTE,wt:600});
W.cr=[["One chat","1x",1,"#3f7a22"],["Single agent","about 4x",4,"#1d4ed8"],["Multi-agent","about 15x",15,"#b45309"]].map((r,i)=>{const y=150+i*64;txt(W.cb,60,y-14,r[0],{fs:14,wt:700});mk("rect",{x:60,y:y-4,width:480,height:22,rx:5,fill:"#e8dfd2"},W.cb);const f=mk("rect",{x:60,y:y-4,width:0,height:22,rx:5,fill:r[3]},W.cb);const t=txt(W.cb,540,y-14,"",{fs:14,wt:700,a:"end"});return{f,t,v:r[2],l:r[1]}});
W.n8=T(300,372,"Ratios are from one company's research system (example).",13,{fill:MUTE});
W.n9=T(300,402,"More agents means more tokens in total, even when each",13.5,{fill:MUTE});W.n10=T(300,426,"window is smaller. The answer must be worth the bill.",13.5,{fill:MUTE});
/* step 6: helps vs hurts */
const col=(x,title,icon,head,items)=>{const g=R(mk("g",{},svg));panel(g,x,50,250,300,title,icon,{head});items.forEach((it,i)=>{txt(g,x+16,118+i*76,it[0],{fs:13.5,wt:700});txt(g,x+16,140+i*76,it[1],{fs:13,fill:MUTE})});return g};
W.hp=col(40,"It helps when","circle-check","#cfe5b4",[["Independent questions","that can run side by side"],["More material than fits","in one context window"],["The answer is worth","a much larger bill"]]);
W.hu=col(310,"It hurts when","circle-x",AMBER,[["Steps depend on each","other, in a strict order"],["Everyone needs the","same full context"],["One agent can already","do the task well"]]);
W.o2=P("failures grow too: bad hand-offs, agents disagree",300,410,{fs:13.5,icon:"x",...BADP});
W.n11=T(300,462,"Rule of thumb: try one agent first. Split only when it fails.",14,{fill:TXT,wt:700});
/* step 7: recap gantt */
W.gc=R(mk("g",{},svg));txt(W.gc,30,64,"Time (example: each topic takes the same time)",{fs:12,fill:MUTE,wt:600});
txt(W.gc,30,104,"One agent",{fs:13,wt:700});
SEG.forEach((c,i)=>{mk("rect",{x:190+i*110,y:90,width:106,height:26,rx:6,fill:c,stroke:EDGE,"stroke-width":1.4},W.gc);txt(W.gc,243+i*110,108,SN[i],{fs:12,a:"middle",wt:600})});
txt(W.gc,30,170,"Lead + 3 workers",{fs:13,wt:700});
SEG.forEach((c,i)=>{const y=190+i*34;txt(W.gc,30,y+18,SN[i],{fs:12,fill:MUTE});mk("rect",{x:190,y,width:106,height:26,rx:6,fill:c,stroke:EDGE,"stroke-width":1.4},W.gc)});
mk("rect",{x:300,y:292,width:70,height:26,rx:6,fill:AMBER,stroke:EDGE,"stroke-width":1.4},W.gc);txt(W.gc,335,310,"merge",{fs:12,a:"middle",wt:600});txt(W.gc,30,310,"lead",{fs:12,fill:MUTE});
W.o3=P("same brief, finished sooner",300,370,{fs:14,icon:"circle-check",...OKP});
W.o4=P("price: more tokens in total",300,415,{fs:14,icon:"coins",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});
W.n12=T(300,470,"Worth it only when the task is valuable and splits cleanly.",13.5,{fill:MUTE});
W.n13=T(300,494,"Sub-agents are covered in the Context and memory chapter.",12.5,{fill:MUTE});
hid(...A);
}
const STEPS=[
tl=>{inn(tl,W.task,.3,{y0:50});inn(tl,W.ag,.9,{y0:120});tl.to(W.bx,{autoAlpha:1,duration:.5},1.5);W.sg.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0,x:i*166},{autoAlpha:1,x:i*166,duration:.6},2.2+i*1.2));inn(tl,W.o1,5.9,{y0:300});inn(tl,W.n1,6.5);inn(tl,W.n2,6.8)},
tl=>{out(tl,[W.task,W.ag,W.bx,...W.sg,W.o1,W.n1,W.n2],0,.4);inn(tl,W.lead,.5,{y0:60});W.la.forEach((a,i)=>draw(tl,a,1+i*.2,.5));W.wk.forEach((g,i)=>inn(tl,g,1.6+i*.5));inn(tl,W.n3,4);inn(tl,W.n4,4.5)},
tl=>{out(tl,[W.lead,...W.la,...W.wk,W.n3,W.n4],0,.4);tl.to(W.h1,{autoAlpha:1,duration:.5},.5);inn(tl,W.h1t,1);tl.to(W.h2,{autoAlpha:1,duration:.5},3.5);inn(tl,W.h2t,4);inn(tl,W.n5,5.6);inn(tl,W.n6,6.1)},
tl=>{out(tl,[W.h1,W.h1t,W.h2,W.h2t,W.n5,W.n6],0,.4);tl.to([W.bd,W.bh],{autoAlpha:1,duration:.5},.5);W.br.forEach((g,i)=>inn(tl,g,1+i*.4));inn(tl,W.w1,3.3,{y0:325});inn(tl,W.w2,4.2,{y0:370});inn(tl,W.w3,5.2,{y0:420});inn(tl,W.n7,6)},
tl=>{out(tl,[W.bd,W.bh,...W.br,W.w1,W.w2,W.w3,W.n7],0,.4);tl.to(W.cb,{autoAlpha:1,duration:.5},.5);W.cr.forEach((r,i)=>{const at=1.2+i*1.1;tl.to(r.f,{attr:{width:480*r.v/15},duration:.8,ease:"power2.out"},at);tl.set(r.t,{textContent:r.l},at+.4)});inn(tl,W.n8,4.8);inn(tl,W.n9,5.6);inn(tl,W.n10,5.9)},
tl=>{out(tl,[W.cb,W.n8,W.n9,W.n10],0,.4);inn(tl,W.hp,.5);inn(tl,W.hu,1.8);inn(tl,W.o2,3.6,{y0:410});inn(tl,W.n11,5)},
tl=>{out(tl,[W.hp,W.hu,W.o2,W.n11],0,.4);tl.to(W.gc,{autoAlpha:1,duration:.6},.5);inn(tl,W.o3,2.5,{y0:370});inn(tl,W.o4,3.4,{y0:415});inn(tl,W.n12,4.4);inn(tl,W.n13,4.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is one agent not enough for a big task?",h:"One agent, one crowded window",b:`<p>We want a brief on electric bikes: prices, batteries and road rules. One agent reads all three topics, one after another, in a single <b>context window</b>, the text the model can see at once.</p><p>The window fills up, the run slows down and early details get lost.</p>`,k:"A big task can overflow one agent's context window."},
{t:"Roles",tag:"STEP 1",q:"How do we split the work?",h:"Give each agent a role",b:`<p>A <b>lead agent</b> splits the task. Three <b>worker agents</b> each take one topic: prices, batteries or rules.</p><p>A role is a prompt, a set of tools and its own window, so each worker only holds its own topic.</p>`,k:"A multi-agent system is several agents, each with one job.",f:"Three workers is just our example. The number and roles depend on the task."},
{t:"Hand-offs",tag:"STEP 2",q:"How do agents pass work around?",h:"Hand-offs are messages",b:`<p>The lead sends each worker a <b>task message</b>: goal, scope and the output it wants. The worker sees nothing else, so the message must be complete.</p><p>The worker sends back a short summary, not every page it read.</p>`,k:"A hand-off is a message. Clear tasks in, short summaries out."},
{t:"Shared state",tag:"STEP 3",q:"Where do the results live?",h:"A shared place to write notes",b:`<p>Workers can write to a shared notes area, and the lead reads it to build the draft.</p><p>Watch for clashes: if two workers write the same key, the later write wins and the first result is lost.</p>`,k:"Shared state needs clear ownership: one writer per key."},
{t:"Cost",tag:"STEP 4",q:"What does all this cost?",h:"More agents, more tokens",b:`<p>Every agent makes its own model calls, so the total tokens grow. In one company's report, agents used about 4 times the tokens of a chat, and multi-agent systems about 15 times.</p><p>That only pays off when the answer is worth it.</p>`,k:"Multi-agent systems trade cost for width and parallel speed.",f:"Ratios come from Anthropic's multi-agent research system post. Your numbers will differ with your task and models."},
{t:"When it hurts",tag:"STEP 5",q:"When should we not use it?",h:"Fit the task, not the fashion",b:`<p>It helps when questions are independent and need more material than one window holds. It hurts when steps depend on each other or when everyone needs the same full context.</p><p>Research on multi-agent traces found failures in design, in hand-offs between agents, and in checking results.</p>`,k:"Try one agent first. Split only when it clearly fails.",f:"The failure categories come from the MAST study of traces from several open multi-agent frameworks."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did the bike brief get better?",h:"Same brief, finished sooner",b:`<p>Three workers ran side by side and the lead merged their summaries. In our example, the three topics took the time of one.</p><p>The price is more tokens, so use this only when the task is worth it.</p>`,k:"Roles, hand-offs and shared notes, used only where splitting pays."}];
const LEARN=["Why one agent can overflow","What roles are","What a hand-off is","How shared state can clash","What multi-agent costs","When not to use it"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Only when the task splits into independent parts and is worth the extra tokens",1,"Right. Otherwise one agent is simpler and cheaper."],["Always, because more agents are smarter than one",0,"No. More agents add cost and new failure modes."],["When every step needs the full context of the one before",0,"No. Strictly dependent steps do not split well."]];
