let A=[],G=[];const R=e=>(A.push(e),e);
const P=(s,x,y,o={})=>{const g=R(pill(svg,s,o));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,fs=13.5,o={})=>R(txt(svg,x,y,s,{fs,a:"middle",fill:MUTE,...o}));
const IC=(n,x,y,sz=20,c)=>{const e=iconEl(n,sz);e.setAttribute("x",x);e.setAttribute("y",y);e.setAttribute("color",c||TXT);svg.appendChild(e);return R(e)};
const AR=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const BX=(x,y,w,h,o={})=>R(box(svg,x,y,w,h,{flat:1,...o}));
const IN=(tl,e,at,d)=>inn(tl,e,at,{x:e._x||0,y0:e._y||0,d});
const MK=(G,X={})=>G.map((g,i)=>tl=>{const p=i?G[i-1]:[];const gone=p.filter(e=>!g.some(a=>a[0]===e[0])).map(a=>a[0]);if(gone.length)out(tl,gone,0,.4);g.forEach(a=>{if(!p.some(b=>b[0]===a[0]))IN(tl,a[0],.6+a[1])});if(X[i])X[i](tl)});
const DK={fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},AM={fill:AMBER,stroke:"#b4561c"},BL={fill:BLUE,stroke:EDGE},OK={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},NO={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const LZ=(n,X)=>Array.from({length:n},(_,i)=>tl=>MK(G,X||{})[i](tl));
/* Running example: the support email "I was charged twice." Tool names and replies are examples. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const e0=P("I was charged twice.",300,60,{fs:14,icon:"mail",...AM});
const a0=AR(300,86,300,126);
const p0=R(panel(svg,60,130,480,220,"One agent that does every job","bot"));
const tn=["lookup_order","issue_refund","update_address","check_status_page","reset_password","cancel_plan"];
const t0=tn.map((n,i)=>P(n,170+(i%2)*260,200+Math.floor(i/2)*58,{fs:12.5,icon:"wrench",fill:PAPER,stroke:EDGE}));
const n01=T(300,410,"Every email sees every tool and every instruction.",14,{wt:600,fill:TXT});
const n02=T(300,436,"The more jobs one setup holds, the more room for a wrong choice.");
const n03=T(300,462,"Agent patterns are ways to arrange agents and tools instead.");
G[0]=[[e0,0],[a0,.5],[p0,1],...t0.map((t,i)=>[t,1.5+i*.3]),[n01,4],[n02,4.7],[n03,5.4]];
/* 1 single */
const h1=P("Pattern 1: single tool-using agent",300,55,{fs:14,icon:"bot",...BL});
const e1=P("I was charged twice.",300,115,{fs:13,icon:"mail",...AM});
const a1=AR(300,140,300,196);
const g1=P("Agent",300,225,{fs:16,w:50,icon:"bot",...DK});
const tl1=[["lookup_order",120],["issue_refund",300],["write_reply",480]].map(t=>P(t[0],t[1],390,{fs:12.5,icon:"wrench",fill:PAPER,stroke:EDGE}));
const ar1=tl1.map((t,i)=>AR(300+(i-1)*34,252,t._x+(i-1)*-0+(i==1?0:(i==0?30:-30)),366,{dash:1}));
const n11=T(300,450,"One model loop with a set of tools.",14,{wt:600,fill:TXT});
const n12=T(300,476,"It chooses a tool, reads the result and goes again.");
const n13=T(300,500,"Best when there are few tools and one clear job.");
G[1]=[[h1,0],[e1,.5],[a1,1],[g1,1.4],...ar1.map((a,i)=>[a,2.2+i*.3]),...tl1.map((t,i)=>[t,2.4+i*.3]),[n11,4.4],[n12,5],[n13,5.6]];
/* 2 router */
const h2=P("Pattern 2: router",300,55,{fs:14,icon:"route",...BL});
const e2=P("I was charged twice.",300,115,{fs:13,icon:"mail",...AM});
const a2=AR(300,140,300,170);
const r2=P("Router",300,200,{fs:16,w:60,icon:"route",...BL});
const ag=[["Billing agent",110],["Orders agent",300],["Tech agent",490]];
const ar2=ag.map(a=>AR(300+(a[1]-300)*.3,228,a[1],298,{dash:a[1]!==110}));
const ag2=ag.map((a,i)=>P(a[0],a[1],325,{fs:12.5,icon:"bot",...(i===0?OK:{fill:PAPER,stroke:EDGE})}));
const n21=T(300,420,"A router reads the request once and picks one path.",14,{wt:600,fill:TXT});
const n22=T(300,446,"Each path is a small agent with its own tools and prompt.");
const n23=T(300,470,"Best when requests fall into clearly different kinds.");
const n24=T(300,500,"Billing wins for this email; the other two stay idle.",12.5);
G[2]=[[h2,0],[e2,.5],[a2,1],[r2,1.3],...ar2.map((a,i)=>[a,2.2+i*.2]),...ag2.map((a,i)=>[a,2.4+i*.2]),[n21,4.2],[n22,4.8],[n23,5.4],[n24,6]];
/* 3 planner */
const h3=P("Pattern 3: planner and executor",300,55,{fs:14,icon:"list-checks",...BL});
const pl=P("Planner writes the steps first",300,110,{fs:13,icon:"clipboard-list",...BL});
const p3=R(panel(svg,80,150,440,190,"The plan","list-checks"));
const st=["look up the order","check for a second charge","refund the extra charge","write the reply"];
const r3=st.map((s,i)=>R(txt(svg,140,208+i*34,`${i+1}. ${s}`,{fs:14,wt:600})));
const k3=st.map((s,i)=>IC("circle-check",104,191+i*34,20,GOOD));
const ex=P("Executor does one step at a time",300,380,{fs:13,icon:"bot",...DK});
const n31=T(300,440,"The plan is written before any tool runs.",14,{wt:600,fill:TXT});
const n32=T(300,466,"The executor ticks off each step and can follow it.");
const n33=T(300,490,"Best for longer jobs where order matters (covered in Planning).");
G[3]=[[h3,0],[pl,.5],[p3,1],...r3.map((r,i)=>[r,1.6+i*.6]),[ex,4.2],...k3.map((k,i)=>[k,4.8+i*.6]),[n31,7.2],[n32,7.8],[n33,8.4]];
/* 4 orchestrator */
const h4=P("Pattern 4: orchestrator with sub-agents",300,55,{fs:14,icon:"users",...BL});
const o4=P("Orchestrator",300,125,{fs:15,icon:"bot",...DK});
const wk=[["Orders worker",110],["Payments worker",300],["Policy worker",490]];
const sx=w=>300+(w[1]-300)*.3;const d4=wk.map(w=>AR(sx(w)-12,152,w[1]-12,236));
const u4=wk.map(w=>AR(w[1]+12,236,sx(w)+12,152,{dash:1,stroke:GOOD}));
const w4=wk.map(w=>P(w[0],w[1],255,{fs:12.5,icon:"bot",fill:PAPER,stroke:EDGE}));
const l4=[T(300,330,"Solid arrows send tasks. Dashed green arrows return results.",12.5)];
const n41=T(300,390,"The orchestrator splits the job and sends parts out.",14,{wt:600,fill:TXT});
const n42=T(300,416,"Workers run separately, then it combines their results.");
const n43=T(300,440,"Best when parts are independent (covered in Orchestrator-worker).");
G[4]=[[h4,0],[o4,.5],...w4.map((w,i)=>[w,1.2+i*.3]),...d4.map((d,i)=>[d,2.2+i*.2]),...u4.map((d,i)=>[d,3.8+i*.2]),[l4[0],4.2],[n41,5],[n42,5.6],[n43,6.2]];
/* 5 evaluator */
const h5=P("Pattern 5: evaluator-optimizer",300,55,{fs:14,icon:"repeat",...BL});
const wr=P("Writer drafts",120,140,{fs:13,icon:"pencil",...BL});
const ev=P("Evaluator checks",480,140,{fs:13,icon:"scale",...DK});
const f5=AR(205,128,395,128),b5=AR(395,152,205,152,{dash:1,stroke:BAD});
const fl=[T(300,118,"draft",12),T(300,176,"feedback",12,{fill:BAD})];
const p5=R(panel(svg,70,210,460,140,"Rounds (example)","history"));
const rr=[["Round 1: refund amount is missing","x",NO,242],["Round 2: reply passes the checks","check",OK,298]];
const r5=rr.map(r=>{const g=P(r[0],300,r[3]+36,{fs:13,icon:r[1],...r[2]});return g});
const n51=T(300,410,"One step writes, another step judges the result.",14,{wt:600,fill:TXT});
const n52=T(300,436,"Feedback goes back until the checks pass or a limit is hit.");
const n53=T(300,460,"Best when quality can be checked against clear criteria.");
G[5]=[[h5,0],[wr,.5],[ev,.9],[f5,1.5],[fl[0],1.6],[r5[0],3],[b5,3.6],[fl[1],3.7],[r5[1],5],[p5,0.2],[n51,6],[n52,6.6],[n53,7.2]];
/* 6 table */
const rows=[["Single tool-using agent","bot","Few tools, one clear job"],["Router","route","Clearly different kinds of request"],["Planner and executor","list-checks","Long job where order matters"],["Orchestrator with sub-agents","users","Parts that can run separately"],["Evaluator-optimizer","repeat","Quality can be checked with clear criteria"]];
const c6=R(panel(svg,30,50,540,400,"Pick by the shape of the job","gauge"));
const r6=rows.map((r,i)=>{const g=R(mk("g",{},svg));const y=110+i*68;const ic=iconEl(r[1],22);ic.setAttribute("x",52);ic.setAttribute("y",y);g.appendChild(ic);txt(g,86,y+16,r[0],{fs:14.5,wt:700});txt(g,86,y+38,"Use when: "+r[2],{fs:13,fill:MUTE});return g});
const n61=T(300,490,"Patterns combine: a router can send to a planner.",13.5,{wt:600,fill:TXT});
const n62=T(300,516,"Start with the simplest pattern that does the job.");
G[6]=[[c6,0],...r6.map((r,i)=>[r,1+i*.8]),[n61,5.4],[n62,6]];
/* 7 solved */
const e7=P("I was charged twice.",300,65,{fs:14,icon:"mail",...AM});
const a7=AR(300,92,300,124);
const r7=P("Router: this is billing",300,150,{fs:13.5,icon:"route",...BL});
const a72=AR(300,178,300,216);
const b7=P("Billing agent (tool-using)",300,242,{fs:13.5,icon:"bot",...DK});
const tl7=[["lookup_order",140],["issue_refund",460]].map(t=>P(t[0],t[1],330,{fs:12.5,icon:"wrench",fill:PAPER,stroke:EDGE}));
const ar7=[AR(270,270,170,308,{dash:1}),AR(330,270,430,308,{dash:1})];
const a73=AR(300,272,300,386);
const v7=P("Evaluator checks the reply",300,410,{fs:13.5,icon:"scale",...DK});
const a74=AR(300,438,300,470);
const o7=P("Reply sent, one charge refunded",300,495,{fs:13.5,icon:"circle-check",...OK});
const n7=T(300,550,"Patterns are building blocks. Example flow, not the only design.",12.5);
G[7]=[[e7,0],[a7,.5],[r7,.8],[a72,1.6],[b7,1.9],...ar7.map((a,i)=>[a,2.8+i*.3]),...tl7.map((t,i)=>[t,3+i*.3]),[a73,4],[v7,4.4],[a74,5.2],[o7,5.5],[n7,6.4]];
hid(...A);}
const STEPS=LZ(8);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Can one agent handle every kind of email?",h:"One setup, every job",b:`<p>A support inbox gets billing, orders, tech and account emails. We could give one agent all the tools and instructions for all of them, starting with <b>"I was charged twice."</b></p><p>That gets crowded, so people arrange agents into <b>patterns</b>, which are reusable layouts for how agents and tools connect.</p>`,k:"A pattern is a reusable way to arrange agents and tools."},
{t:"Single agent",tag:"STEP 1",q:"What is the simplest layout?",h:"Single tool-using agent",b:`<p>One model in a loop with a few tools. It picks a tool, reads the result and decides again (covered in The agent loop).</p><p>For a small job with a few tools this is enough, and it is the easiest to test.</p>`,k:"Start here. Add structure only when this stops being enough."},
{t:"Router",tag:"STEP 2",q:"What if the emails are very different?",h:"Router",b:`<p>A <b>router</b> reads the request once and sends it to one of several specialist agents. Our email goes to the billing agent.</p><p>Each specialist has fewer tools and a shorter prompt.</p>`,k:"Router: choose the right specialist once, up front."},
{t:"Planner",tag:"STEP 3",q:"What if one job has many steps?",h:"Planner and executor",b:`<p>A <b>planner</b> first writes the list of steps. An <b>executor</b> then does them one by one and ticks them off.</p><p>The plan is written before any tool runs, so you can read and check it.</p>`,k:"Planner and executor: decide the steps first, then do them."},
{t:"Orchestrator",tag:"STEP 4",q:"What if parts can run separately?",h:"Orchestrator with sub-agents",b:`<p>An <b>orchestrator</b> agent splits the job and hands parts to <b>sub-agents</b>, which are smaller agents with their own tools. They send results back and the orchestrator combines them.</p><p>This helps when the parts do not depend on each other.</p>`,k:"Orchestrator: split the job, delegate, combine."},
{t:"Evaluator",tag:"STEP 5",q:"How do we improve the quality of a reply?",h:"Evaluator-optimizer",b:`<p>One step writes a draft. A second step, the <b>evaluator</b>, checks it against clear criteria and sends back feedback.</p><p>The writer tries again until the checks pass or a round limit is reached.</p>`,k:"Write, judge, improve, with a limit on rounds.",f:"The two rounds shown are an example. Real loops need a maximum number of rounds."},
{t:"Choosing",tag:"STEP 6",q:"Which one do I pick?",h:"Match the pattern to the job",b:`<p>Look at the shape of the job: one job, kinds of request, ordered steps, separable parts, or checkable quality.</p><p>Patterns combine, and the simplest one that works is the best one.</p>`,k:"Choose by the shape of the job, not by what sounds advanced.",f:"Pattern names vary between authors. These five are common ones."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how is the double charge handled?",h:"Patterns combined",b:`<p>A router sends <b>"I was charged twice."</b> to the billing agent. That single tool-using agent looks up the order and refunds the extra charge.</p><p>An evaluator checks the reply before it is sent.</p>`,k:"Small, well-chosen blocks beat one giant agent.",f:"Tool names and the flow are an example, not a fixed design."}];
const LEARN=["Why one big agent crowds","Single tool-using agent","Router","Planner and executor","Orchestrator with sub-agents","Evaluator-optimizer","How to choose"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["The requests fall into clearly different kinds",1,"Right. A router picks a specialist for each kind."],["The agent has one job and two tools",0,"No. A single tool-using agent is enough there."],["You want the model to skip all checks",0,"No. Patterns add structure; they do not remove checks."]];
