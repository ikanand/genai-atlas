const OKB="#cfe5b4",BADB="#fde9d6";
const K={ok:{fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD},bad:{fill:BADB,stroke:BAD,tc:BAD,ic:BAD},amb:{fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},blue:{fill:"#dbe7ff",stroke:EDGE,tc:"#1e3a8a",ic:"#1e3a8a"},dark:{fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},plain:{fill:PAPER,stroke:EDGE}};
const P=(t,x,y,k,o={})=>{const g=pill(svg,t,{fs:14,...K[k||"plain"],...o});S(g,{x,y});g._p={x,y0:y};return g};
const G=()=>mk("g",{},svg);
const CARD=(x,y,w,h,title,icon,o)=>{const g=G();panel(g,x,y,w,h,title,icon,o);return g};
const NOTE=(y,s,o={})=>txt(svg,300,y,s,{fs:13,fill:MUTE,a:"middle",...o});
const add=(i,...e)=>{(W.s[i]=W.s[i]||[]).push(...e);return e[0]};
const PL=(g,t,x,y,k,o={})=>{const p=pill(g,t,{fs:13,...K[k||"plain"],...o});S(p,{x,y});return p};
const DT=(c)=>{const d=dot(svg,8,c);W.hd.push(d);return d};
const RECT=(g,x,y,w,h,f,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill:f,stroke:o.stroke||"none","stroke-width":o.sw||1.5},g);
const ROW=(g,x,y,w,f)=>RECT(g,x,y-14,w,28,f,{rx:6});
function initW(){resetWorld();W.s=[];W.hd=[]}
function fin(){hid(...W.s.flat(),...W.hd)}
function mkSteps(n,X={}){return Array.from({length:n},(_,i)=>tl=>{if(i)out(tl,W.s[i-1],0);W.s[i].forEach((e,j)=>inn(tl,e,.4+j*.5,e._p||{}));if(X[i])X[i](tl)})}
const BARS=(tl,arr,at,gap=.5)=>arr.forEach(([r,w],i)=>tl.to(r,{attr:{width:w},duration:.7,ease:"power2.out"},at+i*gap));
const BAR=(g,x,y,h,f)=>RECT(g,x,y,0,h,f,{stroke:EDGE,sw:1.5});
/* Running example: 3 users each ask a chat endpoint a question; the LLM call takes 2 s (example number). */
const X0=140,SC=66;
function axis(g,y,secs){mk("line",{x1:X0,y1:y,x2:X0+SC*secs,y2:y,stroke:EDGE,"stroke-width":1.5},g);for(let s=0;s<=secs;s+=2){mk("line",{x1:X0+SC*s,y1:y-4,x2:X0+SC*s,y2:y+4,stroke:EDGE,"stroke-width":1.5},g);txt(g,X0+SC*s,y+22,s+" s",{fs:12,fill:MUTE,a:"middle"})}}
function buildWorld(){initW();
/* 0 sequential */
let g=add(0,CARD(30,80,540,290,"One request at a time","timer"));
W.b0=[0,1,2].map(i=>{const y=140+i*60;txt(g,50,y+19,"User "+(i+1),{fs:14,wt:700});return[BAR(g,X0+i*2*SC,y,26,"#fde68a"),2*SC]});axis(g,330,6);
add(0,NOTE(405,"Each user waits for the LLM, then the next one starts.",{wt:600}));add(0,NOTE(430,"User 3 waits 4 s before the server even looks at it."));add(0,NOTE(455,"Example: each LLM call takes 2 s. Real times vary."));
/* 1 blocking */
g=add(1,CARD(30,90,540,170,"What the worker does in one 2 s call","brain"));
RECT(g,70,150,460,30,"#e8dfd2",{stroke:EDGE});RECT(g,70,150,5,30,GOOD);txt(g,70,206,"our own code runs: about 0.01 s",{fs:13,fill:"#2c4a17",wt:700});txt(g,530,232,"waiting for the network: about 1.99 s (example)",{fs:12.5,fill:MUTE,a:"end"});
add(1,P("blocking: the worker sits idle and serves nobody else",300,320,"bad",{icon:"x",fs:13}));
add(1,P("non-blocking: the worker starts other work while it waits",300,375,"ok",{icon:"check",fs:13}));
add(1,NOTE(440,"Waiting is not work. It is time the worker could use."));
/* 2 event loop */
g=add(2,G());
[["Ready",30,"list"],["Event loop",225,"repeat"],["Waiting",420,"timer"]].forEach(([t,x,ic])=>{panel(g,x,100,150,250,t,ic,{})});
arrow(g,182,225,222,225);arrow(g,377,225,417,225);
txt(g,300,300,"runs one task",{fs:12,fill:MUTE,a:"middle"});txt(g,300,320,"until it awaits",{fs:12,fill:MUTE,a:"middle"});
W.rq=[0,1,2].map(i=>add(2,P("Request "+(i+1),105,165+i*50,"amb",{fs:13})));
add(2,NOTE(400,"The event loop is one worker that keeps a to-do list."));add(2,NOTE(424,"A task that must wait is parked, and the next one runs."));
/* 3 syntax */
g=add(3,CARD(30,90,540,170,"The same request as code","code"));
["async def chat(question):","\u00a0\u00a0\u00a0\u00a0answer = await call_llm(question)","\u00a0\u00a0\u00a0\u00a0return answer"].forEach((s,i)=>txt(g,56,150+i*34,s,{fs:15,wt:600}));
add(3,P("async def: this function is allowed to pause",300,320,"blue",{icon:"pause",fs:13}));
add(3,P("await: pause here, the loop runs other tasks",300,370,"blue",{icon:"play",fs:13}));
add(3,NOTE(430,"The task resumes when the LLM answer has arrived."));add(3,NOTE(454,"call_llm is a made-up name for any slow call."));
/* 4 concurrent */
g=add(4,CARD(30,80,540,290,"All three at once","timer"));
W.b4=[0,1,2].map(i=>{const y=140+i*60;txt(g,50,y+19,"User "+(i+1),{fs:14,wt:700});return[BAR(g,X0,y,26,"#fde68a"),2*SC]});axis(g,330,6);
add(4,P("all three finished after 2 s, not 6 s",300,410,"ok",{icon:"check",fs:14}));
add(4,NOTE(455,"Python: asyncio.gather. JavaScript: Promise.all."));add(4,NOTE(478,"Only the waiting overlaps, our own code still runs one at a time."));
/* 5 mistakes */
g=add(5,CARD(30,90,540,350,"Three common mistakes","triangle-alert",{head:AMBER}));
[["blocks","Blocking call in async code","A normal blocking library call freezes","the loop, so every request waits."],["no await","Forgetting await","You get a coroutine or promise object,","not the answer."],["no cap","Unlimited concurrency","1,000 calls at once can hit the","provider's rate limit. Cap them."]].forEach((r,i)=>{const y=150+i*95;PL(g,r[0],100,y+12,"bad",{icon:"x"});txt(g,180,y+8,r[1],{fs:14,wt:700});txt(g,180,y+32,r[2],{fs:12.5,fill:MUTE});txt(g,180,y+52,r[3],{fs:12.5,fill:MUTE})});
/* 6 solved */
g=add(6,CARD(30,90,540,300,"Same three users, same 2 s calls","check"));
txt(g,50,162,"One at a time",{fs:13,wt:700});txt(g,50,262,"With async",{fs:13,wt:700});
W.b6=[];[0,1,2].forEach(i=>{W.b6.push([BAR(g,X0+i*2*SC,172+i*0,14,"#fde68a"),2*SC])});
[0,1,2].forEach(i=>{W.b6.push([BAR(g,X0,272+i*20,14,"#cfe5b4"),2*SC])});
txt(g,X0+6*SC+6,185,"6 s",{fs:14,wt:700});txt(g,X0+2*SC+10,300,"2 s",{fs:14,wt:700});
axis(g,350,6);
add(6,P("User 3 now waits 2 s, not 6 s (example numbers)",300,430,"ok",{icon:"circle-check",fs:13}));
add(6,NOTE(480,"Async helps when the program waits. It does not make"));add(6,NOTE(502,"heavy calculations faster."));
fin();}
const STEPS=mkSteps(7,{0:tl=>BARS(tl,W.b0,2.2,.8),2:tl=>{W.rq.forEach((r,i)=>{const t=3+i*1.3;tl.to(r,{x:300,y:200,duration:.6},t);tl.to(r,{x:495,y:165+i*50,duration:.6},t+.7)})},4:tl=>BARS(tl,W.b4,2,.1),6:tl=>BARS(tl,W.b6,1.5,.3)});
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why is my AI endpoint slow when users share it?",h:"The server waits in line",b:`<p>Three users send a question to our chat endpoint. Each question needs one call to an LLM, and one call takes about 2 seconds.</p><p>If the server handles them one at a time, user 3 waits 4 seconds before anything even starts.</p>`,k:"Handling requests one after another makes everyone wait.",f:"The 2 second call time is an example. Real LLM calls range from under a second to many seconds."},
{t:"Blocking",tag:"STEP 1",q:"What is the server doing during those 2 seconds?",h:"Mostly waiting, not working",b:`<p>Our own code runs for a tiny moment. The rest is waiting for the network and the LLM to answer.</p><p>A <b>blocking</b> call keeps the worker stuck until the answer arrives. A <b>non-blocking</b> call lets the worker do other things meanwhile.</p>`,k:"Waiting is idle time the worker could use.",f:"The 0.01 s and 1.99 s split is an example."},
{t:"Event loop",tag:"STEP 2",q:"Who picks up the other work?",h:"The event loop keeps a to-do list",b:`<p>An <b>event loop</b> is one worker with a list of tasks. It runs a task until that task has to wait, parks it, and starts the next one.</p><p>When an answer comes back, the parked task is put back in the ready list.</p>`,k:"One worker, many tasks, switching whenever one must wait."},
{t:"async and await",tag:"STEP 3",q:"How do we tell the loop where to switch?",h:"async def and await",b:`<p>Mark a function <b>async def</b> so it is allowed to pause. Write <b>await</b> in front of a slow call to say: pause here and let others run.</p><p>The code still reads top to bottom.</p>`,k:"await marks the exact place where a task may pause.",f:"Shown in Python syntax. JavaScript has async and await too, written slightly differently."},
{t:"Concurrent calls",tag:"STEP 4",q:"Can all three LLM calls wait together?",h:"Start all calls, then wait for all",b:`<p>Start the three calls together and wait for them as a group. While all three wait on the LLM, none blocks the others.</p><p>Total time is about 2 seconds, the longest single call, not 6.</p>`,k:"Concurrent waiting costs the longest wait, not the sum.",f:"Real providers limit how many calls you may send at once, so in practice you cap the number."},
{t:"Mistakes",tag:"STEP 5",q:"What breaks this?",h:"Three common mistakes",b:`<p>A normal blocking call inside async code freezes the whole loop. Forgetting <b>await</b> gives you a coroutine (Python) or promise (JavaScript) object instead of the answer.</p><p>Starting thousands of calls at once can hit the provider's rate limit, so cap how many run together.</p>`,k:"Never block the loop, never forget await, always cap concurrency."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to user 3?",h:"The waiting overlaps",b:`<p>With async and await, our three users share one worker. Their 2 second waits happen at the same time.</p><p>User 3 now waits about 2 seconds instead of 6.</p>`,k:"Async lets one worker serve many requests that are waiting.",f:"Numbers are the example values from step 1."}];
const LEARN=["Why waiting wastes a worker","Blocking vs non-blocking","What the event loop does","What async and await mean","How to run LLM calls together","Common async mistakes"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The loop parks the waiting task and runs another one",1,"Right. Waiting costs nothing while other tasks run."],["The loop stops until the answer arrives",0,"No. That would be blocking, which is what we avoid."],["The loop makes the LLM answer faster",0,"No. The LLM takes the same time; we just stop wasting our own time."]];
