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
/* Running example: building our support agent. The code is a sketch, not a real SDK. */
function buildWorld(){resetWorld();A=[];G=[];
/* 0 */
const h0=P("Task: build our support agent",300,50,{fs:14,icon:"bot",...AM});
const cd=(x,t,icon,hd,ls)=>{const p=R(panel(svg,x,100,255,200,t,icon,{head:hd}));const l=ls.map((s,i)=>R(txt(svg,x+16,160+i*30,s,{fs:12.5,wt:600})));return [p,l]};
const c1=cd(30,"Plain SDK","code","#dbe7ff",["You write the loop.","You call the model's","API directly.","Full control, more to write."]);
const c2=cd(315,"Framework","package","#fde9d6",["Loop, state and tools","come ready-made.","You learn its way","of working."]);
const n01=T(300,350,"Two roads lead to the same agent.",14,{wt:600,fill:TXT});
const n02=T(300,376,"One gives control, the other saves work. Which fits?");
G[0]=[[h0,0],[c1[0],.8],...c1[1].map((l,i)=>[l,1.4+i*.4]),[c2[0],3.4],...c2[1].map((l,i)=>[l,4+i*.4]),[n01,6],[n02,6.6]];
/* 1 plain */
const h1=P("Plain SDK: you write the loop",300,50,{fs:13.5,icon:"code",...BL});
const p1=R(panel(svg,50,90,500,230,"A loop in pseudo-code (a sketch)","code"));
const cl=["history = [the user's message]","repeat up to 10 turns:","   reply = call_model(history, tools)","   if no tool request: return reply","   result = run_the_tool(reply)","   add reply and result to history"].map((s,i)=>R(txt(svg,76,148+i*27,s,{fs:13,wt:500})));
const wy=P("Also yours to write: retries, saved state, tracing",300,370,{fs:13,icon:"wrench",...AM});
const n11=T(300,425,"This is the agent loop from earlier lessons, in your own code.",14,{wt:600,fill:TXT});
const n12=T(300,451,"Nothing is hidden, so it is easy to read and to debug.");
G[1]=[[h1,0],[p1,.6],...cl.map((c,i)=>[c,1.2+i*.5]),[wy,4.6],[n11,5.6],[n12,6.2]];
/* 2 adds */
const h2=P("What a framework can add",300,45,{fs:13.5,icon:"package",...BL});
const tl=[["repeat","Loop","runs until done"],["wrench","Tool setup","from your functions"],["save","State saving","checkpoints"],["activity","Tracing","records each step"],["arrow-right-left","Handoffs","pass to other agents"],["shield","Guardrails","input and output checks"]].map((t,i)=>{const g=R(mk("g",{},svg));const x=30+(i%3)*190,y=90+Math.floor(i/3)*130;box(g,x,y,170,110,{flat:1,fill:PAPER});const ic=iconEl(t[0],26);ic.setAttribute("x",x+72);ic.setAttribute("y",y+12);g.appendChild(ic);txt(g,x+85,y+68,t[1],{fs:14,wt:700,a:"middle"});txt(g,x+85,y+90,t[2],{fs:12,a:"middle",fill:MUTE});return g});
const n21=T(300,395,"Ready-made parts you would otherwise write yourself.",14,{wt:600,fill:TXT});
const n22=T(300,421,"Each is a topic from earlier lessons: loop, tools, state, tracing.");
const n23=T(300,445,"No framework has everything, and the lists change over time.",12.5);
G[2]=[[h2,0],...tl.map((t,i)=>[t,.8+i*.6]),[n21,4.8],[n22,5.4],[n23,6]];
/* 3 costs */
const h3=P("What a framework can cost",300,45,{fs:13.5,icon:"scale",...BL});
const ly=["Your agent code","Framework","Model SDK","Model API"].map((l,i)=>{const g=R(mk("g",{},svg));const y=95+i*72;box(g,40,y,290,54,{flat:1,fill:i===1?"#fde9d6":PAPER,stroke:i===1?"#b4561c":EDGE});txt(g,185,y+33,l,{fs:14,wt:700,a:"middle"});return g});
const la=[0,1,2].map(i=>AR(185,95+i*72+56,185,95+(i+1)*72-2));
const ch=["new concepts to learn","updates change your code","one more layer to debug"].map((c,i)=>P(c,470,150+i*70,{fs:12,icon:"circle-alert",...AM}));
const ca=ch.map((c,i)=>AR(c._x-c.pw/2-6,c._y,334,c._y>0?167:167,{dash:1}));
const n31=T(300,415,"Each layer hides detail but adds something to learn.",14,{wt:600,fill:TXT});
const n32=T(300,441,"Moving off a framework later can mean rewriting your agent.");
const n33=T(300,465,"Pin the framework version so an update cannot surprise you.");
G[3]=[[h3,0],...ly.map((l,i)=>[l,.8+i*.5]),...la.map((a,i)=>[a,1.4+i*.5]),...ch.map((c,i)=>[c,3.2+i*.7]),[n31,5.6],[n32,6.2],[n33,6.8]];
/* 4 kinds */
const h4=P("Two kinds of framework",300,45,{fs:13.5,icon:"layers",...BL});
const pa=R(panel(svg,30,90,255,270,"Graph-based","workflow",{head:"#dbe7ff"}));
const pb=R(panel(svg,315,90,255,270,"Vendor agent SDK","bot",{head:"#fde9d6"}));
const ga=R(txt(svg,157,142,"for example LangGraph",{fs:11.5,a:"middle",fill:MUTE}));
const gb=R(txt(svg,442,142,"for example OpenAI Agents SDK",{fs:11.5,a:"middle",fill:MUTE}));
const gn=[P("model",157,190,{fs:12.5,icon:"brain",...DK}),P("tools",157,265,{fs:12.5,icon:"wrench",fill:PAPER,stroke:EDGE})];
const ge=[AR(140,208,140,244),AR(174,244,174,210,{dash:1})];
const gs=R(txt(svg,157,325,"nodes, edges, shared state",{fs:12.5,a:"middle",wt:600}));
const vb=["agent: instructions + tools","handoffs to other agents","guardrails, sessions, tracing"].map((s,i)=>R(txt(svg,330,190+i*40,s,{fs:12,wt:600})));
const vs=R(txt(svg,442,325,"agents as objects",{fs:12.5,a:"middle",wt:600}));
const n41=T(300,400,"Graph tools draw your loop as nodes and edges around saved state.",13.5,{wt:600,fill:TXT});
const n42=T(300,426,"Vendor SDKs give you agent objects with handoffs and guardrails.");
const n43=T(300,450,"Features change often. Check the current docs.",12.5);
G[4]=[[h4,0],[pa,.8],[ga,1.2],...gn.map((g,i)=>[g,1.6+i*.5]),...ge.map((e,i)=>[e,2.4+i*.4]),[gs,3.2],[pb,3.8],[gb,4.2],...vb.map((v,i)=>[v,4.6+i*.5]),[vs,6.2],[n41,7],[n42,7.6],[n43,8.2]];
/* 5 decision */
const h5=P("Decision guide",300,45,{fs:13.5,icon:"list-checks",...BL});
const dc=[["One agent, a few tools, a simple loop","Use: the plain SDK","#dbe7ff"],["Long runs, branches, human approval, saved state","Use: a graph framework","#e6f1dc"],["Handoffs and tracing, and one vendor is fine","Use: that vendor's agent SDK","#fff1d6"],["Not sure yet","Start plain, adopt a framework when it hurts",PAPER]].map((d,i)=>{const g=R(mk("g",{},svg));const y=90+i*84;box(g,40,y,520,70,{flat:1,fill:d[2]});txt(g,58,y+29,d[0],{fs:13.5,wt:700});txt(g,58,y+53,d[1],{fs:13,fill:MUTE,wt:600});return g});
const n51=T(300,440,"Pick by what the agent needs, not by what is popular.",14,{wt:600,fill:TXT});
const n52=T(300,466,"These are rules of thumb, not strict rules.",12.5);
G[5]=[[h5,0],...dc.map((d,i)=>[d,.8+i*.9]),[n51,5],[n52,5.6]];
/* 6 solved */
const h6=P("Our support agent, over time (example)",300,45,{fs:13.5,icon:"circle-check",...OK});
const s1=R(panel(svg,40,90,520,120,"Start","code",{head:"#dbe7ff"}));
const s1t=[R(txt(svg,66,150,"Plain SDK: one agent, three tools.",{fs:14,wt:600})),R(txt(svg,66,178,"Easy to read, trace and test.",{fs:13,fill:MUTE}))];
const sa=AR(300,214,300,254);
const s2=R(panel(svg,40,260,520,120,"Later","workflow",{head:"#e6f1dc"}));
const s2t=[R(txt(svg,66,320,"Needs approval steps and saved state.",{fs:14,wt:600})),R(txt(svg,66,348,"Now a graph framework earns its cost.",{fs:13,fill:MUTE}))];
const n61=T(300,430,"The choice followed the needs of the agent.",14,{wt:600,fill:TXT});
const n62=T(300,456,"The loop, tools and limits you learned apply in either case.");
G[6]=[[h6,0],[s1,.8],...s1t.map((t,i)=>[t,1.4+i*.5]),[sa,3],[s2,3.6],...s2t.map((t,i)=>[t,4.2+i*.5]),[n61,5.8],[n62,6.4]];
hid(...A);}
const STEPS=LZ(7);
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Do I need a framework to build an agent?",h:"Two roads",b:`<p>You want to build the support agent. You can call the model provider's <b>SDK</b>, the code library for its API, and write the loop yourself. Or you can use an <b>agent framework</b>, a library that supplies the loop and more.</p><p>Which one fits?</p>`,k:"The choice is control against ready-made parts."},
{t:"Plain SDK",tag:"STEP 1",q:"How much work is the plain way?",h:"The loop in your own code",b:`<p>The agent loop from earlier lessons is a few lines: call the model, run the requested tool, add the result, repeat.</p><p>Everything is visible. You also write retries, saved state and tracing yourself.</p>`,k:"Plain SDK: simple and transparent, but you build the extras.",f:"The code is a sketch, not a real SDK."},
{t:"Frameworks add",tag:"STEP 2",q:"What does a framework give me?",h:"Ready-made parts",b:`<p>Frameworks typically supply the loop, tool setup, state saving, tracing, handoffs and guardrails.</p><p>Each one is a topic you already met, written once so you do not repeat it.</p>`,k:"A framework packages the common parts of an agent.",f:"No framework has every part, and the lists change over time."},
{t:"Costs",tag:"STEP 3",q:"What do I pay for that?",h:"Lock-in and complexity",b:`<p>A framework is another layer between your code and the model. You learn its concepts, follow its updates, and debug through it.</p><p>Moving away later can mean rewriting the agent. Pin the version.</p>`,k:"Frameworks save work now and can cost flexibility later."},
{t:"Kinds",tag:"STEP 4",q:"Are all frameworks alike?",h:"Graph tools and vendor SDKs",b:`<p>A <b>graph-based</b> framework, for example LangGraph, lets you draw the loop as nodes and edges around saved state.</p><p>A <b>vendor agent SDK</b>, for example the OpenAI Agents SDK, gives you agent objects with tools, handoffs and guardrails.</p>`,k:"Graph tools suit long, branching runs. Vendor SDKs suit quick, vendor-tied builds.",f:"Features change quickly. Check the current documentation before choosing."},
{t:"Choosing",tag:"STEP 5",q:"So how do I choose?",h:"A decision guide",b:`<p>Use the plain SDK for one agent with a few tools. Choose a graph framework when you need long runs, branches, approvals and saved state.</p><p>If unsure, start plain and adopt a framework when the pain is real.</p>`,k:"Choose by need, not by popularity.",f:"Rules of thumb, not strict rules."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we do for the support agent?",h:"Start plain, grow as needed",b:`<p>The support agent starts as plain SDK code with three tools. Later it needs approval steps and saved state, and a graph framework then earns its place.</p><p>The loop, tools and limits you learned apply either way.</p>`,k:"Start simple and add a framework when the need is clear.",f:"The path shown is one example, not a rule."}];
const LEARN=["Two roads","The plain loop","What frameworks add","What they cost","Kinds of framework","Choosing"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["One agent with a few tools and a simple loop",1,"Right. A few lines of plain code are enough."],["A long run with approvals and saved state",0,"No. That is where a graph framework helps."],["You cannot read the SDK documentation",0,"No. That is not a technical reason to avoid one."]];
