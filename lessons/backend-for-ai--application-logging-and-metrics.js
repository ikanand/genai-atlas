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
const halo=k=>k.querySelectorAll("text").forEach(t=>{t.setAttribute("stroke","#fffaf3");t.setAttribute("stroke-width",5);t.setAttribute("paint-order","stroke")});
/* 0 */
let g=grp();panel(g,30,90,540,330,"The server's log","scroll-text");
const RAW=["14:02:01 request ok","14:02:01 request ok","14:02:02 error something went wrong","14:02:02 request ok","14:02:03 slow","14:02:03 request ok"];
K.a=RAW.map((s,i)=>rowc(g,46,138+i*34,508,30,s,{fs:12.5,fill:s.includes("error")?BADF:"#fbf5ea"}));
K.a.push(tk(g,46,364,"A user says: my summary failed around 14:02.",{fs:13,wt:700}),tk(g,46,386,"Which line is theirs? Nothing in the log says.",{fs:13,wt:700}));
/* 1 structured */
g=grp();panel(g,30,90,540,330,"Structured logs","braces");
const cl=kid(g);box(cl,46,140,224,170,{flat:true});txt(cl,58,164,"plain text",{fs:12,fill:MUTE,wt:600});["14:02:47 error:","summary failed for","user 481 after","3 tries"].forEach((s,i)=>txt(cl,58,192+i*22,s,{fs:12.5}));
const cr=kid(g);box(cr,288,140,266,170,{flat:true,fill:"#fbf5ea"});txt(cr,300,164,"one event, named fields",{fs:12,fill:MUTE,wt:600});[["time","14:02:47"],["level","error"],["event","job_failed"],["user_id","481"],["attempts","3"],["latency_ms","46210"]].forEach((r,i)=>{txt(cr,300,188+i*20,r[0],{fs:12,fill:MUTE});txt(cr,410,188+i*20,r[1],{fs:12.5,wt:700})});
K.s=[cl,cr,rowc(g,46,324,508,32,"Search: level = error and user_id = 481",{fs:12.5,fill:GOODF,icon:"search",ic:GOOD}),tk(g,46,384,"Never log secrets or private text; redact what you must keep.",{fs:12.5,wt:700}),tk(g,46,404,"The values shown are examples.",{fs:12,fill:MUTE})];
/* 2 levels */
g=grp();panel(g,30,90,540,330,"Log levels","layers");
const LV=[["DEBUG","details for developers; usually off in production","#e8e1d3"],["INFO","normal events: job_enqueued, job_done",BLUE],["WARNING","odd but handled: a retry after a timeout",AMBER],["ERROR","a request failed: someone should look",BADF]];
K.l=LV.map((r,i)=>{const k=kid(g),y=142+i*58;mk("rect",{x:46,y,width:508,height:48,rx:8,fill:r[2],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+30,r[0],{fs:14,wt:700});txt(k,160,y+30,r[1],{fs:12,wt:500});return k});
K.l.push(tk(g,46,386,"Production usually logs INFO and above, and alerts watch ERROR.",{fs:12.5,wt:700}),tk(g,46,406,"Turn on DEBUG briefly when you are chasing a problem.",{fs:12,fill:MUTE}));
/* 3 request id */
g=grp();panel(g,30,90,540,330,"Request ids","fingerprint");
txt(g,58,152,"time",{fs:11.5,fill:MUTE,wt:600});txt(g,140,152,"request id",{fs:11.5,fill:MUTE,wt:600});txt(g,250,152,"where",{fs:11.5,fill:MUTE,wt:600});txt(g,330,152,"event",{fs:11.5,fill:MUTE,wt:600});
const LG=[["14:02:01","r-8f3","api","request_received",1],["14:02:01","r-2a1","api","request_received",0],["14:02:01","r-8f3","queue","job_enqueued",1],["14:02:02","r-2a1","api","response_sent",0],["14:02:39","r-8f3","worker","provider_timeout",1],["14:02:47","r-8f3","worker","job_failed",1],["14:02:48","r-5c7","api","request_received",0]];
K.r=LG.map((r,i)=>{const k=kid(g),y=160+i*30;mk("rect",{x:46,y,width:508,height:26,rx:6,fill:r[4]?"#fde9d6":"#fbf5ea",stroke:r[4]?"#b4561c":"#d6ccbb","stroke-width":r[4]?1.8:1.2},k);txt(k,58,y+18,r[0],{fs:12});txt(k,140,y+18,r[1],{fs:12,wt:700});txt(k,250,y+18,r[2],{fs:12});txt(k,330,y+18,r[3],{fs:12,wt:r[4]?700:500});return k});
K.r.push(tk(g,46,392,"The id is made at the edge and passed to every service and job.",{fs:12.5,wt:700}),tk(g,46,410,"Filter by r-8f3 and one request's story appears.",{fs:12.5}));
/* 4 metrics */
g=grp();panel(g,30,90,540,330,"Metrics and alerts (example)","chart-line");
const CX=i=>80+i*46,CY=v=>318-v*7.5;const SER=[1,1,12,18,17,16,9,3,1,1];
txt(g,46,150,"error rate, % of requests per minute",{fs:12,fill:MUTE,wt:600});
mk("line",{x1:70,y1:318,x2:540,y2:318,stroke:"#c8bfae","stroke-width":1.5},g);
[0,2,4,6,8].forEach(i=>txt(g,CX(i),336,"14:0"+i,{fs:11,fill:MUTE,a:"middle"}));
mk("line",{x1:70,y1:CY(5),x2:540,y2:CY(5),stroke:BAD,"stroke-width":2,"stroke-dasharray":"6 5"},g);txt(g,540,CY(5)-6,"alert above 5%",{fs:11.5,fill:BAD,wt:700,a:"end"});
K.m=[];K.line=mk("path",{d:SER.map((v,i)=>(i?"L":"M")+CX(i)+" "+CY(v)).join(" "),fill:"none",stroke:"#b4561c","stroke-width":3.5,"stroke-linejoin":"round"},g);
const al=kid(g);mk("circle",{cx:CX(4),cy:CY(17),r:8,fill:BAD,stroke:"#fff","stroke-width":3},al);txt(al,CX(4)+16,CY(17)-12,"alert fires 14:04",{fs:12,wt:700,fill:BAD});halo(al);K.m.push(al);
K.m.push(tk(g,46,362,"Metrics are numbers over time: counters (requests, errors, tokens),",{fs:12,wt:600}),tk(g,46,380,"gauges (queue length) and latency, such as p95: 95% of requests",{fs:12,wt:600}),tk(g,46,398,"were faster than this. Rule: over 5% for 3 min alerts a person.",{fs:12,wt:600}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Finding the 14:02 failure","circle-check");
const SL=[["1","Metrics: errors jumped at 14:02, alert fired 14:04",BLUE],["2","Logs: search user_id=481 near 14:02, find id r-8f3",BLUE],["3","Logs: filter r-8f3. API ok, queued, then at 14:02:39 the model provider timed out, job failed at 14:02:47",AMBER],["4","Cause: a provider problem, not the user's file.",GOODF]];
K.z=SL.map((r,i)=>{const k=kid(g),y=142+i*62,h=i==2?64:50;const yy=y+(i>2?14:0);mk("rect",{x:46,y:yy,width:508,height:h,rx:8,fill:r[2],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,yy+h/2+5,r[0],{fs:16,wt:700});const words=r[1].split(" ");let lines=[],cur="";words.forEach(w=>{if((cur+" "+w).length>55){lines.push(cur);cur=w}else cur=cur?cur+" "+w:w});lines.push(cur);lines.forEach((l,j)=>txt(k,84,yy+h/2+5-(lines.length-1)*9+j*18,l,{fs:12.5,wt:i==3?700:500}));return k});
K.z.push(tk(g,46,408,"Metrics tell you something is wrong. Logs tell you what happened.",{fs:12.5,wt:700}));
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a,.3),
tl=>stage(tl,1,K.s,.5),
tl=>stage(tl,2,K.l,.45),
tl=>stage(tl,3,K.r,.25),
tl=>{stage(tl,4,K.m,.5);draw(tl,K.line,1.0,2.4)},
tl=>stage(tl,5,K.z,.55)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"A user says it failed at 14:02. Which line is theirs?",h:"Plain log lines do not tell stories",b:`<p>The server writes one line per event, many users at once. "something went wrong" does not say who, where or why.</p><p>And "slow" has no number, so you cannot compare today with yesterday.</p>`,k:"A log you cannot search is just noise.",f:"Log lines, times and ids in this lesson are made-up examples."},
{t:"Structured",tag:"STEP 1",q:"How do we make logs searchable?",h:"Write events with named fields",b:`<p>A <b>structured log</b> records each event with named fields, often as one line of JSON: time, level, event, user id, how many attempts, how long it took.</p><p>Now you can search for exactly the events you want.</p>`,k:"Fields beat sentences: you can filter, count and chart them.",f:"Redact secrets and private text before logging. A prompt may hold personal data."},
{t:"Levels",tag:"STEP 2",q:"How do we tell important lines from routine ones?",h:"Log levels sort by importance",b:`<p>Each event gets a <b>level</b>: DEBUG for developer detail, INFO for normal events, WARNING for odd things that recovered, ERROR for failures.</p><p>Production usually keeps INFO and above, so the log stays readable.</p>`,k:"Levels let you read the important part first.",f:"Level names are common across logging libraries but not identical everywhere."},
{t:"Request ids",tag:"STEP 3",q:"How do we follow one request across the system?",h:"One id on every line of a request",b:`<p>Generate a <b>request id</b> when the request arrives and add it to every log line, including the queue and the worker that handle it later.</p><p>Filter by that id and only that request's lines remain.</p>`,k:"A request id ties together everything one request did.",f:"Pass the id to jobs in the message or job record (covered in Background jobs)."},
{t:"Metrics",tag:"STEP 4",q:"How do we notice trouble before users tell us?",h:"Metrics show trends and trigger alerts",b:`<p>A <b>metric</b> is a number tracked over time, such as errors per minute or p95 latency, meaning the time that 95% of requests beat.</p><p>An <b>alert</b> is a rule on a metric: here, over 5% errors for 3 minutes alerts the on-call person.</p>`,k:"Logs explain one failure. Metrics show that failures are happening.",f:"The error rates and the rule are examples. Tune thresholds so alerts stay rare and real."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we find the failed request?",h:"From a spike to one request's story",b:`<p>The error-rate alert pointed at 14:02. A log search for the user found the request id, and filtering by it showed the provider timing out and the job failing.</p><p>The cause was not the user's file.</p>`,k:"Metrics say when, structured logs and request ids say what.",f:"The incident is an example, not a real event."}];
const LEARN=["Why plain logs fall short","Structured logs","Log levels","Request ids","Metrics and alerts","From alert to cause"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Search the logs by user, then follow the request id; metrics show the wider spike",1,"Right. Logs explain one request, metrics show the trend."],["Read the whole log from the top",0,"No. Without fields and an id that is slow and unreliable."],["Turn on DEBUG for everyone permanently",0,"No. That makes logs noisy and costly."]];
