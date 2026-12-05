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
/* Running example: the user asks "How long do refunds take?" The answer and times are examples. */
const ANS="Refunds usually take 5 to 7 working days.";
const BUB=(g,x,y,w,h,who)=>{RC(g,x,y,w,h,who?"#fde68a":"#fffaf3",{stroke:EDGE,sw:2,rx:12})};
function buildWorld(){resetWorld();
/* 0 problem */
W.u=G();BUB(W.u,300,50,260,44,1);txt(W.u,430,78,"How long do refunds take?",{fs:13.5,wt:700,a:"middle"});
W.b=G();BUB(W.b,40,120,360,110,0);W.dots=txt(W.b,220,186,"",{fs:26,wt:700,a:"middle",fill:MUTE});
W.tm=PL(300,290,"0 s",{fs:20,icon:"timer",...BADP});
W.p0=TX(300,350,"Nothing appears while the model writes the whole answer.",{fs:14,fill:TXT,wt:600});W.p1=TX(300,374,"Is it working? Did it crash? The user cannot tell.",{fs:13.5});
/* 1 streaming vs not */
W.tp=PN(30,50,540,300,"When the first text appears (example)","timer");
const TR=[["Whole answer at the end",8,"#c2410c"],["Streamed",.5,"#3f7a22"]];
W.tb=TR.map((r,i)=>{const y=130+i*100;txt(W.tp,50,y,r[0],{fs:14,wt:700});RC(W.tp,50,y+12,480,26,"#e8dfd2",{rx:6});const b=RC(W.tp,50,y+12,480,26,"#f3d9c4",{rx:6});const gw=Math.max(8,480-480*r[1]/8);const g=RC(W.tp,530-gw,y+12,gw,26,"#3f7a22",{rx:6});const t=txt(W.tp,50,y+62,"first text at "+r[1]+" s",{fs:14,wt:700,fill:r[2]});return{b,g,i}});
txt(W.tp,50,325,"pink: blank screen. green: text on screen. Left is 0 s, right is 8 s.",{fs:12,fill:MUTE});
W.s1=TX(300,410,"Streaming sends the answer in small pieces as the model writes them.",{fs:13.5,fill:TXT,wt:600});W.s2=TX(300,434,"The total time is the same, but it feels much faster.",{fs:13.5});
/* 2 partial rendering */
W.ch=G();BUB(W.ch,40,50,520,90,0);W.ct=txt(W.ch,64,102,"",{fs:16,wt:600});
W.fl=[["model","brain",MDL,90],["server","server",{fill:"#dbe7ff",stroke:EDGE},300],["browser","globe",INP,510]].map(r=>{const p=pill(svg,r[0],{fs:14,icon:r[1],...r[2]});S(p,{x:r[3],y:230});reg(p);return p});
W.fa=G();LN(W.fa,140,230,245,230,"#5c5248",{arrow:1});LN(W.fa,355,230,450,230,"#5c5248",{arrow:1});
W.pk=["Refunds","usually","take 5"].map((t,i)=>{const p=pill(svg,t,{fs:12.5,fill:PAPER,stroke:EDGE});S(p,{x:190,y:230});reg(p);return p});
W.sse=TX(300,290,"Often sent as server-sent events: a web feature for a one-way stream",{fs:13});
W.md=TX(300,350,"Watch out: half-finished **bold** can look broken mid-stream.",{fs:13,fill:BAD,wt:600});W.md2=TX(300,374,"Render partial text carefully, or wait for the closing mark of a block.",{fs:13});
/* 3 states */
const SD=[["sent","message-square","show the user's message, disable send"],["waiting","loader","typing dots until the first piece"],["streaming","text-cursor","text grows, stop button visible"],["done","check","copy, retry and feedback buttons"]];
W.sc=SD.map((r,i)=>{const g=G();const x=40+i*135;RC(g,x,70,125,170,i==3?"#e6f1dc":"#fffaf3",{stroke:EDGE,sw:2,rx:12});const p=pill(g,r[0],{fs:13.5,icon:r[1],fill:PAPER,stroke:EDGE});S(p,{x:x+62,y:106});const w=r[2].split(" ");let l=[],cur="";w.forEach(t=>{if((cur+" "+t).trim().length>14){l.push(cur);cur=t}else cur=(cur+" "+t).trim()});l.push(cur);l.forEach((t,k)=>txt(g,x+62,150+k*20,t,{fs:12.5,a:"middle",fill:MUTE}));return g});
W.sa=G();[0,1,2].forEach(i=>LN(W.sa,165+i*135,106,175+i*135,106,"#5c5248",{arrow:1,sw:1.6}));
W.er=G();RC(W.er,40,270,520,70,"#fde9d6",{stroke:BAD,sw:2,rx:12});const ep=pill(W.er,"error",{fs:14,icon:"triangle-alert",...BADP});S(ep,{x:110,y:305});txt(W.er,170,300,"say what went wrong in plain words and offer",{fs:13,fill:TXT});txt(W.er,170,320,"a retry; keep any text already shown",{fs:13,fill:TXT});
W.st1=TX(300,390,"Every moment needs a state the user can see.",{fs:14,fill:TXT,wt:600});W.st2=TX(300,414,"A long silence is the worst state of all.",{fs:13.5});
/* 4 cancel */
W.cb=G();BUB(W.cb,40,50,520,90,0);txt(W.cb,64,102,"Refunds usually take 5 to",{fs:16,wt:600});W.sp=PL(480,175,"Stop",{fs:14,icon:"square",...BADP});
W.cf=[["browser","globe",INP,110],["server","server",{fill:"#dbe7ff",stroke:EDGE},300],["model","brain",MDL,490]].map(r=>{const p=pill(svg,r[0],{fs:14,icon:r[1],...r[2]});S(p,{x:r[3],y:270});reg(p);return p});
W.ca=G();LN(W.ca,160,270,245,270,BAD,{arrow:1});LN(W.ca,355,270,435,270,BAD,{arrow:1});txt(W.ca,200,255,"abort",{fs:12.5,fill:BAD,a:"middle",wt:700});txt(W.ca,395,255,"stop",{fs:12.5,fill:BAD,a:"middle",wt:700});
W.c1=TX(300,350,"Stop closes the stream. The server should then stop the model,",{fs:13.5,fill:TXT,wt:600});W.c1b=TX(300,372,"so you stop paying for tokens nobody will read.",{fs:13.5,fill:TXT,wt:600});W.c2=TX(300,404,"Keep the text shown so far, and let the user ask again.",{fs:13.5});
/* 5 recap */
W.r=[["user asks, message shown at once","message-square",INP],["typing dots while waiting","loader",{fill:"#dbe7ff",stroke:EDGE}],["answer streams in, first text in half a second","text-cursor",{fill:"#dbe7ff",stroke:EDGE}],["Stop button available the whole time","square",{fill:"#dbe7ff",stroke:EDGE}],["done: copy, retry, feedback","check",OKP]].map((r,i)=>PL(300,80+i*80,r[0],{fs:14,icon:r[1],...r[2]}));
fin()}
const STEPS=[
tl=>{tl.to(W.u,{autoAlpha:1,duration:.5},.3);tl.to(W.b,{autoAlpha:1,duration:.5},1);tl.set(W.dots,{autoAlpha:1},1);count(tl,W.dots,0,3,1.2,3.6,v=>".".repeat(Math.floor(v)%4||1));show(tl,W.tm,1.2);count(tl,W.tm.querySelector("text")||W.tm,0,8,1.2,3.6,v=>{const t=W.tm.querySelector("text");const s=Math.round(v)+" s";if(t)t.textContent=s;return s});show(tl,W.p0,3);show(tl,W.p1,4)},
tl=>{clear(tl,[W.tp,W.tb.map(t=>[t.b,t.g]),W.s1,W.s2]);tl.to(W.tp,{autoAlpha:1,duration:.5},.3);W.tb.forEach((r,i)=>{tl.to(r.b,{autoAlpha:1,duration:.1},.6)});show(tl,W.s1,3);show(tl,W.s2,3.8)},
tl=>{clear(tl,[W.ch,W.fl,W.fa,W.pk,W.sse,W.md,W.md2]);tl.to(W.ch,{autoAlpha:1,duration:.5},.3);W.fl.forEach((e,i)=>show(tl,e,.5+i*.3));tl.to(W.fa,{autoAlpha:1,duration:.4},1.4);W.pk.forEach((p,i)=>{tl.fromTo(p,{autoAlpha:0,x:190},{autoAlpha:1,x:190,duration:.2},1.8+i*.9);tl.to(p,{x:400,duration:.8,ease:"none"},1.8+i*.9);tl.to(p,{autoAlpha:0,duration:.2},2.7+i*.9)});count(tl,W.ct,0,ANS.length,2.4,3,v=>ANS.slice(0,Math.round(v)));show(tl,W.sse,5.6);show(tl,W.md,6.4);show(tl,W.md2,7)},
tl=>{clear(tl,[W.sc,W.sa,W.er,W.st1,W.st2]);W.sc.forEach((g,i)=>tl.to(g,{autoAlpha:1,duration:.4},.4+i*.5));tl.to(W.sa,{autoAlpha:1,duration:.4},1.2);tl.to(W.er,{autoAlpha:1,duration:.4},3);show(tl,W.st1,3.8);show(tl,W.st2,4.4)},
tl=>{clear(tl,[W.cb,W.sp,W.cf,W.ca,W.c1,W.c1b,W.c2]);tl.to(W.cb,{autoAlpha:1,duration:.5},.3);show(tl,W.sp,.8);W.cf.forEach((e,i)=>show(tl,e,1.2+i*.3));tl.to(W.ca,{autoAlpha:1,duration:.5},2.6);[W.c1,W.c1b,W.c2].forEach((e,i)=>show(tl,e,3.2+i*.8))},
tl=>{clear(tl);W.r.forEach((e,i)=>show(tl,e,.4+i*.8))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What does a user see while the model writes?",h:"Seconds of nothing",b:`<p>Our user asks "How long do refunds take?". The screen stays blank for 8 seconds while the model writes the whole answer, then all of it appears at once.</p><p>The user cannot tell whether it is working or has crashed.</p>`,k:"A blank wait feels broken.",f:"The 8 seconds is an example; real answers take from one to many seconds."},
{t:"Streaming",tag:"STEP 1",q:"Can we show something earlier?",h:"Send the answer in pieces",b:`<p>A model writes its answer one token at a time. <b>Streaming</b> sends each piece to the screen as soon as it exists instead of waiting for the whole answer.</p><p>The answer takes just as long to finish, but the first words appear in about half a second.</p>`,k:"Streaming improves how fast it feels, not how long it takes.",f:"Times are examples."},
{t:"Partial",tag:"STEP 2",q:"How do pieces get from the model to the screen?",h:"Append each piece as it arrives",b:`<p>The server passes each piece on, often as <b>server-sent events</b>, a web feature for a one-way stream. The page adds each piece to the message.</p><p>Take care with formatting: a half-finished bold marker or code block can look broken until it closes.</p>`,k:"Append pieces, and render unfinished formatting safely."},
{t:"States",tag:"STEP 3",q:"What does the screen show at each moment?",h:"Design every state",b:`<p>After sending: show the user's message at once. While waiting for the first piece: typing dots. While streaming: growing text. When done: copy, retry and feedback buttons.</p><p>On an error, explain it simply, offer a retry and keep any text already shown.</p>`,k:"Each moment gets a visible state."},
{t:"Cancel",tag:"STEP 4",q:"What if the answer is going the wrong way?",h:"A stop button that really stops",b:`<p>The Stop button closes the stream. The server should then stop the model, so you stop paying for tokens nobody will read.</p><p>Keep the text already shown, so the user can fix the question and ask again.</p>`,k:"Cancel must stop the work, not just hide it.",f:"Whether generation stops on disconnect depends on your server and provider; check it."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does the user see now?",h:"A live, stoppable answer",b:`<p>The message shows at once, dots appear, and the answer streams in from half a second. A Stop button is there throughout.</p><p>When it finishes, copy, retry and feedback buttons appear.</p>`,k:"Show progress early, and let the user stop."}];
const LEARN=["Why blank waits feel broken","What streaming does","How pieces reach the page","Which states to show","How cancel works"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It shows the first words sooner, so the wait feels shorter",1,"Right. The total time barely changes."],["It makes the model generate faster",0,"No. The model speed is the same."],["It lets us skip error handling",0,"No. Streams can fail halfway, so errors need a state too."]];
