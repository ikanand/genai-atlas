/* Running example: the answer "A token is a small piece of text." Times and sizes are examples. */
const AW=["A","token","is","a","small","piece","of","text."];
const PC=["A"," token"," is"," a"," sm","all"];
function buildWorld(){resetWorld();
/* chat window, used in steps 1-2 */
W.scr=mk("g",{},svg);box(W.scr,60,100,480,150);txt(W.scr,78,126,"chat window",{fs:12,fill:MUTE,wt:600});
W.full=txt(svg,80,196,"A token is a small piece of text.",{fs:17,wt:600});
let ax=80;W.aw=AW.map(w=>{const t=txt(svg,ax,196,w,{fs:17,wt:600});ax+=(w.length+1)*10.2;return t});
W.t1=txt(svg,300,335,"0.0 s",{fs:40,wt:700,a:"middle"});
W.wait=pill(svg,"waiting: nothing on screen yet",{fs:14,icon:"hourglass",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.wait,{x:300,y:395});
W.ex1=txt(svg,300,455,"Example: about 400 tokens at 50 tokens per second take 8 seconds.",{fs:12.5,fill:MUTE,a:"middle"});
W.ex2=txt(svg,300,478,"The answer is shown only once it is complete.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 2: first text sooner */
W.bp=panel(svg,40,290,520,170,"When the first text appears","timer");
const BR=[["No streaming",8,"#b45309"],["Streaming",.4,"#3f7a22"]];
W.br=BR.map((r,i)=>{const y=350+i*40;txt(W.bp,58,y+5,r[0],{fs:14,wt:700});mk("rect",{x:200,y:y-9,width:260,height:18,rx:5,fill:"#e8dfd2"},W.bp);const f=mk("rect",{x:200,y:y-9,width:0,height:18,rx:5,fill:r[2]},W.bp);const t=txt(W.bp,540,y+5,"0.0 s",{fs:14,wt:700,a:"end"});return{f,t,v:r[1]}});
txt(W.bp,58,438,"Total time to the last word: about 8 s either way.",{fs:12.5,fill:MUTE});
W.bn1=txt(svg,300,500,"Same total time, but the first words appear sooner.",{fs:13.5,fill:MUTE,a:"middle",wt:600});
W.bn2=txt(svg,300,524,"Example numbers: first piece after 0.4 s.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3: server-sent events sequence */
W.hc=pill(svg,"Client",{fs:15,icon:"monitor",fill:"#dbe7ff",stroke:EDGE});S(W.hc,{x:130,y:60});
W.hs=pill(svg,"Server",{fs:15,icon:"server",fill:"#e6f1dc",stroke:EDGE});S(W.hs,{x:470,y:60});
W.ll=mk("g",{},svg);[130,470].forEach(x=>mk("line",{x1:x,y1:86,x2:x,y2:450,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},W.ll));
function msg(y,label,toServer){const g=mk("g",{},svg);const a=toServer?arrow(g,134,y,466,y):arrow(g,466,y,134,y);txt(g,300,y-8,label,{fs:13,wt:600,a:"middle"});g.a=a;return g}
W.m=[msg(125,"POST chat request, stream is on",1),msg(175,"200 OK, a stream of events",0),msg(225,"data: A",0),msg(265,"data: token",0),msg(305,"data: is",0),msg(345,"data: ...",0),msg(395,"data: [DONE]",0)];
W.sc=pill(svg,"one open connection, one event per piece",{fs:13.5,icon:"radio",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sc,{x:300,y:485});
W.sn1=txt(svg,300,525,"Server-sent events (SSE): the server pushes small text messages.",{fs:12.5,fill:MUTE,a:"middle"});
W.sn2=txt(svg,300,548,"The client only listens. Event wording differs by provider.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: SSE vs websocket */
function card(x,title){const g=mk("g",{},svg);box(g,x,100,245,290);txt(g,x+122,132,title,{fs:15,wt:700,a:"middle"});
const c=pill(g,"Client",{fs:14,icon:"monitor",fill:"#dbe7ff",stroke:EDGE});S(c,{x:x+122,y:175});const s=pill(g,"Server",{fs:14,icon:"server",fill:"#e6f1dc",stroke:EDGE});S(s,{x:x+122,y:330});return g}
W.k1=card(40,"Server-sent events");W.k2=card(315,"WebSocket");
arrow(W.k1,100,200,100,302,{dash:1});arrow(W.k1,185,302,185,200);
arrow(W.k2,375,200,375,302);arrow(W.k2,460,302,460,200);
W.kc1=txt(W.k1,162,364,"",{fs:12});W.kc1.textContent="";
W.k1t=txt(svg,162,414,"one request down, then",{fs:12.5,fill:MUTE,a:"middle"});W.k1u=txt(svg,162,434,"events come up",{fs:12.5,fill:MUTE,a:"middle"});
W.k2t=txt(svg,437,414,"either side can send",{fs:12.5,fill:MUTE,a:"middle"});W.k2u=txt(svg,437,434,"at any time",{fs:12.5,fill:MUTE,a:"middle"});
W.kd=[0,1,2,3].map(()=>dot(svg,6));
W.kn1=txt(svg,300,490,"Many chat APIs stream with SSE: it is simple and uses normal HTTP.",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.kn2=txt(svg,300,514,"WebSockets suit two-way jobs, such as live voice.",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.kn3=txt(svg,300,540,"Both are standard web protocols, not tied to one provider.",{fs:12,fill:MUTE,a:"middle"});
/* step 5: partial output */
const cw=PC.map(p=>p.length*10.5+24),cg=6;let cx=300-(cw.reduce((a,b)=>a+b,0)+cg*(PC.length-1))/2;
W.cx=cw.map(w=>{const c=cx+w/2;cx+=w+cg;return c});
W.pc=PC.map((p,i)=>{const g=mk("g",{},svg);mk("rect",{x:-cw[i]/2,y:-18,width:cw[i],height:36,rx:8,fill:TCOL6[i],stroke:EDGE,"stroke-width":1.8},g);txt(g,0,6,p.replace(/^ /,"·"),{fs:15.5,wt:700,a:"middle"});S(g,{x:W.cx[i],y:90});return g});
W.pl=txt(svg,300,138,"each piece arrives as its own event",{fs:12.5,fill:MUTE,a:"middle"});
W.bf=mk("g",{},svg);box(W.bf,40,160,520,76);txt(W.bf,58,184,"text so far (your buffer)",{fs:12,fill:MUTE,wt:600});
let bx=60;W.bw=PC.map(p=>{const t=txt(svg,bx,220,p.replace(/ /g,"\u00a0"),{fs:18,wt:600,fill:TXT});bx+=p.length*10.8;return t});
W.rp=panel(svg,40,264,520,200,"What your code must do","list-checks");
const RR=["Append each piece to a buffer and show it","A piece may end mid-word: sm, then all","Do not parse JSON until the stream is complete","Read the stop reason and usage near the end"];
W.rr=RR.map((s,i)=>{const g=mk("g",{},W.rp);txt(g,60,326+i*34,String(i+1),{fs:14,fill:MUTE,wt:700});txt(g,86,326+i*34,s,{fs:13.5,wt:600});return g});
W.pn=txt(svg,300,500,"The dot (·) marks a space. Real pieces differ by model.",{fs:12.5,fill:MUTE,a:"middle"});
W.pn2=txt(svg,300,524,"Some APIs need an option to include usage in a stream.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 6: cancel */
W.ca=pill(svg,"User clicks Stop",{fs:15,icon:"square",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.ca,{x:300,y:60});
W.cb=pill(svg,"Client closes the connection",{fs:15,icon:"x",fill:PAPER,stroke:EDGE});S(W.cb,{x:300,y:140});
W.cc=pill(svg,"Server stops generating",{fs:15,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.cc,{x:300,y:220});
W.cA1=arrow(svg,300,82,300,114);W.cA2=arrow(svg,300,162,300,194);
W.cp=panel(svg,40,270,520,170,"Tokens of this answer","coins");
mk("rect",{x:60,y:340,width:480,height:26,rx:6,fill:"#e8dfd2"},W.cp);W.cf=mk("rect",{x:60,y:340,width:0,height:26,rx:6,fill:"#3f7a22"},W.cp);
txt(W.cp,60,392,"120 generated",{fs:13.5,wt:700,fill:"#3f7a22"});txt(W.cp,540,392,"about 280 never generated",{fs:13.5,wt:700,fill:"#7a3410",a:"end"});
txt(W.cp,60,424,"Example: stopped after 120 of about 400 tokens.",{fs:12.5,fill:MUTE});
W.cn1=txt(svg,300,486,"Stopping early saves waiting time and the work for unused tokens.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.cn2=txt(svg,300,512,"How a cancelled request is billed depends on the provider.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 7: recap */
W.r1=pill(svg,"LLM",{fs:16,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.r1,{x:90,y:120});
W.r2=pill(svg,"Your server",{fs:16,icon:"server",fill:"#e6f1dc",stroke:EDGE});S(W.r2,{x:300,y:120});
W.r3=pill(svg,"Browser",{fs:16,icon:"monitor",fill:"#dbe7ff",stroke:EDGE});S(W.r3,{x:510,y:120});
W.ra1=arrow(svg,142,120,222,120);W.ra2=arrow(svg,382,120,452,120);
W.rd=[0,1,2].map(()=>dot(svg,6));
const RC=["First words after 0.4 s, not 8 s","One event per piece, one open connection","Stop closes the stream and saves work"];
W.rc=RC.map((s,i)=>{const g=mk("g",{},svg);box(g,60,200+i*72,480,54,{flat:1});txt(g,84,233+i*72,s,{fs:15,wt:700});return g});
W.rf=pill(svg,"the user reads while the model is still writing",{fs:14,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rf,{x:300,y:470});
hid(W.scr,W.full,...W.aw,W.t1,W.wait,W.ex1,W.ex2,W.bp,W.bn1,W.bn2,W.hc,W.hs,W.ll,...W.m,W.sc,W.sn1,W.sn2,W.k1,W.k2,W.k1t,W.k1u,W.k2t,W.k2u,...W.kd,W.kn1,W.kn2,W.kn3,...W.pc,W.pl,W.bf,...W.bw,W.rp,W.pn,W.pn2,W.ca,W.cb,W.cc,W.cA1,W.cA2,W.cp,W.cn1,W.cn2,W.r1,W.r2,W.r3,W.ra1,W.ra2,...W.rd,...W.rc,W.rf);
}
const TCOL6=["#dbe7ff","#e6f1dc","#fde9d6","#e4dcf7","#fde68a","#d9ecc6"];
const STEPS=[
tl=>{inn(tl,W.scr,.3);inn(tl,W.t1,.6,{y0:0});count(tl,W.t1,0,8,1.0,6,v=>v.toFixed(1)+" s");inn(tl,W.wait,1.0,{x:300,y0:395});
out(tl,[W.wait],7.2);inn(tl,W.full,7.3);inn(tl,W.ex1,7.6);inn(tl,W.ex2,7.9)},
tl=>{out(tl,[W.t1,W.wait,W.full,W.ex1,W.ex2],0);W.aw.forEach((w,i)=>inn(tl,w,1.0+i*.45));
tl.to(W.bp,{autoAlpha:1,duration:.5},1.2);W.br.forEach((b,i)=>{const at=2.2+i*.9;tl.to(b.f,{attr:{width:Math.max(6,260*b.v/8)},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>v.toFixed(1)+" s")});
inn(tl,W.bn1,5.0);inn(tl,W.bn2,5.5)},
tl=>{out(tl,[W.scr,...W.aw,W.bp,W.bn1,W.bn2],0);tl.to([W.hc,W.hs,W.ll],{autoAlpha:1,duration:.5},.5);
W.m.forEach((g,i)=>{const at=1.1+i*.7;tl.to(g,{autoAlpha:1,duration:.3},at);draw(tl,g.a,at,.5)});
inn(tl,W.sc,5.6,{x:300,y0:485});inn(tl,W.sn1,6.2);inn(tl,W.sn2,6.7)},
tl=>{out(tl,[W.hc,W.hs,W.ll,...W.m,W.sc,W.sn1,W.sn2],0);tl.to([W.k1,W.k2],{autoAlpha:1,duration:.5},.5);
inn(tl,W.k1t,1.2);inn(tl,W.k1u,1.4);inn(tl,W.k2t,1.8);inn(tl,W.k2u,2.0);
[0,1].forEach(i=>{travel(tl,W.kd[0],100,200,100,302,2.6+i*1.2,.5);travel(tl,W.kd[1],185,302,185,200,3.1+i*1.2,.5)});
travel(tl,W.kd[2],375,200,375,302,2.6,.5);travel(tl,W.kd[3],460,302,460,200,3.1,.5);travel(tl,W.kd[2],375,200,375,302,3.8,.5);
inn(tl,W.kn1,5.4);inn(tl,W.kn2,6.0);inn(tl,W.kn3,6.6)},
tl=>{out(tl,[W.k1,W.k2,W.k1t,W.k1u,W.k2t,W.k2u,...W.kd,W.kn1,W.kn2,W.kn3],0);
W.pc.forEach((g,i)=>{tl.fromTo(g,{autoAlpha:0,y:70,x:W.cx[i]},{autoAlpha:1,y:90,x:W.cx[i],duration:.5},.8+i*.7);inn(tl,W.bw[i],1.2+i*.7)});
inn(tl,W.pl,.6);tl.to(W.bf,{autoAlpha:1,duration:.5},.6);
tl.to(W.rp,{autoAlpha:1,duration:.5},5.2);W.rr.forEach((g,i)=>inn(tl,g,5.6+i*.5));inn(tl,W.pn,7.8);inn(tl,W.pn2,8.2)},
tl=>{out(tl,[...W.pc,W.pl,W.bf,...W.bw,W.rp,W.pn,W.pn2],0);inn(tl,W.ca,.6,{x:300,y0:60});draw(tl,W.cA1,1.4,.5);inn(tl,W.cb,1.8,{x:300,y0:140});draw(tl,W.cA2,2.6,.5);inn(tl,W.cc,3.0,{x:300,y0:220});
tl.to(W.cp,{autoAlpha:1,duration:.5},4.0);tl.to(W.cf,{attr:{width:144},duration:.9,ease:"power2.out"},4.6);inn(tl,W.cn1,5.8);inn(tl,W.cn2,6.4)},
tl=>{out(tl,[W.ca,W.cb,W.cc,W.cA1,W.cA2,W.cp,W.cn1,W.cn2],0);tl.to([W.r1,W.r2,W.r3,W.ra1,W.ra2],{autoAlpha:1,duration:.5},.5);
[0,1,2].forEach(i=>{travel(tl,W.rd[i],142,120,222,120,1.2+i*.6,.5);travel(tl,W.rd[i],382,120,452,120,1.8+i*.6,.5)});
W.rc.forEach((g,i)=>inn(tl,g,3.4+i*.8));inn(tl,W.rf,6.2,{x:300,y0:470})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does a long answer feel slow?",h:"The user stares at a blank window",b:`<p>Our app asks the model to explain what a token is. The model writes one token at a time, but the app waits until the whole answer is ready.</p><p>For a long answer that is several seconds of nothing on screen.</p>`,k:"Waiting for the complete answer makes even a fast model feel slow.",f:"8 seconds is an example: about 400 tokens at 50 tokens per second. Real speeds differ by model and load."},
{t:"Pieces",tag:"STEP 1",q:"Can we show text before it is finished?",h:"Send each piece as soon as it exists",b:`<p>Yes. The model already produces the answer piece by piece, so the server can pass each piece on straight away. This is called <b>streaming</b>.</p><p>The last word arrives at about the same time, but the first words appear almost at once.</p>`,k:"Streaming does not make the model faster. It shows the start sooner.",f:"0.4 s for the first piece is an example."},
{t:"SSE",tag:"STEP 2",q:"How do the pieces travel?",h:"Server-sent events keep one connection open",b:`<p>The client sends one normal request with the stream option on. The server keeps the connection open and writes one small message, an <b>event</b>, for every piece.</p><p>This format is called <b>server-sent events</b> (SSE): the server pushes, the client listens.</p>`,k:"One request, one open connection, one event per piece.",f:"Real events carry JSON with the piece and extra fields. The end marker differs by provider."},
{t:"WebSockets",tag:"STEP 3",q:"Is there another way to stream?",h:"A WebSocket lets both sides talk",b:`<p>A <b>WebSocket</b> is a connection where the client and the server can both send messages at any time.</p><p>Plain text answers only need one direction, so many chat APIs use SSE. Two-way jobs such as live voice often use WebSockets.</p>`,k:"SSE for text going one way. WebSocket when both sides must speak."},
{t:"Partial output",tag:"STEP 4",q:"What does my code receive?",h:"Pieces, not finished words",b:`<p>Each event holds a small piece of text. A piece can end in the middle of a word, like "sm" then "all".</p><p>Your code appends the pieces to a buffer and shows it. Reading a result such as JSON must wait until the stream is complete.</p>`,k:"Join pieces in a buffer. Use the result only when the stream ends.",f:"The pieces shown are examples. Each model cuts text differently (see Token)."},
{t:"Cancel",tag:"STEP 5",q:"What if the user does not want the rest?",h:"Closing the connection cancels",b:`<p>When the user presses Stop, the client closes the connection. The server sees this and stops asking the model for more tokens.</p><p>The unused tokens are never generated, so time and work are saved.</p>`,k:"Stopping a stream is just closing it.",f:"Example numbers. Whether a cancelled request is billed for the tokens already made depends on the provider."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our slow answer?",h:"The user reads while the model writes",b:`<p>The same answer now starts to appear after 0.4 s instead of 8 s. Pieces travel as events over one open connection.</p><p>If the user has seen enough, Stop ends it early.</p>`,k:"Model, server, browser: pieces flow as soon as they exist."}];
const LEARN=["Why waiting feels slow","What streaming is","How SSE sends pieces","When WebSockets fit","How to handle partial output","How to cancel a stream"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["No. It shows the first words sooner, but the last word arrives at about the same time",1,"Right. Total generation time is the same; the wait for the first text is what shrinks."],["Yes, because the model generates faster when streaming",0,"No. The model produces tokens at the same speed either way."],["Yes, because the answer is shorter",0,"No. The answer is the same length; it is only delivered in pieces."]];
