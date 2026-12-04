let A=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._p=[x,y];return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const G=()=>R(mk("g",{},svg));
const CARD=(x,y,w,h,title,icon,head)=>{const g=G();panel(g,x,y,w,h,title,icon,head?{head}:{});return g};
const ROW=(g,x,y,w,fill,s,o={})=>{mk("rect",{x,y:y-16,width:w,height:26,rx:6,fill,"fill-opacity":.9},g);return txt(g,x+10,y+2,s,{fs:13,wt:600,...o})};
const BAR=(g,x,y,w,h,frac,col)=>{mk("rect",{x,y,width:w,height:h,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.2},g);return mk("rect",{x,y,width:Math.max(0,w*frac),height:h,rx:5,fill:col},g)};
const SH=(tl,l,at=.4,gap=.3)=>l.forEach((e,i)=>inn(tl,e,at+i*gap,{x:e._p?e._p[0]:0,y0:e._p?e._p[1]:0}));
const OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},MOD={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},PRC={fill:BLUE,stroke:"#2f4f9e",tc:"#1e3a8a",ic:"#1e3a8a"};
let L=[];const EX={};
const mkSteps=n=>Array.from({length:n},(_,i)=>tl=>{if(i)out(tl,L[i-1],0,.4);SH(tl,L[i],i?.5:.3,.35);if(EX[i])EX[i](tl)});
/* Running example: a lead agent investigates "why is checkout slow" across three areas: database, network, front end. Window size and token counts are examples. */
const AREAS=[["database","#dbe7ff"],["network","#e4dcf7"],["front end","#fde68a"]];
const WIN=(g,x,y,segs,label)=>{txt(g,x,y-8,label,{fs:12.5,fill:MUTE,wt:600});mk("rect",{x,y,width:500,height:28,rx:5,fill:"#e8dfd2",stroke:EDGE,"stroke-width":1.4},g);let cx=x;segs.forEach(s=>{const w=s[0]*2.5;mk("rect",{x:cx,y,width:w,height:28,fill:s[1],stroke:EDGE,"stroke-width":1.2},g);cx+=w})};
function buildWorld(){resetWorld();A=[];L=[];
/* 0 problem */
const g0=G();WIN(g0,50,90,[[10,"#e8c9a0"],[40,AREAS[0][1]],[40,AREAS[1][1]],[40,AREAS[2][1]]],"One agent, window of 200,000 tokens (example)");
const lg=G();[["its own instructions, 10,000","#e8c9a0"],["database logs, 40,000",AREAS[0][1]],["network logs, 40,000",AREAS[1][1]],["front-end logs, 40,000",AREAS[2][1]]].forEach((s,i)=>{const y=170+i*30;mk("rect",{x:70,y:y-12,width:14,height:14,fill:s[1],stroke:EDGE,"stroke-width":1.3},lg);txt(lg,96,y,s[0],{fs:13.5,wt:600})});
const x0=P("130,000 tokens of raw logs in one window",300,320,{fs:14,icon:"x",...BADP});
const n0=T(300,380,"The agent must read everything itself, so its window fills with");const n0b=T(300,404,"detail it needs only once. Can part of the work happen elsewhere?");
L[0]=[g0,lg,x0,n0,n0b];
/* 1 clean context */
const ld=P("Lead agent",150,70,{fs:14,icon:"bot",...PRC});
const a1=R(arrow(svg,225,70,370,70));const tk=P("task: check the database",300,40,{fs:12.5,icon:"file-text",...INP});
const sa=P("Subagent",450,70,{fs:14,icon:"bot",...MOD});
const g1=G();WIN(g1,50,150,[[10,"#e8c9a0"]],"Lead agent window");WIN(g1,50,240,[[3,"#e8c9a0"]],"Subagent window: starts nearly empty (its own short instructions)");
const n1=T(300,330,"A subagent is a child agent started for one subtask. It gets");const n1b=T(300,354,"a fresh window with only the task, not the lead's whole history.");
L[1]=[ld,tk,a1,sa,g1,n1,n1b];
/* 2 work inside */
const ld2=P("Lead agent",150,70,{fs:14,icon:"bot",...PRC});const sa2=P("Subagent reads the database logs",410,70,{fs:13,icon:"search",...MOD});
const g2=G();WIN(g2,50,150,[[10,"#e8c9a0"]],"Lead agent window: unchanged");WIN(g2,50,240,[[3,"#e8c9a0"],[40,AREAS[0][1]]],"Subagent window: reads 40,000 tokens of logs");
const n2=T(300,330,"The heavy reading happens inside the subagent's window.");const n2b=T(300,354,"The lead agent's window stays small and focused.");
L[2]=[ld2,sa2,g2,n2,n2b];
/* 3 return */
const c3=CARD(40,50,520,130,"Subagent's window","bot","#e4dcf7");
txt(c3,60,120,"logs, queries, traces, dead ends",{fs:13.5});txt(c3,60,150,"40,000 tokens",{fs:18,wt:700});
const a3=R(arrow(svg,300,182,300,226));
const r3=CARD(40,230,520,150,"Returned to the lead: about 500 tokens","message-square","#cfe5b4");
ROW(r3,56,300,488,"#e6f1dc","Slow query on orders table.",{fs:13});ROW(r3,56,336,488,"#e6f1dc","No index on customer_id (query log, line 812).",{fs:13});
const n3=T(300,430,"Only a condensed result comes back. Ask for pointers such as file");const n3b=T(300,454,"and line, since the details that stay behind are gone for the lead.");
L[3]=[c3,a3,r3,n3,n3b];
/* 4 parallel */
const g4=G();AREAS.forEach((a,i)=>{const y=110+i*80;const p=pill(g4,"Subagent: "+a[0],{fs:13.5,icon:"bot",fill:a[1]});S(p,{x:130,y});BAR(g4,260,y-10,200,20,1,"#3f7a22");txt(g4,470,y+5,"done",{fs:12.5,fill:MUTE,wt:600});const aa=mk("line",{x1:0,y1:0,x2:0,y2:0},g4)});
txt(g4,50,60,"Three subagents, started together",{fs:13,wt:700});
const sm=P("time: about the slowest one, not the sum",300,370,{fs:13.5,icon:"timer",...OK});
const n4=T(300,430,"Independent subtasks can run at the same time, and each returns a");const n4b=T(300,454,"short summary. The lead combines the three results.");
L[4]=[g4,sm,n4,n4b];
/* 5 trade-offs */
const gn=CARD(25,60,265,220,"Gain","circle-check","#cfe5b4");["lead stays focused","parallel speed","separate tools and prompts"].forEach((s,i)=>ROW(gn,37,130+i*52,241,"#e6f1dc",s,{fs:12.5}));
const cs=CARD(310,60,265,220,"Cost","triangle-alert","#fde9d6");["more tokens in total","details are compressed away","needs clear task wording"].forEach((s,i)=>ROW(cs,322,130+i*52,241,"#fde9d6",s,{fs:12.5}));
const n5=T(300,330,"Anthropic reported that its multi-agent research system used about");const n5b=T(300,354,"15 times the tokens of a chat. Use it when the task is worth that.");
L[5]=[gn,cs,n5,n5b];
/* 6 solved */
const g6=G();WIN(g6,50,80,[[10,"#e8c9a0"],[40,AREAS[0][1]],[40,AREAS[1][1]],[40,AREAS[2][1]]],"Before: one agent reads everything (130,000)");
WIN(g6,50,170,[[10,"#e8c9a0"],[1.5,"#cfe5b4"]],"After: lead plus three summaries (11,500)");
txt(g6,50,236,"3 summaries x about 500 tokens = 1,500",{fs:12.5,fill:MUTE});
const r6=P("Cause: no index on orders.customer_id",300,300,{fs:14.5,icon:"circle-check",...OK});
const n6=T(300,370,"The subagents read 120,000 tokens between them, but the lead");const n6b=T(300,394,"held only 1,500 and could reason clearly. Numbers are examples.");
L[6]=[g6,r6,n6,n6b];
hid(...A);}
const STEPS=mkSteps(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if a task needs reading far more than the window can hold well?",h:"One agent reads everything itself",b:`<p>A lead agent must find out <b>why checkout is slow</b>. It has to read database, network and front-end logs, 40,000 tokens each.</p><p>Its window now holds 130,000 tokens, mostly raw logs it needs only once.</p>`,k:"Raw detail fills the window and blurs the agent's focus.",f:"Window size and token counts are examples."},
{t:"Clean window",tag:"STEP 1",q:"Can someone else do the reading?",h:"A subagent starts with a clean window",b:`<p>A <b>subagent</b> is a child agent started for one subtask. The lead gives it a task such as "check the database", and nothing else from its own history.</p><p>The subagent's window starts almost empty.</p>`,k:"A subagent has its own context window, separate from the lead's."},
{t:"Work inside",tag:"STEP 2",q:"Where does the reading happen?",h:"The heavy work stays inside",b:`<p>The subagent reads the 40,000 tokens of database logs in its own window.</p><p>The lead agent's window does not change.</p>`,k:"Noisy work is kept out of the lead's context."},
{t:"Return",tag:"STEP 3",q:"What does the lead get back?",h:"Only a short result returns",b:`<p>When it finishes, the subagent sends back a short summary, here about 500 tokens: a slow query and a missing index, with a line number.</p><p>The 40,000 tokens it read stay behind.</p>`,k:"Return a condensed result, with pointers to the evidence.",f:"The size is an example. Anthropic describes subagent summaries of often 1,000 to 2,000 tokens."},
{t:"Parallel",tag:"STEP 4",q:"Must the three areas be checked one by one?",h:"Run subagents in parallel",b:`<p>The three areas do not depend on each other, so the lead starts three subagents at once. Each reads its own logs and returns a summary.</p><p>Total time is about the slowest one, not the sum.</p>`,k:"Independent subtasks can run side by side.",f:"The orchestrator-worker pattern is covered in Orchestrator-worker and handoffs."},
{t:"Trade-offs",tag:"STEP 5",q:"What does it cost?",h:"More tokens and less detail",b:`<p>Each subagent has its own window, so total tokens go up. Summaries drop detail, and a vague task makes a vague result.</p><p>In Anthropic's multi-agent research system, usage was about 15 times that of a chat, so it suits valuable tasks.</p>`,k:"Subagents trade extra cost for focus and speed.",f:"The 15 times figure is Anthropic's report for its own research system, not a general rule."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"How did the lead end up?",h:"A small window and a clear answer",b:`<p>Three subagents read 120,000 tokens between them. The lead holds only three summaries of about 500 tokens each.</p><p>With a clear head, it names the cause: no index on the customer column of the orders table.</p>`,k:"Subagents turn a huge reading job into three short reports.",f:"Numbers are examples."}];
const LEARN=["Why one agent reading everything struggles","What a subagent is","Where the heavy work happens","What comes back","How parallel runs work","What subagents cost"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The heavy reading stays in the subagent's window; only a summary returns",1,"Right. The lead keeps a small, focused context."],["The subagent shares the lead's full window",0,"No. A subagent starts with its own, clean window."],["It always saves tokens overall",0,"No. Each subagent has its own window, so total tokens usually go up."]];
