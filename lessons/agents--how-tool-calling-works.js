/* Running example: get_weather for Paris (and Lyon in step 5). Weather values are examples. */
const lab=(p,x,y,s,o={})=>{const g=mk("g",{},p);const w=s.length*(o.fs||12.5)*.6+14;mk("rect",{x:x-w/2,y:y-12,width:w,height:18,rx:5,fill:PAPER,"fill-opacity":.92},g);txt(g,x,y+2,s,{fs:o.fs||12.5,fill:o.fill||TXT,a:"middle",wt:o.wt||600});return g};
const LX=[90,300,510],SY=[0,0,0];
function buildWorld(){resetWorld();
/* step 0: text does nothing */
W.q=pill(svg,"Do I need an umbrella in Paris today?",{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.q,{x:300,y:50});
W.a0=arrow(svg,300,76,300,122);
W.m0=pill(svg,"LLM",{fs:18,w:50,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.m0,{x:300,y:150});
W.a0b=arrow(svg,300,178,300,222);
W.tb=mk("g",{},svg);box(W.tb,120,230,360,60,{flat:1,fill:"#f3ebdd"});txt(W.tb,300,277,"get_weather(\"Paris\")",{fs:18,wt:700,a:"middle"});txt(W.tb,134,248,"the model writes",{fs:11.5,fill:MUTE});
W.x0=pill(svg,"just text: nothing runs it",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:350});
W.n0a=txt(svg,300,420,"The model can only produce text.",{fs:13.5,fill:MUTE,a:"middle"});
W.n0b=txt(svg,300,444,"It cannot run code or call a service itself.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1: tool definition */
W.def=panel(svg,40,80,520,320,"Tool definition","wrench");
const DR=[["name","get_weather","what the model calls it",150],["description","Current weather for a city","tells the model when to use it",240],["input schema","city: text, required","the shape the input must have",330]];
W.dr=DR.map(r=>{const g=mk("g",{},svg);const c=pill(g,r[0],{fs:13,fill:BLUE,stroke:EDGE});S(c,{x:130,y:r[3]});txt(g,230,r[3]+5,r[1],{fs:16,wt:700});txt(g,230,r[3]+30,r[2],{fs:12,fill:MUTE});return g});
W.d1=txt(svg,300,444,"The definitions are sent to the model with the question.",{fs:13.5,fill:MUTE,a:"middle"});
W.d2=txt(svg,300,468,"The model reads them like instructions. No code is sent.",{fs:13.5,fill:MUTE,a:"middle"});
/* steps 2-4: sequence diagram */
W.hd=[["Your app","code",LX[0]],["Model","brain",LX[1]],["Tool","wrench",LX[2]]].map(h=>{const g=pill(svg,h[0],{fs:14,icon:h[1],fill:h[0]==="Model"?DARK:PAPER,stroke:EDGE,tc:h[0]==="Model"?"#fffaf3":TXT,ic:h[0]==="Model"?"#fffaf3":TXT});S(g,{x:h[2],y:44});return g});
W.ll=LX.map(x=>mk("line",{x1:x,y1:68,x2:x,y2:575,stroke:"#8b8378","stroke-width":1.6,"stroke-dasharray":"5 5"},svg));
const MS=[[0,1,150,"question + tool list"],[1,0,215,"call get_weather(Paris)"],[0,2,290,"run get_weather(Paris)"],[2,0,350,"rain, 12 C (example)"],[0,1,425,"result: rain, 12 C"],[1,0,490,"answer: take an umbrella"]];
W.ms=MS.map((m,i)=>{const g=mk("g",{},svg);const d=m[1]>m[0]?1:-1;arrow(g,LX[m[0]]+6*d,m[2],LX[m[1]]-6*d,m[2],{stroke:i===1||i===5?"#1d4ed8":"#5c5248",sw:2.4});lab(g,(LX[m[0]]+LX[m[1]])/2,m[2]-14,m[3],{fill:i===1||i===5?"#1d4ed8":TXT});return g});
W.sn2=lab(svg,300,252,"the model returns a request; nothing has run yet",{fs:12});
W.sn3=lab(svg,300,388,"your code ran it, so you control what is allowed",{fs:12});
W.sn4=lab(svg,300,540,"the app sends the whole history again each time",{fs:12});
/* step 5: parallel */
W.pm=pill(svg,"LLM",{fs:18,w:50,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.pm,{x:300,y:50});
W.pq=txt(svg,240,56,"New question: Paris and Lyon?",{fs:12.5,fill:MUTE,a:"end"});
const CC=[["Paris",170,"rain, 12 C"],["Lyon",430,"sun, 15 C"]];
W.pc=CC.map(c=>{const g=mk("g",{},svg);arrow(g,c[1]<300?270:330,76,c[1],138,{sw:2});const a=pill(g,"get_weather("+c[0]+")",{fs:13,fill:PAPER,stroke:"#1d4ed8"});S(a,{x:c[1],y:160});arrow(g,c[1],180,c[1],222,{sw:2});const t=pill(g,"run get_weather",{fs:13,icon:"wrench",fill:"#e6f1dc",stroke:GOOD});S(t,{x:c[1],y:246});arrow(g,c[1],268,c[1],312,{sw:2});const r=pill(g,c[2]+" (example)",{fs:13,fill:"#cfe5b4",stroke:GOOD});S(r,{x:c[1],y:336});arrow(g,c[1]<300?190:410,358,c[1]<300?270:330,408,{sw:2});return g});
W.pb=pill(svg,"both results go back in one message",{fs:13.5,icon:"corner-down-left",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.pb,{x:300,y:432});
W.pn1=txt(svg,300,500,"The two calls do not depend on each other,",{fs:13,fill:MUTE,a:"middle"});
W.pn2=txt(svg,300,522,"so your code can run them at the same time.",{fs:13,fill:MUTE,a:"middle"});
W.pn3=txt(svg,300,552,"If one needed the other's result, they would go one after the other.",{fs:12,fill:MUTE,a:"middle"});
/* step 6: recap list */
W.rp=panel(svg,40,60,520,380,"The tool round trip","repeat");
const RL=[["file-text","Send the tool definitions with the question"],["wrench","The model returns a structured call"],["code","Your code validates and runs the tool"],["corner-down-left","The result goes back as a new message"],["flag","The model answers, or asks for another call"]];
W.rl=RL.map((r,i)=>{const g=mk("g",{},svg);const y=128+i*68;const c=mk("circle",{cx:76,cy:y,r:15,fill:BLUE,stroke:EDGE,"stroke-width":1.8},g);txt(g,76,y+5,String(i+1),{fs:14,wt:700,a:"middle"});const ic=iconEl(r[0],20);ic.setAttribute("x",104);ic.setAttribute("y",y-10);ic.setAttribute("color",TXT);g.appendChild(ic);txt(g,136,y+5,r[1],{fs:13.5,wt:600});return g});
W.rfin=pill(svg,"the model never runs tools itself",{fs:14,icon:"shield-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rfin,{x:300,y:490});
hid(W.q,W.a0,W.m0,W.a0b,W.tb,W.x0,W.n0a,W.n0b,W.def,...W.dr,W.d1,W.d2,...W.hd,...W.ll,...W.ms,W.sn2,W.sn3,W.sn4,W.pm,W.pq,...W.pc,W.pb,W.pn1,W.pn2,W.pn3,W.rp,...W.rl,W.rfin);
}
const STEPS=[
tl=>{inn(tl,W.q,.3,{x:300,y0:50});tl.to(W.a0,{autoAlpha:1,duration:.4},1.0);tl.to(W.m0,{autoAlpha:1,duration:.5},1.4);tl.to(W.a0b,{autoAlpha:1,duration:.4},2.2);inn(tl,W.tb,2.6);inn(tl,W.x0,4.0,{x:300,y0:350});inn(tl,W.n0a,5.2);inn(tl,W.n0b,5.8)},
tl=>{out(tl,[W.q,W.a0,W.m0,W.a0b,W.tb,W.x0,W.n0a,W.n0b],0,.4);tl.to(W.def,{autoAlpha:1,duration:.5},.5);W.dr.forEach((g,i)=>inn(tl,g,1.2+i*1.5));inn(tl,W.d1,5.8);inn(tl,W.d2,6.4)},
tl=>{out(tl,[W.def,...W.dr,W.d1,W.d2],0,.4);W.hd.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.5+i*.2));W.ll.forEach(l=>tl.to(l,{autoAlpha:1,duration:.4},.8));inn(tl,W.ms[0],1.8);inn(tl,W.ms[1],3.4);inn(tl,W.sn2,5.2)},
tl=>{out(tl,[W.sn2],0,.4);inn(tl,W.ms[2],.8);inn(tl,W.ms[3],2.6);inn(tl,W.sn3,4.4)},
tl=>{out(tl,[W.sn3],0,.4);inn(tl,W.ms[4],.8);inn(tl,W.ms[5],3.0);inn(tl,W.sn4,5.0)},
tl=>{out(tl,[...W.hd,...W.ll,...W.ms,W.sn2,W.sn3,W.sn4],0,.4);inn(tl,W.pm,.6,{x:300,y0:50});inn(tl,W.pq,1.0);W.pc.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.6},1.8));inn(tl,W.pb,4.2,{x:300,y0:432});inn(tl,W.pn1,5.4);inn(tl,W.pn2,5.8);inn(tl,W.pn3,6.6)},
tl=>{out(tl,[W.pm,W.pq,...W.pc,W.pb,W.pn1,W.pn2,W.pn3],0,.4);tl.to(W.rp,{autoAlpha:1,duration:.5},.5);W.rl.forEach((g,i)=>inn(tl,g,1.2+i*.9));inn(tl,W.rfin,6.0,{x:300,y0:490})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How can a model use a tool?",h:"The model can only write text",b:`<p>The model decides it needs the weather and writes <b>get_weather("Paris")</b>. But that is only text on the screen. Nothing runs it.</p><p>The model cannot execute code or call a service. How do we connect its words to real actions?</p>`,k:"A model produces text. Something else must run the tool."},
{t:"Definitions",tag:"STEP 1",q:"How does the model know which tools exist?",h:"Tell it with tool definitions",b:`<p>With each request we send a list of <b>tool definitions</b>. Each has a <b>name</b>, a <b>description</b> saying when to use it, and an <b>input schema</b>, a description of the fields the input must have.</p><p>Here the only input is a city, as text.</p>`,k:"The model reads names and descriptions to choose a tool. It gets no code.",f:"Exact field names and format differ between providers; many use JSON Schema for the input."},
{t:"The call",tag:"STEP 2",q:"What does the model send back?",h:"A structured call, not text to the user",b:`<p>Instead of an answer, the model returns a <b>tool call</b>: the tool name and its input, in a fixed structure your code can read, such as get_weather with city set to Paris.</p><p>Nothing has run yet. The model only made a request.</p>`,k:"The model asks. It does not act."},
{t:"Run it",tag:"STEP 3",q:"Who runs the tool?",h:"Your app runs it",b:`<p>Your code reads the call, checks the input, and runs the real function. Here it asks a weather service and gets "rain, 12 C".</p><p>Because your code does the running, you decide what is allowed.</p>`,k:"The model never runs tools itself. Your code does.",f:"The weather value is an example. Some providers also offer tools they run for you; this lesson covers tools you define and run yourself."},
{t:"Result back",tag:"STEP 4",q:"How does the model learn the result?",h:"Add the result and call again",b:`<p>Your app adds the result as a new message and calls the model again. Model calls keep no memory, so the app sends the whole history each time (covered in Stateless calls and conversation history).</p><p>Now the model can answer: take an umbrella.</p>`,k:"Result goes back as a message; the model then answers or asks for another call."},
{t:"Parallel",tag:"STEP 5",q:"What if it needs two things?",h:"Several calls at once",b:`<p>Suppose the user asks about Paris and Lyon. A model can return <b>two calls in one reply</b>, one per city.</p><p>They do not depend on each other, so your code can run both at the same time and send both results back together.</p>`,k:"Independent calls can run in parallel, saving time.",f:"Not every model or API supports parallel calls. Values are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did text become an action?",h:"Ask, run, return",b:`<p>The text <b>get_weather("Paris")</b> from step 0 became a structured call that your code could read, run and answer.</p><p>Definitions in, call out, your code runs it, result back. The model never ran anything.</p>`,k:"Definitions → call → your code runs it → result → answer."}];
const LEARN=["Why text alone does nothing","What a tool definition holds","What a tool call is","Who runs the tool","How the result returns","How parallel calls work"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Your application code runs it and sends back the result",1,"Right. The model only returns a structured request."],["The model runs it inside its own network",0,"No. A model produces text, including structured calls. It cannot execute code."],["The tool definition runs it when sent",0,"No. A definition only describes the tool: name, description and input."]];
