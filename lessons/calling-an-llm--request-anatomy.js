/* Running example: "What is the capital of France?" with the rule "Answer briefly." Model names and values are examples. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
const MODEL=()=>pill(svg,"Model",{fs:16,w:60,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});
function buildWorld(){resetWorld();
/* 0 problem */
W.str=pill(svg,"What is the capital of France?",{fs:16,icon:"message-square",fill:AMBER});S(W.str,{x:300,y:60});
W.m0=MODEL();S(W.m0,{x:300,y:200});W.a0=arrow(svg,300,90,300,168);
W.b0=[["which model should answer",290],["who is speaking: rules or person",340],["how long the answer may be",390]].map(b=>{const p=bd(b[0]);S(p,{x:300,y:b[1]});return p});
W.n0=nt("A single string cannot say any of this.",450);
/* request card */
W.rq=card(svg,20,20,560,"Chat Completions request body","file-text",['{','  "model": "model-name",','  "messages": [','    {"role": "system", "content": "Answer briefly."},','    {"role": "user", "content": "What is the capital of France?"}','  ],','  "temperature": 0.2,','  "max_tokens": 100','}']);
W.bM=W.rq.band(1,1,"#bcd3ff");W.bG=W.rq.band(2,5,"#fff1c2");W.bS=W.rq.band(6,7,"#d9ecc6");W.bSy=W.rq.band(3,3,"#fde68a");W.bU=W.rq.band(4,4,"#cfe5b4");
/* 1 three parts */
const P3=[["model","brain","who answers",20,BL],["messages","message-square","what to say",215,"#fff1c2"],["settings","sliders-horizontal","how to answer",410,"#d9ecc6"]];
W.p3=P3.map(p=>{const g=mk("g",{},svg);box(g,p[3],270,170,110,{fill:p[4]});const i=iconEl(p[1],24);i.setAttribute("x",p[3]+73);i.setAttribute("y",284);g.appendChild(i);txt(g,p[3]+85,334,p[0],{fs:15,wt:700,a:"middle"});txt(g,p[3]+85,358,p[2],{fs:12.5,fill:MUTE,a:"middle"});return g});
W.n1=nt("Every request has these three parts.",430);
/* 2 model */
W.ms=pill(svg,"model-small",{fs:15,icon:"brain",fill:BL});S(W.ms,{x:150,y:310});W.ml=pill(svg,"model-large",{fs:15,icon:"brain",fill:BL});S(W.ml,{x:450,y:310});
W.mc1=txt(svg,150,350,"usually faster and cheaper",{fs:12.5,fill:MUTE,a:"middle"});W.mc2=txt(svg,450,350,"usually slower, more capable",{fs:12.5,fill:MUTE,a:"middle"});
W.n2=nt("The model field picks which model answers. Names are examples.",410);W.n2b=nt("Choosing well is covered in Model choice criteria.",434);
/* 3 messages */
const R3=[["system","file-text","rules from your app",20,"#fde68a"],["user","user","what the person says",215,"#cfe5b4"],["assistant","bot","earlier model replies",410,"#e4dcf7"]];
W.r3=R3.map(p=>{const g=mk("g",{},svg);box(g,p[3],270,170,110,{fill:p[4]});const i=iconEl(p[1],24);i.setAttribute("x",p[3]+73);i.setAttribute("y",284);g.appendChild(i);txt(g,p[3]+85,334,p[0],{fs:15,wt:700,a:"middle"});txt(g,p[3]+85,358,p[2],{fs:12.5,fill:MUTE,a:"middle"});return g});
W.n3=nt("Each message has a role and content. The list is read top to bottom.",420);W.n3b=nt("Our request has no assistant message yet. Why they matter is covered in",444);W.n3c=nt("Stateless calls and conversation history.",466);
/* 4 settings */
W.st=mk("g",{},svg);panel(W.st,40,265,520,170,"Settings (example values)","sliders-horizontal");
txt(W.st,60,320,"temperature 0.2",{fs:14,wt:700});mk("rect",{x:300,y:312,width:240,height:8,rx:4,fill:"#e8dfd2"},W.st);mk("circle",{cx:324,cy:316,r:9,fill:"#4b4339"},W.st);txt(W.st,300,338,"steadier",{fs:12,fill:MUTE});txt(W.st,540,338,"more varied",{fs:12,fill:MUTE,a:"end"});
txt(W.st,60,386,"max_tokens 100",{fs:14,wt:700});mk("rect",{x:300,y:378,width:240,height:8,rx:4,fill:"#e8dfd2"},W.st);mk("rect",{x:300,y:378,width:80,height:8,rx:4,fill:GOOD},W.st);txt(W.st,300,404,"answer stops at this many tokens",{fs:12,fill:MUTE});
W.n4=nt("Both are covered in the Generation parameters chapter.",466);W.n4b=nt("Some providers name the length setting differently.",490);
/* 5 extras */
W.ex=mk("g",{},svg);panel(W.ex,30,262,540,236,"Optional fields you will meet later","plus");
[["tools","functions the model may ask your app to run","covered in How tool calling works"],["response_format","ask for output in a fixed shape such as JSON","covered in Structured outputs"],["stream","get the answer piece by piece","covered in Streaming"]].forEach((r,i)=>{const y=320+i*58;txt(W.ex,52,y,r[0],{fs:14,wt:700,fill:IB});txt(W.ex,52,y+20,r[1]+", "+r[2],{fs:12,fill:MUTE})});
/* 6 solved */
W.g6=gp("model, messages and settings: request complete",{fs:14});S(W.g6,{x:300,y:290});
W.a6=arrow(svg,300,314,300,356);W.m6=MODEL();S(W.m6,{x:300,y:385});W.a6b=arrow(svg,300,410,300,448);
W.o6=pill(svg,"The capital of France is Paris.",{fs:14,icon:"message-square",fill:"#cfe5b4",stroke:GOOD});S(W.o6,{x:300,y:478});
W.n6=nt("What the reply contains is covered in Response anatomy.",530);
W.ALL=[W.str,W.m0,W.a0,...W.b0,W.n0,W.rq,W.bM,W.bG,W.bS,W.bSy,W.bU,...W.p3,W.n1,W.ms,W.ml,W.mc1,W.mc2,W.n2,W.n2b,...W.r3,W.n3,W.n3b,W.n3c,W.st,W.n4,W.n4b,W.ex,W.g6,W.a6,W.m6,W.a6b,W.o6,W.n6];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const BANDS=()=>[W.bM,W.bG,W.bS,W.bSy,W.bU];
const STEPS=[
tl=>{inn(tl,W.str,.3,{x:300,y0:60});show(tl,W.a0,1);show(tl,W.m0,1.4);W.b0.forEach((p,i)=>inn(tl,p,2.4+i*.9,{x:300,y0:p._y||[290,340,390][i]}));inn(tl,W.n0,5.6)},
tl=>{out(tl,keep(W.rq,W.bM,W.bG,W.bS,W.p3,W.n1),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.6);show(tl,W.bM,1.6);show(tl,W.p3[0],1.8);show(tl,W.bG,3);show(tl,W.p3[1],3.2);show(tl,W.bS,4.4);show(tl,W.p3[2],4.6);inn(tl,W.n1,5.8)},
tl=>{out(tl,keep(W.rq,W.bM,W.ms,W.ml,W.mc1,W.mc2,W.n2,W.n2b),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.bM,.4);show(tl,W.ms,1.2);show(tl,W.mc1,1.6);show(tl,W.ml,2.8);show(tl,W.mc2,3.2);inn(tl,W.n2,4.6);inn(tl,W.n2b,5)},
tl=>{out(tl,keep(W.rq,W.bSy,W.bU,W.r3,W.n3,W.n3b,W.n3c),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.bSy,.6);show(tl,W.r3[0],.8);show(tl,W.bU,2.2);show(tl,W.r3[1],2.4);show(tl,W.r3[2],3.8);inn(tl,W.n3,5);inn(tl,W.n3b,5.6);inn(tl,W.n3c,6)},
tl=>{out(tl,keep(W.rq,W.bS,W.st,W.n4,W.n4b),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.bS,.5);show(tl,W.st,1);inn(tl,W.n4,4);inn(tl,W.n4b,4.4)},
tl=>{out(tl,keep(W.rq,W.ex),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.ex,.8)},
tl=>{out(tl,keep(W.rq,W.g6,W.a6,W.m6,W.a6b,W.o6,W.n6),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.bM,.5);show(tl,W.bG,.8);show(tl,W.bS,1.1);inn(tl,W.g6,2,{x:300,y0:290});show(tl,W.a6,3);show(tl,W.m6,3.4);show(tl,W.a6b,4.4);inn(tl,W.o6,4.8,{x:300,y0:478});inn(tl,W.n6,5.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What do you actually send to a model?",h:"Text alone is not enough",b:`<p>Our question is <b>"What is the capital of France?"</b>. The model also needs to know <b>which model</b> should answer, <b>who is speaking</b>, and <b>how long</b> the answer may be.</p><p>A single string cannot carry all of that.</p>`,k:"A call needs more than the question."},
{t:"Three parts",tag:"STEP 1",q:"So what does a request look like?",h:"A JSON body with three parts",b:`<p>The request body is <b>JSON</b>, a plain text format of named fields. It holds a <b>model</b> name, a list of <b>messages</b>, and <b>settings</b> that steer the answer.</p>`,k:"Request = model + messages + settings.",f:"Field names follow the Chat Completions format. Values are examples."},
{t:"model",tag:"STEP 2",q:"How do you choose who answers?",h:"model: the name of the model",b:`<p>The <b>model</b> field holds the name of the model that should answer. Each provider has its own list of names.</p><p>Different models trade speed, cost and ability against each other.</p>`,k:"The model name is a required choice, not a default you can ignore.",f:"Names shown are examples."},
{t:"messages",tag:"STEP 3",q:"How do you say who is speaking?",h:"messages: a list with roles",b:`<p>Each message has a <b>role</b> and some <b>content</b>. The <b>system</b> role carries rules from your app, here "Answer briefly.". The <b>user</b> role carries what the person says.</p><p>The <b>assistant</b> role is for the model's earlier replies.</p>`,k:"Roles tell the model who said what.",f:"Some providers add more roles."},
{t:"Settings",tag:"STEP 4",q:"How do you shape the answer?",h:"Settings, also called parameters",b:`<p><b>temperature</b> sets how steady or varied the answer is. <b>max_tokens</b> caps how many tokens the answer may use. Both are optional.</p><p>The values shown are examples.</p>`,k:"Settings steer the answer without changing the question.",f:"Which settings exist, and what they are called, depends on the provider and model. OpenAI now prefers max_completion_tokens over max_tokens, and some models reject max_tokens."},
{t:"Extras",tag:"STEP 5",q:"What else can a request hold?",h:"Optional fields for later",b:`<p>You can add <b>tools</b> the model may ask your app to run, a fixed output shape, or streaming. Our simple call needs none of them.</p><p>Each is taught in its own lesson later.</p>`,k:"Start with model and messages; add the rest when needed."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what do we send for our question?",h:"One complete request",b:`<p>Our request names a model, gives a system rule and the user's question, and sets two settings. The model reads the messages and writes a reply.</p><p>For our question, a typical reply is <b>"The capital of France is Paris."</b></p>`,k:"A request names the model, lists the messages and sets the options."}];
const LEARN=["Why a call needs more than text","The three parts of a request","What model does","What roles in messages do","What settings do","Which optional fields exist"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It tells the model who said each message: rules, person or model",1,"Right. Roles let the model tell your app's rules from the person's words."],["It sets how long the answer may be",0,"No. That is the max_tokens setting."],["It chooses which model answers",0,"No. That is the model field."]];
