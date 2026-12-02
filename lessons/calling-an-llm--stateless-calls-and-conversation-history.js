/* Running example: the user says "My name is Ana." and then asks "What is my name?". Token numbers are examples. */
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339",CU="#fff1c2",GR="#cfe5b4",PU="#e4dcf7";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:o.icon||"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
const MODEL=()=>pill(svg,"Model",{fs:16,w:60,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});
const up=(t,fill)=>pill(svg,t,{fs:14,icon:"user",fill:fill||CU});
const rowF=(x,y,w,role,text,fill)=>{const g=mk("g",{},svg);box(g,x,y,w,36,{fill});txt(g,x+14,y+23,role,{fs:12.5,wt:700,fill:DK});txt(g,x+110,y+23,text,{fs:13.5});return g};
function buildWorld(){resetWorld();
/* 0 problem */
W.l1=nt("Call 1",70,700);W.l2=nt("Call 2",210,700);
W.u1=up("My name is Ana.");S(W.u1,{x:140,y:110});W.a1=arrow(svg,232,110,330,110);W.r1=pill(svg,"Nice to meet you, Ana.",{fs:14,icon:"message-square",fill:GR,stroke:GOOD});S(W.r1,{x:450,y:110});
W.u2=up("What is my name?",CU);S(W.u2,{x:140,y:250});W.a2=arrow(svg,232,250,330,250);W.r2=bd("I do not know your name.");S(W.r2,{x:450,y:250});
W.n0=nt("The model did not remember the first call.",330);
/* 1 each call stands alone */
W.c1=mk("g",{},svg);panel(W.c1,20,50,260,120,"Call 1: messages sent","file-text");txt(W.c1,36,112,"user",{fs:12.5,wt:700,fill:DK});txt(W.c1,36,134,"My name is Ana.",{fs:13.5});
W.c2=mk("g",{},svg);panel(W.c2,320,50,260,120,"Call 2: messages sent","file-text");txt(W.c2,336,112,"user",{fs:12.5,wt:700,fill:DK});txt(W.c2,336,134,"What is my name?",{fs:13.5});
W.wl=mk("line",{x1:300,y1:50,x2:300,y2:200,stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},svg);
W.wp=bd("nothing carries over",13);S(W.wp,{x:300,y:230});
W.n1=nt("The model sees only the messages in the current call.",300);W.n1b=nt("It does not change or learn between calls.",324);
/* 2 resend */
W.t2=nt("Call 2, now with the whole conversation",50,600);
W.w2=[rowF(60,66,480,"user","My name is Ana.",CU),rowF(60,112,480,"assistant","Nice to meet you, Ana.",PU),rowF(60,158,480,"user","What is my name?",GR)];
W.m2=MODEL();S(W.m2,{x:300,y:270});W.aa=arrow(svg,300,208,300,240);W.ab=arrow(svg,300,296,300,330);
W.o2=pill(svg,"Your name is Ana.",{fs:15,icon:"message-square",fill:GR,stroke:GOOD});S(W.o2,{x:300,y:358});
W.n2=nt("Your app resends the earlier messages, including the model's own reply.",430);
/* 3 app holds history */
W.hp=mk("g",{},svg);panel(W.hp,20,50,300,260,"Your app: stored history","database");
const HR=[["user: My name is Ana.",CU],["assistant: Nice to meet you, Ana.",PU],["user: What is my name?",GR],["assistant: Your name is Ana.",PU]];
W.hr=HR.map((r,i)=>{const g=mk("g",{},svg);box(g,32,96+i*52,276,40,{fill:r[1]});txt(g,44,121+i*52,r[0],{fs:12,fill:TXT});return g});
W.hm=MODEL();S(W.hm,{x:490,y:180});
W.hsend=txt(svg,380,150,"send all",{fs:12,fill:MUTE,a:"middle"});W.hs=arrow(svg,326,162,436,162);W.hrep=txt(svg,380,214,"reply",{fs:12,fill:MUTE,a:"middle"});W.hb=arrow(svg,436,200,326,200);
W.n3=nt("The app keeps the list. The model keeps nothing.",350);W.n3b=nt("Each turn: add the user message, send the list, add the reply.",374);
/* 4 cost grows */
W.cp=mk("g",{},svg);panel(W.cp,30,40,540,270,"Input tokens sent on each turn (example numbers)","bar-chart-3");
const CV=[20,55,90,125,160];
W.cb=CV.map((v,i)=>{const y=100+i*38;txt(W.cp,50,y+5,"Turn "+(i+1),{fs:13,wt:700});mk("rect",{x:120,y:y-9,width:340,height:18,rx:5,fill:"#e8dfd2"},W.cp);const f=mk("rect",{x:120,y:y-9,width:0,height:18,rx:5,fill:"#b45309"},W.cp);const t=txt(W.cp,550,y+5,"0",{fs:14,wt:700,a:"end"});return{f,t,v,w:v/160*340}});
txt(W.cp,50,290,"Total sent over 5 turns: 450 tokens, not 160.",{fs:13,wt:700,fill:BAD});
W.n4=nt("Every call pays for the whole history again.",350);W.n4b=nt("A very long chat can also outgrow the context window.",374);
/* 5 trimming */
W.fl=mk("g",{},svg);panel(W.fl,20,40,260,320,"Full history: 8 messages","database");
W.fs=[1,2,3,4,5,6,7,8].map(i=>{const g=mk("g",{},svg);box(g,32,84+(i-1)*34,236,28,{fill:i<=5?"#e8dfd2":GR});txt(g,44,103+(i-1)*34,"message "+i+(i<=5?" (old)":""),{fs:12.5,fill:i<=5?MUTE:TXT});return g});
W.ar5=arrow(svg,286,200,314,200);
W.sp=mk("g",{},svg);panel(W.sp,320,40,260,320,"What you send","send");
W.ss=[["system rules",AM],["summary of 1 to 5",BL],["message 6",GR],["message 7",GR],["message 8",GR]].map((r,i)=>{const g=mk("g",{},svg);box(g,332,84+i*42,236,32,{fill:r[1]});txt(g,344,105+i*42,r[0],{fs:12.5});return g});
W.n5=nt("Keep the system rules, summarise or drop the oldest messages.",392);W.n5b=nt("Summaries and memory are covered in Context management.",416);
/* 6 solved */
W.t6=nt("Call 2 after trimming",50,600);
W.w6=[rowF(60,66,480,"system","Answer briefly.",AM),rowF(60,112,480,"summary","The user is called Ana.",BL),rowF(60,158,480,"user","What is my name?",GR)];
W.g6=gp("Right answer from fewer input tokens",{fs:14});S(W.g6,{x:300,y:410});
W.n6=nt("The app, not the model, kept the memory.",460);
W.ALL=[W.l1,W.l2,W.u1,W.a1,W.r1,W.u2,W.a2,W.r2,W.n0,W.c1,W.c2,W.wl,W.wp,W.n1,W.n1b,W.t2,...W.w2,W.m2,W.aa,W.ab,W.o2,W.n2,W.hp,...W.hr,W.hm,W.hsend,W.hs,W.hrep,W.hb,W.n3,W.n3b,W.cp,W.n4,W.n4b,W.fl,...W.fs,W.ar5,W.sp,...W.ss,W.n5,W.n5b,W.t6,...W.w6,W.g6,W.n6];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const STEPS=[
tl=>{show(tl,W.l1,.2);inn(tl,W.u1,.5,{x:140,y0:110});show(tl,W.a1,1.4);inn(tl,W.r1,1.9,{x:450,y0:110});show(tl,W.l2,3);inn(tl,W.u2,3.3,{x:140,y0:250});show(tl,W.a2,4.2);inn(tl,W.r2,4.7,{x:450,y0:250});inn(tl,W.n0,6)},
tl=>{out(tl,keep(W.c1,W.c2,W.wl,W.wp,W.n1,W.n1b),0);show(tl,W.c1,.5);show(tl,W.c2,1.5);show(tl,W.wl,2.8);inn(tl,W.wp,3.4,{x:300,y0:230});inn(tl,W.n1,5);inn(tl,W.n1b,5.5)},
tl=>{out(tl,keep(W.t2,W.w2,W.m2,W.aa,W.ab,W.o2,W.n2),0);inn(tl,W.t2,.4);W.w2.forEach((r,i)=>show(tl,r,.8+i*.8));show(tl,W.aa,3.3);show(tl,W.m2,3.7);show(tl,W.ab,4.5);inn(tl,W.o2,4.9,{x:300,y0:358});inn(tl,W.n2,6)},
tl=>{out(tl,keep(W.hp,W.hr,W.hm,W.hsend,W.hs,W.hrep,W.hb,W.n3,W.n3b),0);show(tl,W.hp,.3);show(tl,W.hm,.5);show(tl,W.hr[0],1);show(tl,W.hr[1],2);show(tl,W.hr[2],3);show(tl,W.hsend,3.6);show(tl,W.hs,3.6);show(tl,W.hrep,4.3);show(tl,W.hb,4.3);show(tl,W.hr[3],4.6);inn(tl,W.n3,5.8);inn(tl,W.n3b,6.2)},
tl=>{out(tl,keep(W.cp,W.n4,W.n4b),0);show(tl,W.cp,.4);W.cb.forEach((b,i)=>{const at=1+i*.9;tl.to(b.f,{attr:{width:b.w},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v))});inn(tl,W.n4,5.6);inn(tl,W.n4b,6)},
tl=>{out(tl,keep(W.fl,W.fs,W.ar5,W.sp,W.ss,W.n5,W.n5b),0);show(tl,W.fl,.3);W.fs.forEach((g,i)=>show(tl,g,.6+i*.15,.3));show(tl,W.ar5,2.2);show(tl,W.sp,2.6);W.ss.forEach((g,i)=>show(tl,g,3+i*.5));inn(tl,W.n5,6);inn(tl,W.n5b,6.4)},
tl=>{out(tl,keep(W.t6,W.w6,W.m2,W.aa,W.ab,W.o2,W.g6,W.n6),0);inn(tl,W.t6,.4);W.w6.forEach((r,i)=>show(tl,r,.8+i*.7));show(tl,W.aa,2.9);show(tl,W.m2,3.3);show(tl,W.ab,4.1);inn(tl,W.o2,4.5,{x:300,y0:358});inn(tl,W.g6,5.4,{x:300,y0:410});inn(tl,W.n6,6.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the model forget what you just told it?",h:"The second call does not know the first",b:`<p>In call 1 we say <b>"My name is Ana."</b> and the model answers politely. In call 2 we ask <b>"What is my name?"</b></p><p>The model answers that it does not know.</p>`,k:"A chat that looks continuous is not continuous inside the model."},
{t:"Stateless",tag:"STEP 1",q:"Why is nothing remembered?",h:"Each call stands alone",b:`<p>A <b>stateless</b> call means the model keeps no state, no memory, from one call to the next. It reads only the messages in the call it is given.</p><p>Call 2 held one message, so there was no name in it.</p>`,k:"The model sees only the current request.",f:"This is how plain chat APIs work. Some providers offer a feature that stores the history on their side; the idea below still applies."},
{t:"Resend",tag:"STEP 2",q:"How does the model get the earlier turns?",h:"Resend the messages every time",b:`<p>Put the earlier messages into the <b>messages</b> list of the new call: the user's first message, the model's reply, then the new question.</p><p>Now the name is in the list, so the model can use it.</p>`,k:"Memory in a chat is just earlier messages sent again."},
{t:"Your app",tag:"STEP 3",q:"Who keeps the list?",h:"Your app stores the history",b:`<p>Your app keeps the <b>conversation history</b>, the list of messages so far. On each turn it adds the new user message, sends the whole list and adds the reply.</p>`,k:"The app holds the state; the model does not."},
{t:"Cost",tag:"STEP 4",q:"What does resending cost?",h:"Cost grows with history",b:`<p>Every call sends the whole list again, so the <b>input tokens</b> grow with each turn and you pay for them every time.</p><p>A long chat can also fill the <b>context window</b>, the most text a model can read at once (covered in Context window).</p>`,k:"Longer chats mean bigger and costlier calls.",f:"Token numbers are examples. Real prices are covered in Token cost control."},
{t:"Trimming",tag:"STEP 5",q:"How do you keep a long chat small?",h:"Trim old messages",b:`<p>Keep the <b>system</b> rules and the newest messages. Replace the oldest ones with a short <b>summary</b>, or drop them.</p><p>The risk: a dropped message may hold a fact the user gave, like a name.</p>`,k:"Trim on purpose and keep the facts that matter.",f:"A summary is itself written by a model call, which costs tokens too."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Does our example work now?",h:"The name survives the trim",b:`<p>Our app sends the system rule, a one-line summary <b>"The user is called Ana."</b> and the new question.</p><p>The model answers <b>"Your name is Ana."</b> from far fewer tokens.</p>`,k:"Your app owns the memory; send what the model needs."}];
const LEARN=["Why the second call forgets","What stateless means","How history is resent","Who keeps the history","Why cost grows","How to trim a chat"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Every call resends all earlier messages as input",1,"Right. The model has no memory, so each call carries the whole history."],["The model gets slower at remembering",0,"No. The model remembers nothing between calls."],["The provider charges extra for long chats",0,"No. You are simply sending more input tokens."]];
