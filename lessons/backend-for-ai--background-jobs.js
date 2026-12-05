const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const G=[],KIDS=[];
const grp=()=>{const g=mk("g",{},svg);G.push(g);return g};
const kid=g=>{const k=mk("g",{},g);KIDS.push(k);return k};
const rowc=(p,x,y,w,h,s,o={})=>{const g=kid(p);mk("rect",{x,y,width:w,height:h,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":1.4},g);txt(g,x+12,y+h/2+5,s,{fs:o.fs||13,wt:o.wt||600});if(o.icon)ic(g,o.icon,x+w-20,y+h/2,16,o.ic||TXT);return g};
const stage=(tl,i,kids=[],gap=.4)=>{out(tl,G.filter((_,j)=>j!==i),0,.35);tl.to(G[i],{autoAlpha:1,duration:.4},.35);kids.forEach((k,j)=>inn(tl,k,.9+j*gap))};
const tk=(p,x,y,s,o)=>{const k=kid(p);txt(k,x,y,s,o);return k};
const BADF="#f6d9d4",GOODF="#cfe5b4";
let K={};
function buildWorld(){resetWorld();G.length=0;KIDS.length=0;K={};
const bx=(p,x,y,w,h,s,o={})=>{const k=kid(p);box(k,x,y,w,h,{flat:true,fill:o.fill});if(o.icon)ic(k,o.icon,x+w/2,y+22,20,TXT);txt(k,x+w/2,y+h-(o.icon?12:h/2-5),s,{fs:o.fs||12.5,wt:700,a:"middle"});return k};
const TX=t=>150+t*3.6;
const halo=k=>k.querySelectorAll("text").forEach(t=>{t.setAttribute("stroke","#fffaf3");t.setAttribute("stroke-width",5);t.setAttribute("paint-order","stroke")});
/* 0 problem */
let g=grp();panel(g,30,90,540,330,"One slow request","file-text");
K.a=[rowc(g,46,140,508,40,"User uploads a 200 page PDF to be summarised",{fs:12.5}),rowc(g,46,192,508,40,"The server reads, embeds and summarises: about 90 s",{fs:12.5}),rowc(g,46,244,508,40,"The proxy gives up after 30 s: the user sees an error",{fs:12.5,fill:BADF,icon:"x",ic:BAD}),tk(g,46,326,"Meanwhile the web server is tied up on one user.",{fs:13,wt:700}),tk(g,46,352,"Times are examples. The work and the request are the problem.",{fs:12.5,fill:MUTE})];
/* 1 inline vs background */
g=grp();panel(g,30,90,540,330,"Inline vs in the background","timer");
[0,30,60,90].forEach(t=>txt(g,TX(t),372,t+" s",{fs:11.5,fill:MUTE,a:"middle"}));mk("line",{x1:TX(0),y1:356,x2:TX(100),y2:356,stroke:"#c8bfae","stroke-width":1.5},g);
const tm=kid(g);mk("line",{x1:TX(30),y1:150,x2:TX(30),y2:356,stroke:BAD,"stroke-width":2.4,"stroke-dasharray":"6 5"},tm);txt(tm,TX(30)+6,166,"30 s limit",{fs:12,wt:700,fill:BAD});
txt(g,46,214,"Inline",{fs:13,wt:700});txt(g,46,300,"Background",{fs:13,wt:700});
K.i=[tm];const ib=kid(g);K.ibar=[mk("rect",{x:TX(0),y:200,width:0,height:26,rx:6,fill:"#e0b052"},ib),90*3.6];txt(ib,TX(0),246,"request waits for the whole job: times out",{fs:12,fill:BAD,wt:700});K.i.push(ib);halo(ib);
const bb=kid(g);mk("rect",{x:TX(0),y:286,width:7,height:26,rx:3,fill:GOOD},bb);K.bbar=[mk("rect",{x:TX(0)+9,y:286,width:0,height:26,rx:6,fill:"#7aa6e0"},bb),90*3.6-9];txt(bb,TX(0),332,"returns in 0.2 s with a job id; a worker does the rest",{fs:12,fill:GOOD,wt:700});K.i.push(bb);halo(bb);
/* 2 workers */
g=grp();panel(g,30,90,540,330,"API, queue and workers","cpu");
K.w=[bx(g,46,160,110,70,"API server",{icon:"server"}),bx(g,198,160,100,70,"Queue",{icon:"inbox"})];
const wk=[0,1].map(i=>bx(g,336,146+i*52,104,44,"Worker "+(i+1),{fs:12}));K.w.push(...wk);
K.w.push(bx(g,480,160,74,70,"Store",{icon:"database"}));
const ar=kid(g);arrow(ar,158,195,196,195);arrow(ar,300,195,334,168,{sw:1.8});arrow(ar,300,195,334,220,{sw:1.8});arrow(ar,442,168,478,186,{sw:1.4});arrow(ar,442,220,478,204,{sw:1.4});K.w.push(ar);
K.w.push(tk(g,46,290,"1. The API checks the request and adds a job to the queue.",{fs:12.5}),tk(g,46,312,"2. A worker, a separate process, takes the job and runs it.",{fs:12.5}),tk(g,46,334,"3. The worker saves the result in a store.",{fs:12.5}),tk(g,46,366,"Workers scale on their own, apart from the web servers.",{fs:12.5,wt:700}));
/* 3 status */
g=grp();panel(g,30,90,540,330,"Job status","activity");
const stt=[["queued",46,150,AMBER],["running",206,150,BLUE],["done",366,150,GOODF],["failed",206,236,BADF]];
K.st=stt.map(s=>bx(g,s[1],s[2],110,48,s[0],{fill:s[3],fs:14}));
const a3=kid(g);arrow(a3,158,174,204,174);arrow(a3,318,174,364,174);arrow(a3,261,200,261,234,{stroke:BAD});K.st.push(a3);
K.st.push(tk(g,380,262,"error saved",{fs:12,fill:BAD,wt:700}));
const polls=[["poll 1","queued"],["poll 2","running"],["poll 3","done + result"]];
K.po=polls.map((r,i)=>{const k=kid(g),x=46+i*176;mk("rect",{x,y:318,width:160,height:50,rx:8,fill:"#fbf5ea",stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,x+10,340,r[0],{fs:12,fill:MUTE});txt(k,x+10,358,r[1],{fs:13,wt:700});return k});
K.st.push(...K.po,tk(g,46,300,"The client asks GET /jobs/42 every few seconds (polling):",{fs:12,fill:MUTE,wt:600}),tk(g,46,394,"Or the server calls back when finished.",{fs:12,fill:MUTE}));
/* 4 retries */
g=grp();panel(g,30,90,540,330,"Retries and failure","rotate-ccw");
const seq=[["try 1",BADF,BAD,"x",90],["wait 1 s",null,null,null,70],["try 2",BADF,BAD,"x",90],["wait 2 s",null,null,null,70],["try 3",GOODF,GOOD,"check",90]];let cx=46;
K.r=seq.map(r=>{const k=kid(g),x=cx;cx+=r[4]+10;if(r[1]){mk("rect",{x,y:150,width:r[4],height:40,rx:8,fill:r[1],stroke:r[2],"stroke-width":1.6},k);txt(k,x+8,175,r[0],{fs:12.5,wt:700});ic(k,r[3],x+r[4]-16,170,14,r[2])}else{txt(k,x+r[4]/2,175,r[0],{fs:12,fill:MUTE,wt:600,a:"middle"})}return k});
K.r.push(tk(g,46,214,"The model provider was briefly overloaded. The waits grow each time.",{fs:12,fill:MUTE}));
K.r.push(rowc(g,46,236,508,40,"Temporary error: retry, with growing waits",{fill:GOODF,fs:12.5}),rowc(g,46,282,508,40,"Permanent error, such as a corrupt file: fail at once",{fill:BADF,fs:12.5}),rowc(g,46,328,508,40,"Still failing after the limit: mark failed, save the error",{fill:AMBER,fs:12.5}),tk(g,46,394,"Add a little randomness to waits so many jobs do not retry together.",{fs:12,fill:MUTE}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same upload (example)","circle-check");
const TL=[["0 s","POST /documents: 202 Accepted, job id 42 (0.2 s)",GOODF],["5 s","GET /jobs/42: running",BLUE],["60 s","GET /jobs/42: running",BLUE],["92 s","GET /jobs/42: done, summary ready",GOODF]];
K.z=TL.map((r,i)=>{const k=kid(g),y=146+i*52;mk("rect",{x:46,y,width:508,height:42,rx:8,fill:r[2],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+26,r[0],{fs:13,wt:700});txt(k,120,y+26,r[1],{fs:12.5});return k});
K.z.push(tk(g,46,372,"No timeout, no tied-up server, and a retry if the provider fails.",{fs:12.5,wt:700}),tk(g,46,394,"Times are examples, not measurements.",{fs:12,fill:MUTE}));
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a,.45),
tl=>{stage(tl,1,K.i,.3);tl.fromTo(K.ibar[0],{attr:{width:0}},{attr:{width:K.ibar[1]},duration:1.2,ease:"none"},1.0);tl.fromTo(K.bbar[0],{attr:{width:0}},{attr:{width:K.bbar[1]},duration:1.6,ease:"none"},2.8)},
tl=>stage(tl,2,K.w,.3),
tl=>stage(tl,3,K.st,.3),
tl=>stage(tl,4,K.r,.4),
tl=>stage(tl,5,K.z,.5)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the work takes longer than a request can wait?",h:"Slow work does not fit inside a request",b:`<p>A user uploads a 200 page PDF. Reading, embedding and summarising it takes about 90 seconds.</p><p>Proxies and browsers give up on a waiting request after a limit, such as 30 seconds, and the web server is busy the whole time.</p>`,k:"Do not make a user's request wait for slow work.",f:"All times and limits are examples. Real limits depend on your setup."},
{t:"Not inline",tag:"STEP 1",q:"How can the user get an answer sooner?",h:"Return at once, finish later",b:`<p>Instead of doing the work <b>inline</b>, inside the request, the API just records a <b>job</b> and returns straight away with a job id. HTTP has a status for this: 202 Accepted.</p><p>The slow part carries on outside the request.</p>`,k:"A background job decouples the answer to the request from the work.",f:"202 means the request was accepted but not finished."},
{t:"Workers",tag:"STEP 2",q:"Who does the work, then?",h:"Workers take jobs from the queue",b:`<p>A <b>worker</b> is a separate process that takes jobs from the queue (covered in Message queues), runs them and saves the result.</p><p>You can add workers without touching the web servers.</p>`,k:"Web servers answer requests. Workers do the slow work.",f:"Workers can be threads, processes or containers, depending on your platform."},
{t:"Status",tag:"STEP 3",q:"How does the user find out it is done?",h:"A job has a status and a result",b:`<p>Store each job's state: queued, running, then done or failed. Failed jobs keep their error.</p><p>The client asks for the status every few seconds, which is called <b>polling</b>, and gets the result when the job is done.</p>`,k:"A job record is the link between the user and the work.",f:"Some systems push a callback instead of making the client poll."},
{t:"Retries",tag:"STEP 4",q:"What if the job fails halfway?",h:"Retry the temporary, stop the permanent",b:`<p>If the model provider is briefly overloaded, retry after a wait that grows each time. A corrupt file will never work, so fail it at once.</p><p>After a set number of tries, mark the job failed and keep the error.</p>`,k:"Retry temporary errors with growing waits. Fail permanent ones fast.",f:"Retried jobs can run twice, so they must be safe to repeat (covered in Idempotency keys)."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does the user see now?",h:"A fast answer, then a finished job",b:`<p>The upload returns in 0.2 seconds with a job id. The status shows running for about 90 seconds and then done with the summary.</p><p>No timeout, and a short provider outage costs only a retry.</p>`,k:"Queue the slow work, track its status, retry sensibly.",f:"The timeline is an example, not a measurement."}];
const LEARN=["Why slow work breaks a request","Returning a job id at once","What workers do","Tracking job status","Retrying and failing","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Retry with growing waits, because the failure is temporary",1,"Right. A corrupt file will not get better, so that one fails at once."],["Never retry, so the job always fails",0,"No. Temporary errors often succeed on a later try."],["Retry instantly in a tight loop",0,"No. Waits give the provider time to recover."]];
