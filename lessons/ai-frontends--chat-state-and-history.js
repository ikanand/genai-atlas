/* helpers (local to this lesson) */
const reg=e=>{(W.all=W.all||[]).push(e);return e};
const G=()=>reg(mk("g",{},svg));
const PL=(x,y,t,o)=>{const g=reg(pill(svg,t,o));S(g,{x,y});return g};
const TX=(x,y,s,o={})=>reg(txt(svg,x,y,s,{a:"middle",fs:13.5,fill:MUTE,...o}));
const PN=(x,y,w,h,t,i,o)=>reg(panel(svg,x,y,w,h,t,i,o));
const show=(tl,g,at,o={})=>inn(tl,g,at,{x:gsap.getProperty(g,"x"),y0:gsap.getProperty(g,"y"),...o});
const clear=(tl,keep=[])=>out(tl,W.all.filter(e=>!keep.flat().includes(e)),0);
const fin=()=>hid(W.all);
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke||"none","stroke-width":o.sw||1.8,...(o.a?{"fill-opacity":o.a}:{})},p);
const LN=(p,x1,y1,x2,y2,c="#5c5248",o={})=>mk("line",{x1,y1,x2,y2,stroke:c,"stroke-width":o.sw||2,...(o.dash?{"stroke-dasharray":"5 4"}:{}),...(o.arrow?{"marker-end":"url(#ar)"}:{})},p);
const OKP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD},MDL={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},INP={fill:"#fde68a",stroke:"#b4561c"};
/* Running example: a refund chat that goes on for 40 turns, then the user comes back tomorrow. Context size and token counts are examples. */
const BUB=(g,x,y,w,h,f)=>RC(g,x,y,w,h,f||"#fffaf3",{stroke:EDGE,sw:2,rx:12});
const SC=540/10000,fmt=v=>Math.round(v).toLocaleString("en-US");
function buildWorld(){resetWorld();
/* 0 problem */
W.c=G();BUB(W.c,60,50,480,200);
[["I want a refund for order 1042.",1],["Sure. What went wrong with it?",0],["It arrived broken.",1]].forEach((m,i)=>{const y=70+i*54;RC(W.c,m[1]?250:80,y,m[1]?270:300,40,m[1]?"#fde68a":"#e6f1dc",{stroke:EDGE,sw:1.5,rx:10});txt(W.c,(m[1]?250:80)+12,y+25,m[0],{fs:12.5,wt:600})});
W.rl=PL(300,310,"user reloads the page",{fs:14,icon:"refresh-cw",...INP});
W.em=G();BUB(W.em,60,350,480,60,"#fde9d6");txt(W.em,300,386,"the conversation is gone",{fs:15,wt:700,a:"middle",fill:BAD});
W.p0=TX(300,455,"A model keeps no memory between requests. Whatever the app does not store",{fs:13,fill:TXT,wt:600});W.p1=TX(300,477,"and send again is lost.",{fs:13,fill:TXT,wt:600});
/* 1 storage */
W.sp=PN(40,50,520,260,"Messages table (session s-17)","table-2");
txt(W.sp,60,118,"#",{fs:12,fill:MUTE,wt:600});txt(W.sp,90,118,"role",{fs:12,fill:MUTE,wt:600});txt(W.sp,190,118,"text",{fs:12,fill:MUTE,wt:600});
W.sr=[["1","user","I want a refund for order 1042."],["2","assistant","Sure. What went wrong with it?"],["3","user","It arrived broken."],["4","assistant","Yes. Here is the returns link."]].map((r,i)=>{const g=G();const y=150+i*38;RC(g,52,y-16,496,32,i%2?"#f3ebdd":"#fffaf3",{rx:6});txt(g,60,y+5,r[0],{fs:13,wt:700});txt(g,90,y+5,r[1],{fs:13,fill:r[1]=="user"?"#b45309":GOOD,wt:700});txt(g,190,y+5,r[2],{fs:12.5});return g});
W.k1=TX(300,350,"Save every message under a session ID, in a database, not only in the page.",{fs:13,fill:TXT,wt:600});W.k2=TX(300,374,"Reopen the link with s-17, load the rows, and the chat is back.",{fs:13.5});W.k3=TX(300,398,"Tie the session to the signed-in user, so only they can open it.",{fs:13.5});
/* 2 context grows */
W.bp=PN(30,50,540,220,"What we send to the model each turn (example)","gauge");
RC(W.bp,50,130,540*0+540-40,34,"#e8dfd2",{rx:6});
W.sg1=RC(W.bp,50,130,0,34,"#4b4339",{rx:6});W.sg2=RC(W.bp,50,130,0,34,"#c2410c",{rx:6});
W.lim=G();LN(W.lim,50+8000*SC-40*0,112,50+8000*SC,176,BAD,{sw:2.5});txt(W.lim,50+8000*SC,104,"limit 8,000",{fs:12.5,wt:700,a:"middle",fill:BAD});
W.bt=txt(W.bp,50,215,"",{fs:15,wt:700});W.bt2=txt(W.bp,50,245,"",{fs:13,fill:MUTE});
W.n1=TX(300,330,"The model only sees what you send, so you resend the history every turn.",{fs:13,fill:TXT,wt:600});W.n2=TX(300,354,"After 40 turns it is too big for the model's context window.",{fs:13.5});W.n3=TX(300,378,"Too big means an error, or the oldest messages get cut off silently.",{fs:13.5,fill:BAD,wt:600});
/* 3 trimmed */
W.tp=PN(30,50,540,260,"After trimming (example)","scissors");
const SG=[["system prompt",500,"#4b4339"],["summary of turns 1 to 34",400,"#3f7a22"],["last 6 messages",1200,"#2563eb"]];
RC(W.tp,50,130,490,34,"#e8dfd2",{rx:6});let ox=50;
W.tg=SG.map(r=>{const w=r[1]*490/8000;const rc=RC(W.tp,ox,130,0,34,r[2],{rx:4});const o={rc,w,x:ox};ox+=w;return o});
SG.forEach((r,i)=>{txt(W.tp,50,200+i*28,r[0]+": "+fmt(r[1])+" tokens",{fs:13.5,wt:600,fill:r[2]=="#4b4339"?TXT:r[2]})});
txt(W.tp,50,290,"total 2,100 of 8,000 (the grey bar is the whole limit)",{fs:15,wt:700,fill:GOOD});
W.t1=TX(300,355,"Keep the system prompt, replace old turns with a short summary,",{fs:13.5,fill:TXT,wt:600});W.t1b=TX(300,377,"and keep the latest messages word for word.",{fs:13.5,fill:TXT,wt:600});W.t2=TX(300,409,"Simpler option: drop the oldest turns. Summaries can lose detail.",{fs:13});
/* 4 resume flows */
W.fl=PN(30,50,540,170,"Refund flow, saved after each step","list-checks");
W.fs=["order number","reason","confirm"].map((t,i)=>{const p=pill(W.fl,(i+1)+" "+t,{fs:13.5,fill:i==0?"#cfe5b4":i==1?"#fde68a":PAPER,stroke:i==0?GOOD:i==1?"#b4561c":EDGE});S(p,{x:120+i*180,y:130});return p});
W.fa=G();LN(W.fa,200,130,240,130,"#5c5248",{arrow:1,sw:1.6});LN(W.fa,380,130,420,130,"#5c5248",{arrow:1,sw:1.6});
txt(W.fl,60,180,"saved: step 2, order 1042",{fs:13.5,wt:700,fill:GOOD});
W.st=PL(300,270,"user closes the app, returns tomorrow",{fs:13.5,icon:"moon",...INP});
W.sv=G();BUB(W.sv,60,310,480,70,"#e6f1dc");txt(W.sv,300,340,"\"Welcome back. Order 1042: why are you returning it?\"",{fs:14,wt:700,a:"middle"});txt(W.sv,300,364,"the flow resumes at step 2",{fs:12.5,a:"middle",fill:MUTE});
W.r1=TX(300,420,"Store the flow's state (step and answers so far) next to the messages.",{fs:13.5,fill:TXT,wt:600});W.r2=TX(300,444,"Do not rely on the model to remember which step it was on.",{fs:13.5});
/* 5 recap */
W.r=[["40 turns of refund chat","message-square",INP],["every message saved under session s-17","database",{fill:"#dbe7ff",stroke:EDGE}],["each turn: system prompt, summary, recent messages","scissors",{fill:"#dbe7ff",stroke:EDGE}],["flow state saved: step 2, order 1042","list-checks",{fill:"#dbe7ff",stroke:EDGE}],["user returns tomorrow and carries on","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:13.5,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{tl.to(W.c,{autoAlpha:1,duration:.5},.3);show(tl,W.rl,1.8);tl.to(W.c,{autoAlpha:.15,duration:.5},2.8);tl.to(W.em,{autoAlpha:1,duration:.5},3.2);show(tl,W.p0,4);show(tl,W.p1,4.6)},
tl=>{clear(tl,[W.sp,W.sr,W.k1,W.k2,W.k3]);tl.to(W.sp,{autoAlpha:1,duration:.5},.3);W.sr.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.3},.8+i*.4));[W.k1,W.k2,W.k3].forEach((e,i)=>show(tl,e,2.6+i*.7))},
tl=>{clear(tl,[W.bp,W.sg1,W.sg2,W.lim,W.bt,W.bt2,W.n1,W.n2,W.n3]);tl.to(W.bp,{autoAlpha:1,duration:.5},.3);tl.to(W.lim,{autoAlpha:1,duration:.4},.6);tl.to(W.sg1,{attr:{width:500*SC},duration:.5},1);tl.to(W.sg2,{attr:{x:50+500*SC,width:8500*SC},duration:1.8,ease:"power1.inOut"},1.6);count(tl,W.bt,500,9000,1.6,1.8,v=>fmt(v)+" tokens sent");tl.set(W.bt2,{attr:{x:50}},0);count(tl,W.bt2,0,1,3.4,.1,v=>"over the 8,000 limit by 1,000 (example)");[W.n1,W.n2,W.n3].forEach((e,i)=>show(tl,e,1.4+i*1.2))},
tl=>{clear(tl,[W.tp,W.tg.map(t=>t.rc),W.t1,W.t1b,W.t2]);tl.to(W.tp,{autoAlpha:1,duration:.5},.3);W.tg.forEach((t,i)=>tl.to(t.rc,{attr:{width:t.w},duration:.6},.8+i*.5));[W.t1,W.t1b,W.t2].forEach((e,i)=>show(tl,e,2.6+i*.8))},
tl=>{clear(tl,[W.fl,W.fs,W.fa,W.st,W.sv,W.r1,W.r2]);tl.to(W.fl,{autoAlpha:1,duration:.5},.3);W.fs.forEach((e,i)=>show(tl,e,.8+i*.3));tl.to(W.fa,{autoAlpha:1,duration:.4},1.4);show(tl,W.st,2.4);tl.to(W.sv,{autoAlpha:1,duration:.5},3.2);show(tl,W.r1,4);show(tl,W.r2,4.7)},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the chat disappear on reload?",h:"The model remembers nothing",b:`<p>Our user is partway through a refund chat. They reload the page and the conversation is gone.</p><p>A model keeps no memory between requests. Whatever the app does not store and send again is lost.</p>`,k:"Memory is the app's job, not the model's."},
{t:"Storage",tag:"STEP 1",q:"Where does the conversation live?",h:"Save messages under a session ID",b:`<p>Save every message in a database under a <b>session ID</b>, with its role (user or assistant) and text.</p><p>Opening the link with that ID loads the rows and the chat is back. Tie the session to the signed-in user so only they can open it.</p>`,k:"A session is the saved list of messages."},
{t:"Limit",tag:"STEP 2",q:"Can we just send everything every time?",h:"History grows past the context window",b:`<p>You resend the history with every turn, so it keeps growing. After about 40 turns it no longer fits the model's <b>context window</b>, its limit on how much text it can take.</p><p>The result is an error, or old messages silently cut off.</p>`,k:"Unlimited history cannot fit in a limited window.",f:"The 8,000-token window and message sizes are examples."},
{t:"Trim",tag:"STEP 3",q:"What do we send instead?",h:"System prompt, summary and recent messages",b:`<p>Keep the system prompt, replace old turns with a short summary, and keep the latest messages word for word. That is 2,100 tokens instead of 9,000.</p><p>Simpler still is dropping the oldest turns, but a summary can lose details, so check it.</p>`,k:"Send a trimmed view; keep the full history in storage.",f:"Token counts are examples."},
{t:"Resume",tag:"STEP 4",q:"What if the task spans several sittings?",h:"Save the state of the flow",b:`<p>A multi-step flow, like our refund request, has steps: order number, reason, confirm. Save the current step and the answers so far next to the messages.</p><p>When the user returns, resume at step 2. Do not trust the model to remember where it was.</p>`,k:"Store flow state in your database."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how does the user carry on tomorrow?",h:"The app remembers for the model",b:`<p>Every message sits under session s-17, each turn sends a trimmed view that fits the window, and the flow state says step 2, order 1042.</p><p>The user reopens the link and carries on.</p>`,k:"Store it all, send a fitting slice, save the flow state."}];
const LEARN=["Why the app must store chats","Session storage","Why history outgrows the window","How to trim","How to resume a flow"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Store all messages, but send a trimmed view that fits the context window",1,"Right. Storage and sending are separate decisions."],["Rely on the model to remember earlier chats",0,"No. A model remembers nothing between requests."],["Send the whole history forever; the model will cope",0,"No. It will exceed the window and fail or lose messages."]];
