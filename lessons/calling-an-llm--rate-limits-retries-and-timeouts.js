/* Running example: an app sends 6 requests at once. Limits, waits and times are examples. */
const OKB="#cfe5b4";
function reqPill(i,y){const g=pill(svg,"R"+(i+1),{fs:14,fill:"#fde68a",stroke:EDGE});S(g,{x:90,y});return g}
function buildWorld(){resetWorld();
/* step 0: burst */
W.ap=mk("g",{},svg);box(W.ap,230,90,140,330);txt(W.ap,300,124,"API",{fs:17,wt:700,a:"middle"});txt(W.ap,300,150,"limit",{fs:12.5,fill:MUTE,a:"middle"});txt(W.ap,300,170,"3 per second",{fs:13,wt:700,a:"middle"});
W.rq=[0,1,2,3,4,5].map(i=>reqPill(i,140+i*50));
W.ra=[0,1,2,3,4,5].map(i=>arrow(svg,125,140+i*50,226,140+i*50));
W.rs=[0,1,2,3,4,5].map(i=>{const ok=i<3;const g=pill(svg,ok?"200 OK":"429",{fs:14,icon:ok?"check":"x",fill:ok?OKB:"#fde9d6",stroke:ok?GOOD:BAD,tc:ok?"#2c4a17":BAD,ic:ok?GOOD:BAD});S(g,{x:480,y:140+i*50});return g});
W.n0a=txt(svg,300,462,"Six requests at the same moment: the API rejects the extra ones.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n0b=txt(svg,300,488,"Example limit: 3 requests per second. Real limits are per minute",{fs:12.5,fill:MUTE,a:"middle"});
W.n0c=txt(svg,300,508,"or per day, counted in requests and in tokens.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 1: 429 */
W.h4=mk("g",{},svg);box(W.h4,60,90,480,106);txt(W.h4,84,128,"HTTP 429 Too Many Requests",{fs:17,wt:700,fill:BAD});txt(W.h4,84,158,"Retry-After: 2",{fs:15,wt:600});txt(W.h4,84,181,"wait 2 seconds before trying again (if the server says so)",{fs:12,fill:MUTE});
W.tp=panel(svg,40,218,520,222,"Retry or not?","list-checks");
const TR=[["429","Too many requests",1],["500, 503","Server trouble",1],["400","Bad request",0],["401","Wrong or missing key",0]];
W.tr=TR.map((r,i)=>{const y=290+i*40;const g=mk("g",{},W.tp);txt(g,60,y+5,r[0],{fs:14,wt:700});txt(g,150,y+5,r[1],{fs:14});const p=pill(g,r[2]?"retry":"do not retry",{fs:13,fill:r[2]?OKB:"#fde9d6",stroke:r[2]?GOOD:BAD,tc:r[2]?"#2c4a17":BAD});S(p,{x:470,y});return g});
W.n1a=txt(svg,300,476,"Retry only errors that can go away on their own.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n1b=txt(svg,300,500,"The same request will never fix a 400 or a 401.",{fs:12.5,fill:MUTE,a:"middle"});
W.n1c=txt(svg,300,522,"Not every provider sends a Retry-After header.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 2: backoff */
W.bp=panel(svg,40,100,520,230,"Wait before each retry (example)","timer");
W.bo=[1,2,4,8].map((v,i)=>{const y=172+i*42;txt(W.bp,58,y+5,"retry "+(i+1),{fs:14,wt:700});mk("rect",{x:150,y:y-9,width:300,height:18,rx:5,fill:"#e8dfd2"},W.bp);const f=mk("rect",{x:150,y:y-9,width:0,height:18,rx:5,fill:"#1d4ed8"},W.bp);const t=txt(W.bp,540,y+5,"0 s",{fs:14,wt:700,a:"end"});return{f,t,v}});
W.bq=pill(svg,"the wait doubles after every failure",{fs:14,icon:"repeat",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.bq,{x:300,y:375});
W.n2a=txt(svg,300,420,"Retrying at once adds load to a service that is already too busy.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2b=txt(svg,300,443,"Also set a cap: a maximum number of tries and a longest wait.",{fs:12.5,fill:MUTE,a:"middle"});
W.n2c=txt(svg,300,466,"1, 2, 4, 8 seconds is a common starting point, not a rule.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 3: jitter */
const JA=[300,300,300,300,300,300,300,300],JB=[190,225,255,285,315,350,390,430];
W.ja=panel(svg,40,100,520,165,"Without jitter: 8 clients","users");
W.jb=panel(svg,40,290,520,165,"With jitter: 8 clients","users");
W.jd=[];
JA.forEach((x,k)=>{W.jd.push(mk("circle",{cx:x,cy:228-k*11,r:5,fill:BAD,stroke:"#fff","stroke-width":1.5},svg))});
JB.forEach((x,k)=>{W.jd.push(mk("circle",{cx:x,cy:418,r:5,fill:GOOD,stroke:"#fff","stroke-width":1.5},svg))});
W.ax=mk("g",{},svg);[240,430].forEach(y=>mk("line",{x1:70,y1:y,x2:530,y2:y,stroke:EDGE,"stroke-width":1.5},W.ax));[240,430].forEach(y=>{mk("line",{x1:300,y1:y-5,x2:300,y2:y+5,stroke:EDGE,"stroke-width":1.5},W.ax);txt(W.ax,300+8,y+16,"1 s",{fs:11.5,fill:MUTE})});
W.jl1=txt(svg,300,260,"all 8 retry at exactly the same moment",{fs:12.5,fill:BAD,a:"middle",wt:600});
W.jl2=txt(svg,300,450,"each adds a random extra wait, so retries spread out",{fs:12.5,fill:"#2c4a17",a:"middle",wt:600});
W.n3a=txt(svg,300,490,"Jitter: a small random amount added to each wait.",{fs:13,fill:MUTE,a:"middle",wt:600});
W.n3b=txt(svg,300,514,"Without it, clients that failed together retry together.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: timeout */
W.tmp=panel(svg,40,100,520,225,"One request, two outcomes","timer");
txt(W.tmp,60,168,"Normal: answer after 6 s",{fs:13.5,wt:700});mk("rect",{x:60,y:180,width:480,height:22,rx:6,fill:"#e8dfd2"},W.tmp);W.tf1=mk("rect",{x:60,y:180,width:0,height:22,rx:6,fill:"#3f7a22"},W.tmp);
txt(W.tmp,60,248,"Hung: no answer at all",{fs:13.5,wt:700});mk("rect",{x:60,y:262,width:480,height:22,rx:6,fill:"#e8dfd2"},W.tmp);W.tf2=mk("rect",{x:60,y:262,width:0,height:22,rx:6,fill:BAD},W.tmp);
W.to=pill(svg,"timeout: give up at 30 s",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.to,{x:420,y:242});
txt(W.tmp,60,312,"Bar length: 30 seconds in total (example).",{fs:12,fill:MUTE});
W.tq=pill(svg,"then: retry with backoff, or fall back",{fs:14,icon:"refresh-cw",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.tq,{x:300,y:372});
W.n4a=txt(svg,300,418,"Without a timeout a hung call blocks the user and your worker.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4b=txt(svg,300,441,"Set it longer than your slowest normal answer.",{fs:12.5,fill:MUTE,a:"middle"});
W.n4c=txt(svg,300,464,"The first request may still be running, so a retry can cost twice.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: queue */
W.qp=panel(svg,30,100,130,300,"Queue","layers");
W.qr=[0,1,2,3,4,5].map(i=>{const g=pill(svg,"R"+(i+1),{fs:13,fill:"#fde68a",stroke:EDGE});S(g,{x:95,y:170+i*38});return g});
W.lim=pill(svg,"3 per second",{fs:13,icon:"gauge",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.lim,{x:277,y:250});
W.qa1=arrow(svg,162,250,206,250);W.qa2=arrow(svg,348,250,388,250);
W.sp=panel(svg,392,100,180,300,"API receives","server");
W.sl=mk("g",{},svg);txt(W.sl,410,170,"second 1",{fs:12.5,fill:MUTE,wt:600});txt(W.sl,410,282,"second 2",{fs:12.5,fill:MUTE,wt:600});
W.slot=i=>({x:[432,482,532][i%3],y:i<3?208:320});
W.qok=pill(svg,"all 6 accepted, none rejected",{fs:13.5,icon:"check",fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.qok,{x:300,y:445});
W.n5a=txt(svg,300,488,"The queue holds extra requests and releases them at the allowed pace.",{fs:12.5,fill:MUTE,a:"middle"});
W.n5b=txt(svg,300,511,"Many servers must share one limit: covered in AI gateway.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 6: fallback */
W.f1=pill(svg,"Primary model: 3 tries failed",{fs:15,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.f1,{x:300,y:105});
W.f2=pill(svg,"Backup model or provider",{fs:15,icon:"brain",fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.f2,{x:300,y:215});
W.f3=pill(svg,"Still failing: show a clear message",{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.f3,{x:300,y:325});
W.fa1=arrow(svg,300,130,300,190);W.fa2=arrow(svg,300,240,300,300);
W.fl1=txt(svg,318,165,"switch",{fs:12.5,fill:MUTE});W.fl2=txt(svg,318,275,"if that fails too",{fs:12.5,fill:MUTE});
W.n6a=txt(svg,300,392,"A backup may answer a little differently: test it first.",{fs:12.5,fill:MUTE,a:"middle"});
W.n6b=txt(svg,300,415,"Full routing and fallbacks: covered in Model routing and fallbacks.",{fs:12.5,fill:MUTE,a:"middle"});
W.n6c=pill(svg,"the user still gets an answer or a clear message",{fs:13.5,icon:"circle-check",fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.n6c,{x:300,y:470});
/* step 7: recap */
W.rp=panel(svg,40,90,520,260,"Story of request R4 (example numbers)","history");
const RS=[["0.0 s","send: 429, too many requests",BAD],["wait 1.2 s","1 s plus a random extra",MUTE],["1.2 s","retry: 429 again",BAD],["wait 2.3 s","2 s plus a random extra",MUTE],["3.5 s","retry: 200 OK, answer received","#3f7a22"]];
W.rw=RS.map((r,i)=>{const y=156+i*40;const g=mk("g",{},W.rp);txt(g,60,y+5,r[0],{fs:14,wt:700,fill:r[2]});txt(g,190,y+5,r[1],{fs:14,wt:r[2]==MUTE?500:700,fill:r[2]==MUTE?TXT:r[2]});return g});
const GU=[["Timeout","gives up on a hung call"],["Queue","stays under the limit"],["Fallback","another model if all fails"]];
W.gu=GU.map((r,i)=>{const g=mk("g",{},svg);box(g,40+i*180,380,160,76,{flat:1});txt(g,120+i*180,410,r[0],{fs:14.5,wt:700,a:"middle"});txt(g,120+i*180,432,r[1],{fs:11.5,fill:MUTE,a:"middle"});return g});
W.rf=pill(svg,"slow down, wait longer, spread out, stay safe",{fs:13.5,icon:"sparkles",fill:OKB,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rf,{x:300,y:510});
hid(W.ap,...W.rq,...W.ra,...W.rs,W.n0a,W.n0b,W.n0c,W.h4,W.tp,W.n1a,W.n1b,W.n1c,W.bp,W.bq,W.n2a,W.n2b,W.n2c,W.ja,W.jb,...W.jd,W.ax,W.jl1,W.jl2,W.n3a,W.n3b,W.tmp,W.to,W.tq,W.n4a,W.n4b,W.n4c,W.qp,...W.qr,W.lim,W.qa1,W.qa2,W.sp,W.sl,W.qok,W.n5a,W.n5b,W.f1,W.f2,W.f3,W.fa1,W.fa2,W.fl1,W.fl2,W.n6a,W.n6b,W.n6c,W.rp,...W.gu,W.rf);
}
const STEPS=[
tl=>{W.rq.forEach((g,i)=>inn(tl,g,.3+i*.1,{x:90,y0:140+i*50}));tl.to(W.ap,{autoAlpha:1,duration:.5},.4);W.ra.forEach((a,i)=>draw(tl,a,1.2,.6));
W.rs.forEach((g,i)=>inn(tl,g,2.4+i*.35,{x:480,y0:140+i*50}));inn(tl,W.n0a,5.0);inn(tl,W.n0b,5.6);inn(tl,W.n0c,5.9)},
tl=>{out(tl,[W.ap,...W.rq,...W.ra,...W.rs,W.n0a,W.n0b,W.n0c],0);tl.to(W.h4,{autoAlpha:1,duration:.5},.6);tl.to(W.tp,{autoAlpha:1,duration:.5},2.2);W.tr.forEach((g,i)=>inn(tl,g,2.6+i*.6));inn(tl,W.n1a,5.4);inn(tl,W.n1b,5.9);inn(tl,W.n1c,6.3)},
tl=>{out(tl,[W.h4,W.tp,...W.tr,W.n1a,W.n1b,W.n1c],0);tl.to(W.bp,{autoAlpha:1,duration:.5},.5);W.bo.forEach((b,i)=>{const at=1.2+i*.8;tl.to(b.f,{attr:{width:300*b.v/8},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v)+" s")});
inn(tl,W.bq,4.8,{x:300,y0:375});inn(tl,W.n2a,5.4);inn(tl,W.n2b,5.9);inn(tl,W.n2c,6.4)},
tl=>{out(tl,[W.bp,W.bq,W.n2a,W.n2b,W.n2c],0);tl.to(W.ja,{autoAlpha:1,duration:.5},.5);tl.to(W.ax,{autoAlpha:1,duration:.4},.5);
for(let k=0;k<8;k++)tl.to(W.jd[k],{autoAlpha:1,duration:.3},1.0+k*.1);inn(tl,W.jl1,2.2);
tl.to(W.jb,{autoAlpha:1,duration:.5},3.0);for(let k=8;k<16;k++)tl.to(W.jd[k],{autoAlpha:1,duration:.3},3.6+(k-8)*.2);inn(tl,W.jl2,5.4);inn(tl,W.n3a,6.0);inn(tl,W.n3b,6.5)},
tl=>{out(tl,[W.ja,W.jb,...W.jd,W.ax,W.jl1,W.jl2,W.n3a,W.n3b],0);tl.to(W.tmp,{autoAlpha:1,duration:.5},.5);tl.to(W.tf1,{attr:{width:96},duration:.8,ease:"power2.out"},1.2);
tl.to(W.tf2,{attr:{width:480},duration:2.4,ease:"none"},2.4);inn(tl,W.to,4.9,{x:420,y0:242});inn(tl,W.tq,5.8,{x:300,y0:372});inn(tl,W.n4a,6.4);inn(tl,W.n4b,6.9);inn(tl,W.n4c,7.4)},
tl=>{out(tl,[W.tmp,W.to,W.tq,W.n4a,W.n4b,W.n4c],0);tl.to([W.qp,W.sp,W.sl],{autoAlpha:1,duration:.5},.4);W.qr.forEach((g,i)=>inn(tl,g,.8+i*.12,{x:95,y0:170+i*38}));
tl.to([W.lim,W.qa1,W.qa2],{autoAlpha:1,duration:.5},1.8);
[0,1,2].forEach(i=>{const t=W.slot(i);tl.to(W.qr[i],{x:t.x,y:t.y,duration:.8,ease:"power2.inOut"},2.8+i*.15)});
[3,4,5].forEach(i=>{const t=W.slot(i);tl.to(W.qr[i],{x:t.x,y:t.y,duration:.8,ease:"power2.inOut"},4.4+(i-3)*.15)});
inn(tl,W.qok,5.8,{x:300,y0:445});inn(tl,W.n5a,6.3);inn(tl,W.n5b,6.8)},
tl=>{out(tl,[W.qp,...W.qr,W.lim,W.qa1,W.qa2,W.sp,W.sl,W.qok,W.n5a,W.n5b],0);inn(tl,W.f1,.6,{x:300,y0:105});draw(tl,W.fa1,1.6,.5);inn(tl,W.fl1,1.8);inn(tl,W.f2,2.3,{x:300,y0:215});draw(tl,W.fa2,3.4,.5);inn(tl,W.fl2,3.6);inn(tl,W.f3,4.1,{x:300,y0:325});inn(tl,W.n6a,5.0);inn(tl,W.n6b,5.5);inn(tl,W.n6c,6.2,{x:300,y0:470})},
tl=>{out(tl,[W.f1,W.f2,W.f3,W.fa1,W.fa2,W.fl1,W.fl2,W.n6a,W.n6b,W.n6c],0);tl.to(W.rp,{autoAlpha:1,duration:.5},.5);W.rw.forEach((g,i)=>inn(tl,g,1.0+i*.7));W.gu.forEach((g,i)=>inn(tl,g,4.8+i*.5));inn(tl,W.rf,6.6,{x:300,y0:510})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens if my app sends many requests at once?",h:"The API rejects the extra requests",b:`<p>Our app sends 6 requests to a model API at the same moment. The provider only allows 3 per second, a <b>rate limit</b>.</p><p>Three succeed. The other three come back as errors with the code 429.</p>`,k:"A rate limit caps how many requests you may send in a time window.",f:"The limit of 3 per second is an example. Real limits depend on provider, model and account."},
{t:"429",tag:"STEP 1",q:"What does 429 mean, and what should I do?",h:"429 means slow down, not give up",b:`<p>An <b>HTTP status code</b> is a number that says how a request went. 429 means "too many requests", and a <b>Retry-After</b> header may say how long to wait.</p><p>Errors that may pass, like 429 and server trouble, are worth retrying. A 400 or 401 is your own mistake, so retrying cannot help.</p>`,k:"Retry the errors that can go away. Fix the ones that cannot."},
{t:"Backoff",tag:"STEP 2",q:"How long should I wait before retrying?",h:"Wait longer after every failure",b:`<p>Retrying at once only adds load. <b>Exponential backoff</b> doubles the wait after each failure: 1 second, then 2, 4, 8.</p><p>Always set a cap, a maximum number of tries and a longest wait, so retries do not run forever.</p>`,k:"Double the wait each time, and stop after a cap.",f:"1, 2, 4, 8 seconds is a common starting point. Use the provider's Retry-After value when it is given."},
{t:"Jitter",tag:"STEP 3",q:"What if many clients fail together?",h:"Add a random bit to every wait",b:`<p>If 8 clients fail at the same moment and all wait exactly 1 second, they all retry at the same moment too, and fail again.</p><p><b>Jitter</b> is a small random amount added to each wait. Retries spread out, so the API can cope.</p>`,k:"Backoff spaces out retries over time. Jitter spaces out the clients.",f:"Dot positions are an example of 8 clients."},
{t:"Timeouts",tag:"STEP 4",q:"What if the API never answers?",h:"Give up after a set time",b:`<p>Sometimes a request just hangs. A <b>timeout</b> is the longest you are willing to wait for an answer; after it, you treat the call as failed.</p><p>Then retry with backoff, or fall back. Set it longer than your slowest normal answer.</p>`,k:"A timeout turns a hung call into a failure you can handle.",f:"30 s and 6 s are examples. The first request may still be running at the provider, so a retry can cost twice."},
{t:"Queue",tag:"STEP 5",q:"Can I avoid the 429s in the first place?",h:"A queue keeps you under the limit",b:`<p>A <b>queue</b> is a waiting line. Instead of sending everything at once, requests wait in the queue and a limiter lets 3 through per second.</p><p>All 6 requests succeed, a little later, and none are rejected.</p>`,k:"Smooth the traffic yourself instead of being rejected by the API.",f:"With many app servers the limit must be shared between them. That is covered in AI gateway."},
{t:"Fallback",tag:"STEP 6",q:"What if retrying still fails?",h:"Have a plan B",b:`<p>After the last try, switch to a backup: a different model, or another provider. If that fails too, show the user a clear message, not a frozen screen.</p><p>A backup may answer a little differently, so test it before you depend on it.</p>`,k:"A fallback keeps the user served when the first choice is down.",f:"Choosing and switching models is covered in Model routing and fallbacks."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the rejected request now?",h:"R4 waits and then succeeds",b:`<p>R4 got a 429, waited about 1.2 s, got a 429 again, waited about 2.3 s, and then succeeded. The waits double and carry a random extra.</p><p>A timeout, a queue and a fallback guard the other cases.</p>`,k:"Slow down, wait longer each time, spread out, and keep a backup.",f:"All times in the story are example numbers."}];
const LEARN=["What a rate limit is","What a 429 means and what to retry","How exponential backoff works","Why jitter matters","How a timeout helps","How a queue avoids 429s","What a fallback is"];
const LMAP=[0,1,2,3,4,5,6,7];
const MQ=[["So clients that failed together do not all retry at the same moment",1,"Right. The random extra wait spreads the retries out."],["So the retries are slower for no reason",0,"No. Jitter has a purpose: avoiding waves of simultaneous retries."],["So the API can tell which client is which",0,"No. Jitter has nothing to do with identifying clients."]];
