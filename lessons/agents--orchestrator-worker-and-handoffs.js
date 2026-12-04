let A=[],G=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const IC=(n,x,y,sz=20,c)=>{const e=iconEl(n,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",c||TXT);svg.appendChild(e);return R(e)};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const BX=(x,y,w,h,o={})=>R(box(svg,x,y,w,h,{flat:1,...o}));
const IN=(tl,e,at,d)=>inn(tl,e,at,{x:e._x||0,y0:e._y||0,d});
const MK=(G,X={})=>G.map((g,i)=>tl=>{const p=i?G[i-1]:[];const gone=p.filter(e=>!g.some(a=>a[0]===e[0])).map(a=>a[0]);if(gone.length)out(tl,gone,0,.4);g.forEach(a=>{if(a[2]!=='x'&&!p.some(b=>b[0]===a[0]))IN(tl,a[0],.6+a[1])});if(X[i])X[i](tl)});
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},AM={fill:AMBER,stroke:"#b4561c"},BL={fill:BLUE,stroke:EDGE},OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const LZ=(n,X)=>Array.from({length:n},(_,i)=>tl=>MK(G,X||{})[i](tl));
const ROW=(x,y,w,h,label,num,o={})=>{const g=R(mk("g",{},svg));box(g,x,y,w,h,{flat:1,fill:o.fill||PAPER,stroke:o.stroke||EDGE});if(num!=null){mk("circle",{cx:x+24,cy:y+h/2,r:13,fill:o.nf||"#e8dfd2",stroke:EDGE,"stroke-width":1.5},g);txt(g,x+24,y+h/2+5,String(num),{fs:13,wt:700,a:"middle"})}g.t=txt(g,x+(num!=null?50:16),y+h/2+5,label,{fs:o.fs||14,wt:600,fill:o.tc||TXT});return g};
/* Running example: "Why were deliveries late this week?" All sizes and findings are examples. */
function buildWorld(){resetWorld();A=[];G=[];
const task=(y)=>P("Task: why were deliveries late this week?",300,y,{fs:13,icon:"truck",...AM});
/* 0 */
const t0=task(55);
const p0=R(panel(svg,50,100,500,170,"One agent, one context window (example sizes)","brain"));
const sg=[["rules",42,"#e8dfd2"],["weather report",105,"#dbe7ff"],["carrier log",126,"#fde9d6"],["stock sheet",105,"#e6f1dc"],["free",42,PAPER]];
let cx=90;const s0=sg.map((s,i)=>{const g=R(mk("g",{},svg));mk("rect",{x:cx,y:165,width:s[1],height:44,fill:s[2],stroke:EDGE,"stroke-width":1.6},g);const lab=s[0]==="weather report"?"weather":s[0]==="carrier log"?"carrier":s[0]==="stock sheet"?"stock":s[0];txt(g,cx+s[1]/2,193,lab,{fs:s[1]<50?11:12.5,wt:600,a:"middle"});cx+=s[1];return g});
const lg=T(300,238,"Everything it reads has to fit in the same window.",12.5);
const n01=T(300,330,"One agent reads all three sources in one context window.",14,{wt:600,fill:TXT});
const n02=T(300,356,"The window (covered in Context window) is almost full.");
const n03=T(300,382,"Yet the three questions do not depend on each other.");
const n04=T(300,406,"So they could be worked on separately.");
G[0]=[[t0,0],[p0,.6],...s0.map((s,i)=>[s,1.4+i*.6]),[lg,4.6],[n01,5.4],[n02,6],[n03,6.6],[n04,7.2]];
/* 1 orch */
const h1=P("Orchestrator-worker",300,55,{fs:14,icon:"users",...BL});
const o1=P("Orchestrator splits the task",300,115,{fs:13.5,icon:"bot",...DK});
const wk=[["Weather worker","Check the weather",110],["Carrier worker","Check the carrier log",300],["Stock worker","Check stock levels",490]];
const w1=wk.map(w=>P(w[0],w[2],255,{fs:12.5,icon:"bot",fill:PAPER,stroke:EDGE}));
const d1=wk.map(w=>AR(300+(w[2]-300)*.3,142,w[2],226));
const tt=wk.map(w=>T(w[2],295,w[1],12,{}));
const f1=wk.map(w=>AR(w[2]-(w[2]-300)*.15,310,300+(w[2]-300)*.3,372,{dash:1,stroke:GOOD}));
const c1=P("Orchestrator combines the results",300,395,{fs:13.5,icon:"bot",...DK});
const n11=T(300,455,"A lead agent splits the job and sends each part to a worker.",14,{wt:600,fill:TXT});
const n12=T(300,481,"Workers run at the same time. Then the lead combines them.");
G[1]=[[h1,0],[o1,.6],...d1.map((d,i)=>[d,1.4+i*.2]),...w1.map((w,i)=>[w,1.6+i*.2]),...tt.map((t,i)=>[t,2.4+i*.2]),...f1.map((d,i)=>[d,4.4+i*.2]),[c1,5],[n11,6],[n12,6.6]];
/* 2 contexts */
const h2=P("Each worker has its own, smaller context",300,55,{fs:13.5,icon:"history",...BL});
const bs=[["Weather worker",35,"#dbe7ff"],["Carrier worker",40,"#fde9d6"],["Stock worker",35,"#e6f1dc"],["Orchestrator",25,"#e8dfd2"]];
const b2=bs.map((b,i)=>{const g=R(mk("g",{},svg));const y=105+i*66;txt(g,50,y+8,b[0],{fs:13.5,wt:700});mk("rect",{x:50,y:y+16,width:500,height:30,rx:8,fill:PAPER,stroke:EDGE,"stroke-width":1.4},g);mk("rect",{x:50,y:y+16,width:5*b[1],height:30,rx:8,fill:b[2],stroke:EDGE,"stroke-width":1.4},g);txt(g,60+5*b[1],y+36,i<3?"rules + its own source":"rules + 3 short summaries",{fs:12.5,wt:600,fill:TXT});return g});
const n21=T(300,400,"A worker only reads its own source.",14,{wt:600,fill:TXT});
const n22=T(300,426,"It sends back a short summary, not everything it read.");
const n23=T(300,450,"So the lead's window stays small. Sizes are examples.",12.5);
G[2]=[[h2,0],...b2.map((b,i)=>[b,.8+i*.9]),[n21,5],[n22,5.6],[n23,6.2]];
/* 3 handoff */
const h3=P("Handoff: control moves to another agent",300,40,{fs:13.5,icon:"arrow-right-left",...BL});
const ls=[["User",110,"user",AM],["Triage agent",300,"bot",BL],["Billing agent",490,"bot",DK]];
const ph=ls.map(l=>P(l[0],l[1],88,{fs:12.5,icon:l[2],...l[3]}));
const ll=ls.map((l,i)=>R(mk("line",{x1:l[1],y1:108,x2:l[1],y2:i===1?240:410,stroke:"#8b8378","stroke-width":1.6,"stroke-dasharray":"5 5"},svg)));
const xm=IC("x",290,232,20,BAD);
const ms=[[110,300,150,"I was charged twice.",0],[300,490,210,"hand off to billing",1],[490,110,285,"Two charges found",0],[110,490,350,"Refund one, please",0]];
const m3=ms.map(m=>{const a=AR(m[0]+(m[0]<m[1]?8:-8),m[2],m[1]+(m[0]<m[1]?-8:8),m[2],m[4]?{stroke:"#b4561c"}:{});const lx=m[0]===490?200:(m[0]+m[1])/2;const t=T(lx,m[2]-9,m[3],12,{fill:TXT});return [a,t]});
const n31=T(300,452,"In a handoff, one agent passes the whole conversation on.",14,{wt:600,fill:TXT});
const n32=T(300,478,"The first agent steps out. The user now talks to billing.");
const n33=T(300,502,"Unlike a worker, the new agent owns the next replies.");
G[3]=[[h3,0],...ph.map((p,i)=>[p,.6+i*.2]),...ll.map((l,i)=>[l,1+i*.2]),[m3[0][0],2],[m3[0][1],2.1],[m3[1][0],3.4],[m3[1][1],3.5],[xm,4.4],[m3[2][0],5],[m3[2][1],5.1],[m3[3][0],6.2],[m3[3][1],6.3],[n31,7.2],[n32,7.8],[n33,8.4]];
/* 4 passing context */
const h4=P("What does the next agent receive?",300,50,{fs:13.5,icon:"file-text",...BL});
const pa=R(panel(svg,30,90,250,260,"Pass everything","x",{head:"#fde9d6"}));
const gl=Array.from({length:9},(_,i)=>{const g=R(mk("rect",{x:50,y:145+i*21,width:[200,170,210,150,190,205,160,180,120][i],height:11,rx:4,fill:"#d9d0c2"},svg));return g});
const pt=R(panel(svg,320,90,250,260,"Pass a note","check",{head:"#e6f1dc"}));
const nt=["goal: refund extra charge","done: order 1042 found","found: charged twice","needs: refund, then reply","limit: refund one charge"].map((s,i)=>R(txt(svg,336,152+i*38,s,{fs:12,wt:600})));
const n41=T(300,400,"A handoff note carries what the next agent needs.",14,{wt:600,fill:TXT});
const n42=T(300,426,"Passing the whole history is long, costly and may hold");
const n43=T(300,448,"details the next agent should not see.");
const n44=T(300,478,"The note's fields are an example, not a standard.",12.5);
G[4]=[[h4,0],[pa,.6],...gl.map((g,i)=>[g,1.2+i*.12]),[pt,2.8],...nt.map((n,i)=>[n,3.4+i*.6]),[n41,6.6],[n42,7.2],[n43,7.4],[n44,8]];
/* 5 when not */
const h5=P("When not to split the work",300,50,{fs:13.5,icon:"scale",...BL});
const cb=[["Chat",1,24],["Single agent",4,96],["Multi-agent",15,360]];
const b5=cb.map((c,i)=>{const g=R(mk("g",{},svg));const y=95+i*46;txt(g,50,y+20,c[0],{fs:13,wt:700});mk("rect",{x:190,y:y,width:c[2],height:30,rx:7,fill:i===2?"#fde9d6":"#e6f1dc",stroke:i===2?BAD:GOOD,"stroke-width":1.6},g);txt(g,i===2?198:198+c[2],y+20,`about ${c[1]}x tokens`,{fs:12.5,wt:600});return g});
const sc=T(300,250,"Token use reported by Anthropic for its research system.",12);
const p5=R(panel(svg,50,280,500,150,"Keep one agent when","circle-check",{head:"#e6f1dc"}));
const k5=["the parts depend on each other","every agent needs the same context","the task is small"].map((s,i)=>R(txt(svg,80,342+i*30,s,{fs:14,wt:600})));
const n51=T(300,470,"More agents means more model calls and more cost.",14,{wt:600,fill:TXT});
const n52=T(300,496,"Split only when the parts really are separate.");
G[5]=[[h5,0],...b5.map((b,i)=>[b,.8+i*.8]),[sc,3.4],[p5,4],...k5.map((k,i)=>[k,4.6+i*.6]),[n51,6.8],[n52,7.4]];
/* 6 solved */
const t6=task(55);
const rr=[["Weather worker","mild, no effect"],["Carrier worker","hub delayed two days"],["Stock worker","all items in stock"]];
const r6=rr.map((r,i)=>{const g=R(mk("g",{},svg));const y=105+i*70;box(g,50,y,500,56,{flat:1,fill:PAPER});const ic=iconEl("bot",22);ic.setAttribute("x",66);ic.setAttribute("y",y+17);g.appendChild(ic);txt(g,100,y+34,r[0],{fs:14,wt:700});txt(g,534,y+34,r[1],{fs:13.5,a:"end",fill:"#2c4a17",wt:600});return g});
const a6=AR(300,320,300,356);
const c6=P("Answer: the carrier delay made deliveries late",300,380,{fs:13.5,icon:"circle-check",...OK});
const n61=T(300,440,"Three workers each read one source and reported back.",14,{wt:600,fill:TXT});
const n62=T(300,466,"The lead combined three short results into one answer.");
const n63=T(300,492,"Findings are examples. Handoffs suit moving a chat to a specialist.",12.5);
G[6]=[[t6,0],...r6.map((r,i)=>[r,.8+i*.8]),[a6,3.6],[c6,4],[n61,5.2],[n62,5.8],[n63,6.4]];
hid(...A);}
const STEPS=LZ(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not let one agent do all of it?",h:"One agent, one crowded window",b:`<p>The task: <b>"Why were deliveries late this week?"</b> One agent could read the weather report, the carrier log and the stock sheet.</p><p>All of it goes into one context window, the text the model can see at once. It fills up, though the three checks do not depend on each other.</p>`,k:"Independent parts do not need to share one window.",f:"Sizes in the bar are examples."},
{t:"Orchestrator",tag:"STEP 1",q:"How can the parts be worked separately?",h:"Orchestrator and workers",b:`<p>An <b>orchestrator</b> is an agent that splits the task. It sends each part to a <b>worker</b>, a smaller agent with its own tools and instructions.</p><p>The workers run at the same time, and the orchestrator combines what comes back.</p>`,k:"Orchestrator-worker: split, run in parallel, combine."},
{t:"Context",tag:"STEP 2",q:"What do we gain?",h:"Small contexts",b:`<p>Each worker reads only its own source, so its window holds less. It sends back a short summary instead of everything it read.</p><p>The orchestrator's window holds only the summaries.</p>`,k:"Workers keep detail to themselves and return a summary.",f:"Bar sizes are examples."},
{t:"Handoff",tag:"STEP 3",q:"Is there another way to share work?",h:"A handoff passes control",b:`<p>In a <b>handoff</b>, one agent passes the whole conversation to another agent. A triage agent sees "I was charged twice" and hands off to billing.</p><p>Then billing answers the user directly. The first agent steps out.</p>`,k:"Orchestrator: the lead stays in charge. Handoff: the next agent takes over."},
{t:"Context passing",tag:"STEP 4",q:"What does the next agent get?",h:"Pass a note, not everything",b:`<p>The next agent knows nothing unless you pass it. Sending the whole history is long and may include details it does not need.</p><p>A short <b>handoff note</b> with the goal, what is done and the limits is usually enough.</p>`,k:"Hand over the facts the next agent needs, nothing more.",f:"The note fields are our example. There is no standard format."},
{t:"When not to split",tag:"STEP 5",q:"Should every task be split?",h:"Splitting has a price",b:`<p>Anthropic reported that agents use about 4 times the tokens of a chat, and its multi-agent research system about 15 times.</p><p>Keep one agent when parts depend on each other, need the same context, or the task is small.</p>`,k:"Split only when parts are separate and the task is big enough to pay for it.",f:"The 4x and 15x figures are from Anthropic's description of its own research system. Your numbers will differ."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we answer the lateness question?",h:"Three workers, one answer",b:`<p>Three workers each checked one source and reported one short line. The orchestrator joined them into one answer.</p><p>The same idea fits other tasks; handoffs fit when a chat should move to a specialist.</p>`,k:"Split independent parts, keep context small, hand over only what is needed.",f:"All findings here are made-up examples."}];
const LEARN=["Why one window is crowded","Orchestrator and workers","Small contexts","Handoffs","Passing context","When not to split"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The three parts are independent and each needs its own sources",1,"Right. Separate parts can run apart with small contexts."],["Each step needs the exact result of the one before",0,"No. Dependent steps are a poor fit for splitting."],["The task is tiny",0,"No. Splitting would cost more than it saves."]];
