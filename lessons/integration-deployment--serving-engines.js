const OKB="#cfe5b4",REDB="#fde9d6",AMS="#b4561c",AMT="#7a3410",GT="#2c4a17";
let A=[];
const R=g=>{A.push(g);return g};
const P=(g,x,y)=>{S(g,{x,y});g._y=y;return R(g)};
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,{fs:12.5,fill:MUTE,a:"middle",...o}));
const sh=(tl,g,at)=>tl.fromTo(g,{autoAlpha:0,y:(g._y||0)+12},{autoAlpha:1,y:g._y||0,duration:.5,ease:"power2.out"},at);
const okp=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:OKB,stroke:GOOD,tc:GT,ic:GOOD}),x,y);
const bad=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic||"x",fill:REDB,stroke:BAD,tc:BAD,ic:BAD}),x,y);
const amb=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:AMBER,stroke:AMS,tc:AMT,ic:AMT}),x,y);
const blu=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:BLUE,stroke:EDGE}),x,y);
const pap=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic}),x,y);
const drk=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:DARK,stroke:EDGE,tc:PAPER,ic:PAPER}),x,y);
const ARW=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const PN=(x,y,w,h,t,ic,o)=>R(panel(svg,x,y,w,h,t,ic,o));
const BX=(x,y,w,h,o)=>R(box(svg,x,y,w,h,o));
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke,"stroke-width":o.sw},p);
const run=(tl,prev,items,t0=.6,gap=.55)=>{out(tl,prev,0);items.forEach((g,i)=>sh(tl,g,t0+i*gap))};
/* Running example: we have an open model's weights file and three users. Seconds are examples. */
const tlbars=(title,ic,rows,fills)=>{const p=PN(40,90,520,rows.length*55+100,title,ic);const bars=rows.map((r,i)=>{const g=mk("g",{});svg.appendChild(g);const y=150+i*55;txt(g,58,y+15,r[0],{fs:13.5,wt:700});RC(g,130,y,400,22,"#efe6d8");g.f=RC(g,130+400*r[1]/12,y,0,22,fills[i],{stroke:EDGE,sw:1.4});g.f.setAttribute("x",130+400*r[1]/12);g.s=r[1];g.e=r[2];return R(g)});const ax=mk("g",{});svg.appendChild(ax);R(ax);const yb=150+rows.length*55+8;txt(ax,130,yb+8,"0 s",{fs:12,fill:MUTE});txt(ax,530,yb+8,"12 s",{fs:12,fill:MUTE,a:"end"});return {p,bars,ax}};
function buildWorld(){resetWorld();A=[];W.s=[];
const t0=tlbars("One request at a time (example seconds)","timer",[["User A",0,4],["User B",4,8],["User C",8,12]],["#9bb8e8","#e0b052","#cfe5b4"]);W.t0=t0;
W.s[0]=[t0.p,...t0.bars,t0.ax,bad("User C waits 8 s before anything starts",300,390,"clock"),T(300,440,"A plain script loads the weights and serves one request at a time.",{wt:600}),T(300,463,"The GPU, the chip that does the maths, is busy but not shared.")];
const stk=[pap("App",300,98,"app-window",14),BX(150,130,300,60,{fill:BLUE}),BX(150,215,300,125,{fill:OKB}),BX(150,365,300,60,{fill:DARK})];
const sg=mk("g",{});svg.appendChild(sg);R(sg);
txt(sg,300,157,"API server",{fs:14,wt:700,a:"middle"});txt(sg,300,177,"speaks HTTP, like a hosted API",{fs:12,a:"middle"});
txt(sg,300,243,"Engine",{fs:14,wt:700,a:"middle"});["queues and batches requests","manages GPU memory","generates the tokens"].forEach((l,i)=>txt(sg,300,271+i*24,l,{fs:12.5,a:"middle"}));
txt(sg,300,392,"GPU + model weights",{fs:14,wt:700,a:"middle",fill:PAPER});txt(sg,300,412,"loaded once, shared by all",{fs:12,a:"middle",fill:"#e8dfd2"});
W.stack=[...stk,sg,ARW(300,113,300,128),ARW(300,192,300,213),ARW(300,342,300,363)];
W.s[1]=[...W.stack,T(300,465,"A serving engine is software that hosts a model and serves many requests.",{wt:600}),T(300,488,"Batching and GPU memory tricks are covered in Inference optimization.")];
const t2=tlbars("vLLM: requests run together (example seconds)","timer",[["User A",0,5],["User B",.5,6],["User C",1,7]],["#9bb8e8","#e0b052","#cfe5b4"]);W.t2=t2;
W.s[2]=[t2.p,...t2.bars,t2.ax,okp("continuous batching: new requests join at once",300,375,"layers",12.5),okp("PagedAttention: GPU memory used in small pages",300,415,"grid-3x3",12.5),okp("OpenAI-compatible API: change the base URL",300,455,"plug",12.5),T(300,505,"vLLM is an open-source engine built for many users on GPUs.",{wt:600}),T(300,528,"All three finish by 7 s, not 12 s. Each is a bit slower alone.")];
W.s[3]=[drk("shared start: the instructions",300,130,"file-text",14),T(300,98,"computed once, kept in a tree",{fs:12.5,fill:TXT,wt:700}),ARW(240,150,130,215),ARW(300,150,300,215),ARW(360,150,470,215),amb("question 1",120,240,null,13),amb("question 2",300,240,null,13),amb("question 3",480,240,null,13),T(300,290,"only the new part is computed per request",{fs:12.5,fill:TXT,wt:700}),okp("reuse the shared start instead of recomputing",300,350,"recycle",13),T(300,405,"SGLang is an engine and language for programs with many model calls.",{wt:600}),T(300,428,"It keeps prefixes in a radix tree (RadixAttention) to reuse them."),T(300,451,"Same idea as a prefix cache, now inside the engine.")];
const c1=PN(30,90,255,250,"TGI","server"),c2=PN(315,90,255,250,"Ollama","laptop");
const cg=mk("g",{});svg.appendChild(cg);R(cg);
["Hugging Face's inference","server for hosting models.","Gives a production-style","API with batching.","Check the project's current","status before choosing it."].forEach((l,i)=>txt(cg,46,150+i*26,l,{fs:12.5,wt:i==0||i==1?700:500,fill:i>3?MUTE:TXT}));
RC(cg,332,140,222,40,DARK,{rx:8});txt(cg,343,165,"$ ollama run <model>",{fs:12.5,fill:PAPER,wt:600});
["Downloads and runs a model","on a laptop in one command.","Great for trying models,","not built for many users."].forEach((l,i)=>txt(cg,332,212+i*26,l,{fs:12.5,wt:i<2?700:500,fill:i<2?TXT:MUTE}));
W.s[4]=[c1,c2,cg,T(300,385,"Both are real options, for different jobs.",{wt:600}),T(300,408,"One serves a team from a server; the other helps one person try things.")];
const tp=PN(30,80,540,230,"Which engine? A rule of thumb","compass");const tg=mk("g",{});svg.appendChild(tg);R(tg);
[["many users on GPU servers","vLLM or SGLang"],["many calls with a shared start","SGLang"],["try a model on my laptop","Ollama"],["already on the Hugging Face stack","TGI (check status)"]].forEach((r,i)=>{const y=145+i*42;RC(tg,42,y-22,516,36,i%2?PAPER:"#f3ebdd",{rx:6});txt(tg,54,y+3,r[0],{fs:13.5,wt:600});txt(tg,546,y+3,r[1],{fs:13.5,wt:700,a:"end",fill:"#1d4ed8"})});
W.s[5]=[tp,tg,T(300,350,"This is a rule of thumb, not a ranking.",{wt:600}),T(300,373,"Support for a given model differs by engine and by version."),T(300,396,"Benchmark on your own model and your own traffic.")];
W.s[6]=[...W.stack,okp("3 users served together",300,470,"users",14),T(300,515,"Weights loaded once, requests batched, one API in front.",{wt:600})];
hid(A)}
const STEPS=[
tl=>{W.s[0].slice(0,1).forEach(g=>sh(tl,g,.3));W.t0.bars.forEach((b,i)=>{tl.to(b,{autoAlpha:1,duration:.3},.5);tl.to(b.f,{attr:{width:400*(b.e-b.s)/12},duration:1.0,ease:"none"},1+i*1.1)});[W.t0.ax].forEach(g=>sh(tl,g,.6));[5,6,7].forEach((k,j)=>sh(tl,W.s[0][k],4.8+j*.5))},
tl=>{out(tl,W.s[0],0);W.s[1].forEach((g,i)=>sh(tl,g,.5+i*.2))},
tl=>{out(tl,W.s[1],0);sh(tl,W.t2.p,.4);sh(tl,W.t2.ax,.4);W.t2.bars.forEach((b,i)=>{tl.to(b,{autoAlpha:1,duration:.3},.6);const w=400*(b.e-b.s)/12;tl.fromTo(b.f,{attr:{x:130+400*b.s/12,width:0}},{attr:{x:130+400*b.s/12,width:w},duration:1.6,ease:"none"},1+i*.1)});[5,6,7,8,9].forEach((k,j)=>sh(tl,W.s[2][k],3+j*.5))},
tl=>run(tl,W.s[2],W.s[3],.5,.45),
tl=>run(tl,W.s[3],W.s[4],.6,.5),
tl=>run(tl,W.s[4],W.s[5],.6,.5),
tl=>{out(tl,W.s[5],0);W.s[6].forEach((g,i)=>sh(tl,g,.5+i*.12))}];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"We have a model's weights file. Why not just load it in a script?",h:"A plain script serves one request at a time",b:`<p>We downloaded an open model and want three users to use it. A simple script loads the model and answers one request, then the next.</p><p>User C waits 8 seconds before anything even starts.</p>`,k:"Loading a model is not the same as serving it to many people.",f:"Seconds are example numbers, not measurements."},
{t:"Engine",tag:"STEP 1",q:"What do we put around the model?",h:"A serving engine",b:`<p>A <b>serving engine</b> is software that hosts a model and serves many requests. It exposes an HTTP API, queues and batches requests, manages GPU memory and generates the tokens.</p><p>The weights are loaded once and shared by everyone.</p>`,k:"The engine sits between the API and the GPU and keeps the GPU busy.",f:"Batching and GPU memory tricks are covered in the Inference optimization chapter."},
{t:"vLLM",tag:"STEP 2",q:"What does a popular engine do about the waiting?",h:"vLLM: run requests together",b:`<p><b>vLLM</b> is an open-source engine for many users on GPUs. It lets new requests join the running batch at once and stores memory for the model's working data in small pages.</p><p>It offers an OpenAI-compatible API, so apps often only change the base URL.</p>`,k:"Requests share the GPU instead of lining up.",f:"Bars are example numbers. Each user may be a little slower alone, but all finish sooner."},
{t:"SGLang",tag:"STEP 3",q:"What if many requests start with the same text?",h:"SGLang: reuse shared starts",b:`<p><b>SGLang</b> is an engine and language for programs that make many model calls. It keeps prompt starts in a tree, so a shared start such as the instructions is computed once.</p><p>Only each new question needs fresh work.</p>`,k:"Shared prefixes are computed once and reused."},
{t:"TGI and Ollama",tag:"STEP 4",q:"Are there other options?",h:"TGI for servers, Ollama for laptops",b:`<p><b>TGI</b> (Text Generation Inference) is Hugging Face's server for hosting models. <b>Ollama</b> downloads and runs models on a laptop with one command.</p><p>Ollama suits one person trying things, not a team with many users. Hugging Face now lists TGI as in maintenance mode (small fixes only), so for a new project compare it with vLLM or SGLang first.</p>`,k:"Pick by job: serve a team, or try a model locally.",f:"Open-source projects change quickly. Check each project's page for its current status and supported models."},
{t:"Choosing",tag:"STEP 5",q:"How do I choose?",h:"Match the engine to the need",b:`<p>Many users on GPU servers point to vLLM or SGLang. Many calls with a shared start favour SGLang. A laptop trial points to Ollama.</p><p>Always benchmark on your own model and traffic.</p>`,k:"There is no single best engine; measure on your workload."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our three users?",h:"They are served together",b:`<p>The weights are loaded once. The engine batches the three requests, and an API in front lets any app call it.</p><p>User C no longer waits for A and B to finish.</p>`,k:"A serving engine turns a model file into a shared service."}];
const LEARN=["Why a plain script serves badly","What a serving engine does","How vLLM shares the GPU","How SGLang reuses shared starts","What TGI and Ollama are for","How to choose an engine"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Software that hosts a model and serves many requests efficiently",1,"Right. It adds an API, batching and memory management."],["A database for model weights",0,"No. Weights are loaded into the GPU by the engine."],["A tool that trains new models",0,"No. Serving engines run models; they do not train them."]];
