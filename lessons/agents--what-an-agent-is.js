/* Running example: "Do I need an umbrella in Paris today?" The weather value is an example. */
const card=(p,x,y,w,h,icon,title,sub,o={})=>{const g=mk("g",{},p);box(g,x,y,w,h,{flat:1,fill:o.fill||PAPER,stroke:o.stroke});const ic=iconEl(icon,24);ic.setAttribute("x",x+16);ic.setAttribute("y",y+14);ic.setAttribute("color",o.ic||TXT);g.appendChild(ic);txt(g,x+54,y+32,title,{fs:16,wt:700});txt(g,x+54,y+58,sub,{fs:12.5,fill:MUTE});return g};
function buildWorld(){resetWorld();
/* step 0: a chatbot cannot look it up */
W.q=pill(svg,"Do I need an umbrella in Paris today?",{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.q,{x:300,y:70});
W.a1=arrow(svg,300,98,300,222);
W.llm=pill(svg,"LLM",{fs:20,w:60,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.llm,{x:300,y:250});
W.a2=arrow(svg,300,280,300,382);
W.ans=pill(svg,"I cannot see today's weather.",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.ans,{x:300,y:410});
W.w1=txt(svg,300,490,"A model only knows the text it was trained on.",{fs:13.5,fill:MUTE,a:"middle"});
W.w2=txt(svg,300,514,"It cannot look anything up, or do anything.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1: three parts */
W.frame=panel(svg,30,110,540,420,"Agent","bot");
W.c1=card(svg,50,166,500,88,"brain","LLM","reads the text so far and decides what to do next");
W.c2=card(svg,50,270,500,88,"file-text","Instructions","what the agent is for and how it should behave");
W.c3=card(svg,50,374,500,88,"wrench","Tools","functions it may ask for, for example get_weather");
W.fn=txt(svg,300,504,"agent = LLM + instructions + tools, in a loop",{fs:13.5,fill:MUTE,a:"middle",wt:600});
/* step 2: the loop */
const NP=[["Model decides","brain",150,210,"asks for get_weather(Paris)",150,170],["Run the tool","wrench",450,210,"your code calls the weather service",450,170],["Result","file-text",450,400,"rain, 12 C (example)",450,440],["Add to history","history",150,400,"the model reads it next turn",150,440]];
W.nodes=NP.map(n=>{const g=pill(svg,n[0],{fs:14,icon:n[1],fill:n[0]==="Model decides"?DARK:PAPER,stroke:EDGE,tc:n[0]==="Model decides"?"#fffaf3":TXT,ic:n[0]==="Model decides"?"#fffaf3":TXT});S(g,{x:n[2],y:n[3]});return g});
W.caps=NP.map(n=>txt(svg,n[5],n[6],n[4],{fs:12,fill:MUTE,a:"middle"}));
W.la=[arrow(svg,226,210,370,210),arrow(svg,450,236,450,374),arrow(svg,374,400,230,400),arrow(svg,150,374,150,236)];
W.rep=pill(svg,"repeat each turn",{fs:14,icon:"repeat",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rep,{x:300,y:305});
W.pk=dot(svg);
/* step 3: stop conditions */
W.s1=card(svg,40,110,520,140,"flag","The model answers","Instead of asking for a tool it writes the final answer.",{fill:GREENBG,stroke:GOOD,ic:GOOD});
W.s1p=pill(W.s1,"\"Yes, take an umbrella.\"",{fs:15,fill:"#cfe5b4",stroke:GOOD});S(W.s1p,{x:300,y:216});
W.s2=card(svg,40,280,520,140,"ruler","A limit is reached","For example at most 10 turns, so a stuck agent still stops.",{fill:"#fde9d6",stroke:"#b4561c",ic:"#b4561c"});
W.lim=mk("g",{},W.s2);W.limB=[];for(let i=0;i<10;i++){W.limB.push(mk("rect",{x:70+i*46,y:376,width:38,height:18,rx:5,fill:"#fffaf3",stroke:EDGE,"stroke-width":1.4},W.lim))}
W.sn=txt(svg,300,470,"Without a way to stop, the loop could run for ever.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.sn2=txt(svg,300,494,"Limits are covered in Loop control and limits.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: comparison table */
W.tb=panel(svg,30,100,540,340,"Same umbrella question, three designs","table-2");
const COLX=[335,420,505];["Chatbot","RAG","Agent"].forEach((h,i)=>{});
W.tbh=mk("g",{},W.tb);["Chatbot","RAG","Agent"].forEach((h,i)=>txt(W.tbh,COLX[i],178,h,{fs:14,wt:700,a:"middle"}));
const ROWS=[["Looks things up",["no","once","any time"]],["Takes actions",["no","no","yes"]],["Chooses its own steps",["no","no","yes"]],["Repeats until done",["no","no","yes"]]];
W.rows=ROWS.map((r,i)=>{const y=222+i*52,g=mk("g",{},W.tb);if(i%2===0)mk("rect",{x:44,y:y-24,width:512,height:44,rx:8,fill:"#f3ebdd"},g);txt(g,56,y+4,r[0],{fs:13.5,wt:600});r[1].forEach((v,j)=>txt(g,COLX[j],y+4,v,{fs:13.5,wt:700,a:"middle",fill:v==="no"?MUTE:GOOD}));return g});
W.t1=txt(svg,300,472,"Chatbot: one model call per message, no tools.",{fs:12.5,fill:MUTE,a:"middle"});
W.t2=txt(svg,300,494,"RAG: fetch documents once, then answer (own chapter later).",{fs:12.5,fill:MUTE,a:"middle"});
W.t3=txt(svg,300,516,"Real systems mix these; the table shows the plain forms.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: solved trace */
W.qq=pill(svg,"Do I need an umbrella in Paris today?",{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.qq,{x:300,y:60});
W.tr=[["Turn 1","brain","Model asks: get_weather(Paris)",120,PAPER],["Tool","wrench","Result: rain, 12 C (example)",220,"#e6f1dc"],["Turn 2","brain","Model answers: Yes, take an umbrella.",320,"#cfe5b4"]].map(r=>{const g=mk("g",{},svg);box(g,40,r[3],520,66,{flat:1,fill:r[4]});const ic=iconEl(r[1],22);ic.setAttribute("x",56);ic.setAttribute("y",r[3]+10);ic.setAttribute("color",TXT);g.appendChild(ic);txt(g,86,r[3]+27,r[0],{fs:12,fill:MUTE,wt:600});txt(g,86,r[3]+50,r[2],{fs:15,wt:700});return g});
W.ta=[arrow(svg,300,88,300,114),arrow(svg,300,188,300,214),arrow(svg,300,288,300,314)];
W.done=pill(svg,"model answered, so the loop stops",{fs:14,icon:"flag",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.done,{x:300,y:430});
W.rc=txt(svg,300,490,"Two model calls and one tool run, decided by the model.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
hid(W.q,W.a1,W.llm,W.a2,W.ans,W.w1,W.w2,W.frame,W.c1,W.c2,W.c3,W.fn,...W.nodes,...W.caps,...W.la,W.rep,W.pk,W.s1,W.s2,W.sn,W.sn2,W.tb,W.t1,W.t2,W.t3,W.qq,...W.tr,...W.ta,W.done,W.rc);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{x:300,y0:70});tl.to(W.a1,{autoAlpha:1,duration:.4},1.0);tl.to(W.llm,{autoAlpha:1,duration:.5},1.4);tl.to(W.a2,{autoAlpha:1,duration:.4},2.2);tl.to(W.ans,{autoAlpha:1,duration:.5},2.8);inn(tl,W.w1,4.2);inn(tl,W.w2,4.8)},
tl=>{out(tl,[W.q,W.a1,W.llm,W.a2,W.ans,W.w1,W.w2],0,.4);tl.to(W.frame,{autoAlpha:1,duration:.5},.5);inn(tl,W.c1,1.2);inn(tl,W.c2,2.6);inn(tl,W.c3,4.0);inn(tl,W.fn,5.6)},
tl=>{out(tl,[W.frame,W.c1,W.c2,W.c3,W.fn],0,.4);W.nodes.forEach((g,i)=>{tl.to(g,{autoAlpha:1,duration:.4},.6+i*.6);tl.to(W.caps[i],{autoAlpha:1,duration:.4},.8+i*.6)});W.la.forEach((a,i)=>draw(tl,a,1.0+i*.6,.5));
inn(tl,W.rep,3.4,{x:300,y0:305});
tl.set(W.pk,{x:150,y:210,autoAlpha:1},4.0);tl.to(W.pk,{x:450,y:210,duration:.8,ease:"power1.inOut"},4.0);tl.to(W.pk,{x:450,y:400,duration:.8,ease:"power1.inOut"},4.9);tl.to(W.pk,{x:150,y:400,duration:.8,ease:"power1.inOut"},5.8);tl.to(W.pk,{x:150,y:210,duration:.8,ease:"power1.inOut"},6.7);tl.to(W.pk,{autoAlpha:0,duration:.2},7.5)},
tl=>{out(tl,[...W.nodes,...W.caps,...W.la,W.rep,W.pk],0,.4);inn(tl,W.s1,.6);inn(tl,W.s2,2.4);W.limB.forEach((b,i)=>tl.to(b,{fill:"#b4561c",duration:.2},3.4+i*.25));inn(tl,W.sn,6.0);inn(tl,W.sn2,6.4)},
tl=>{out(tl,[W.s1,W.s2,W.sn,W.sn2],0,.4);tl.to(W.tb,{autoAlpha:1,duration:.5},.5);W.rows.forEach((g,i)=>inn(tl,g,1.2+i*.9));inn(tl,W.t1,5.2);inn(tl,W.t2,5.8);inn(tl,W.t3,6.4)},
tl=>{out(tl,[W.tb,W.t1,W.t2,W.t3],0,.4);inn(tl,W.qq,.6,{x:300,y0:60});tl.to(W.ta[0],{autoAlpha:1,duration:.3},1.2);inn(tl,W.tr[0],1.4);tl.to(W.ta[1],{autoAlpha:1,duration:.3},3.0);inn(tl,W.tr[1],3.2);tl.to(W.ta[2],{autoAlpha:1,duration:.3},4.8);inn(tl,W.tr[2],5.0);inn(tl,W.done,6.6,{x:300,y0:430});inn(tl,W.rc,7.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why can't a plain model answer this?",h:"A model cannot look anything up",b:`<p>Ask a model <b>"Do I need an umbrella in Paris today?"</b> It only knows the text it was trained on, up to its knowledge cutoff.</p><p>Today's weather is not in that text, so it cannot answer. What would it need?</p>`,k:"A plain model can only write text. It cannot fetch facts or act."},
{t:"Three parts",tag:"STEP 1",q:"What do we add?",h:"LLM, instructions and tools",b:`<p>An <b>agent</b> has three parts. The <b>LLM</b> decides what to do. The <b>instructions</b> say what the agent is for. The <b>tools</b> are functions it may ask for, such as get_weather.</p><p>A tool is just a function your code can run.</p>`,k:"Agent = LLM + instructions + tools."},
{t:"The loop",tag:"STEP 2",q:"How do the parts work together?",h:"Decide, act, read the result, repeat",b:`<p>The model asks for get_weather for Paris. Your code runs it and the result, "rain, 12 C", is added to the conversation. The model reads it and decides again.</p><p>This round trip is one <b>turn</b>, and the agent repeats turns in a loop.</p>`,k:"An agent is a model called again and again, with each result added to its history.",f:"The weather value is an example. How the model asks for a tool is covered in How tool calling works."},
{t:"Stopping",tag:"STEP 3",q:"When does the loop end?",h:"A final answer or a limit",b:`<p>Most often the model decides it has enough and writes the <b>final answer</b> instead of asking for a tool.</p><p>Agents also need a <b>limit</b>, such as at most 10 turns, so a confused agent cannot run for ever.</p>`,k:"Every agent needs a way to stop.",f:"10 turns is an example limit, not a recommended value."},
{t:"Compare",tag:"STEP 4",q:"How is this different from what I know?",h:"Agent vs chatbot vs RAG",b:`<p>A <b>chatbot</b> makes one model call per message. <b>RAG</b> (covered in the RAG chapter) fetches documents once and then answers.</p><p>An agent can look things up at any time, take actions and choose its own next step.</p>`,k:"What sets an agent apart is the loop and the freedom to choose steps.",f:"This shows plain forms. Real products often combine them."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how was the umbrella question answered?",h:"Two model calls and one tool run",b:`<p>On turn 1 the model asked for get_weather for Paris. The tool returned rain, 12 C. On turn 2 the model had what it needed and answered: take an umbrella.</p><p>The model chose the steps, and the answer stopped the loop.</p>`,k:"The agent looked up the missing fact, then answered."}];
const LEARN=["Why a plain model cannot look things up","The three parts of an agent","The agent loop","How an agent stops","Agent vs chatbot vs RAG"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It loops: it can call tools and read results before answering",1,"Right. The loop with tools is what makes it an agent."],["It uses a bigger model",0,"No. Size is not the difference. Even a small model in a tool loop is an agent."],["It never needs a limit",0,"No. Loops need limits so they cannot run for ever."]];
