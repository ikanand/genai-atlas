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
let g=grp();panel(g,30,90,540,330,"One client floods the service","users");
const SX=v=>150+v*1.5;
K.a=[tk(g,46,152,"Shared LLM capacity: 120 requests per minute (example)",{fs:12.5,fill:MUTE,wt:600})];
const bars=kid(g);txt(bars,46,212,"arriving",{fs:12.5,wt:700});mk("rect",{x:SX(0),y:194,width:SX(200)-SX(0),height:28,rx:4,fill:"#e0b052"},bars);mk("rect",{x:SX(200),y:194,width:SX(240)-SX(200),height:28,rx:4,fill:"#7aa6e0"},bars);
txt(bars,SX(55),213,"acme: 200",{fs:12.5,wt:700,a:"middle"});txt(bars,SX(220),213,"40",{fs:12.5,wt:700,a:"middle"});
mk("line",{x1:SX(120),y1:178,x2:SX(120),y2:238,stroke:BAD,"stroke-width":3,"stroke-dasharray":"6 5"},bars);txt(bars,SX(120),172,"capacity 120",{fs:12,wt:700,fill:BAD,a:"middle"});K.a.push(bars);
K.a.push(rowc(g,46,262,508,38,"acme has a buggy loop: 200 requests in a minute",{fs:12.5,fill:AMBER}),rowc(g,46,306,508,38,"Everyone else (40 requests) slows down or times out",{fs:12.5,fill:BADF,icon:"x",ic:BAD}),tk(g,46,376,"And every request costs money. We must cap each client.",{fs:13,wt:700}));
/* 1 fixed window */
g=grp();panel(g,30,90,540,330,"Fixed window: 10 requests per minute","calendar");
K.f=[];const w1=kid(g);box(w1,46,170,246,90,{flat:true});txt(w1,58,194,"window 1: 0:00 to 1:00",{fs:12,wt:700});K.f.push(w1);
const w2=kid(g);box(w2,308,170,246,90,{flat:true});txt(w2,320,194,"window 2: 1:00 to 2:00",{fs:12,wt:700});K.f.push(w2);
const d1=kid(g),d2=kid(g);for(let i=0;i<10;i++){mk("circle",{cx:292-14-(i%5)*20-0,cy:222+Math.floor(i/5)*20,r:7,fill:"#e0b052",stroke:"#fff","stroke-width":2},d1);mk("circle",{cx:322+14+(i%5)*20,cy:222+Math.floor(i/5)*20,r:7,fill:"#e0b052",stroke:"#fff","stroke-width":2},d2)}
K.f.push(d1,d2);
const br=kid(g);mk("path",{d:"M222 280 L222 292 L392 292 L392 280",fill:"none",stroke:BAD,"stroke-width":2.4},br);txt(br,307,314,"20 requests within about 2 seconds",{fs:13,wt:700,fill:BAD,a:"middle"});K.f.push(br);
K.f.push(tk(g,46,350,"The counter resets each minute, so a client can use the end",{fs:12.5}),tk(g,46,368,"of one window and the start of the next. Simple, but bursty.",{fs:12.5}),tk(g,46,394,"Times are examples: 10 at 0:59 and 10 at 1:01.",{fs:12,fill:MUTE}));
/* 2 token bucket */
g=grp();panel(g,30,90,540,330,"Token bucket","cylinder");
const bk=kid(g);mk("path",{d:"M70 180 L70 320 L230 320 L230 180",fill:"#fbf5ea",stroke:EDGE,"stroke-width":2.4},bk);txt(bk,150,342,"bucket holds 10 tokens",{fs:12,wt:700,a:"middle"});K.f2=[bk];
K.tok=[];const tks=kid(g);K.f2.push(tks);for(let i=0;i<10;i++){const c=mk("circle",{cx:94+(i%5)*30,cy:240+Math.floor(i/5)*34,r:11,fill:"#e0b052",stroke:"#fff","stroke-width":3},tks);K.tok.push(c)}
const rf=kid(g);arrow(rf,150,136,150,170);txt(rf,170,156,"refill: 1 token / 6 s",{fs:12,fill:MUTE,wt:600});K.f2.push(rf);
const rl=kid(g);txt(rl,260,176,"each request takes 1 token",{fs:12.5,wt:700});txt(rl,260,198,"10 requests in a burst: all pass",{fs:12.5});txt(rl,260,220,"bucket now empty",{fs:12.5});
txt(rl,260,252,"request 11: no token, rejected",{fs:12.5,wt:700,fill:BAD});txt(rl,260,286,"6 s later one token is back:",{fs:12.5});txt(rl,260,306,"one more request passes",{fs:12.5});K.f2.push(rl);
K.f2.push(tk(g,46,372,"Bursts are fine up to the bucket size. Over time the average",{fs:12.5,wt:700}),tk(g,46,392,"cannot beat the refill rate: 10 per minute here.",{fs:12.5,wt:700}));
/* 3 keys */
g=grp();panel(g,30,90,540,330,"What to limit by","key");
const KR=[["per user","stops one person's loop"],["per API key","fair share for each client app"],["per tenant","a company's whole team together"],["tokens, not only requests","one long prompt costs more than a short one"]];
K.k=KR.map((r,i)=>{const k=kid(g),y=142+i*62;mk("rect",{x:46,y,width:508,height:52,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},k);txt(k,58,y+22,r[0],{fs:13.5,wt:700});txt(k,58,y+41,r[1],{fs:12.5,fill:MUTE});return k});
K.k.push(tk(g,46,402,"Limiting by IP address alone can block many users behind one office.",{fs:12,fill:MUTE}));
/* 4 429 */
g=grp();panel(g,30,90,540,330,"Saying no politely","message-square");
mk("line",{x1:150,y1:180,x2:150,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);mk("line",{x1:450,y1:180,x2:450,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);
txt(g,150,160,"Client",{fs:14,wt:700,a:"middle"});txt(g,450,160,"API",{fs:14,wt:700,a:"middle"});
const sq=(y,x1,x2,s,col)=>{const k=kid(g);arrow(k,x1,y,x2,y,{stroke:col||"#5c5248"});txt(k,300,y-8,s,{fs:12,wt:600,a:"middle",fill:col&&col==BAD?BAD:TXT});halo(k);return k};
K.q=[sq(204,150,440,"request 11 of 10 allowed"),sq(242,440,150,"429 Too Many Requests",BAD),(()=>{const k=kid(g);txt(k,160,274,"header  Retry-After: 6   (seconds)",{fs:12,wt:700});return k})(),(()=>{const k=kid(g);txt(k,160,306,"client waits 6 s",{fs:12,fill:MUTE});return k})(),sq(336,150,440,"request 11 again"),sq(366,440,150,"200 OK","#3f7a22")];
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same minute with a limit (example)","circle-check");
const SB=v=>46+v*1.8;
K.z=[];let k=kid(g);txt(k,46,152,"acme sent 200 requests",{fs:12.5,wt:700});mk("rect",{x:46,y:162,width:360,height:24,rx:5,fill:"#f3ebdd"},k);mk("rect",{x:46,y:162,width:36,height:24,rx:5,fill:GOOD},k);mk("rect",{x:82,y:162,width:324,height:24,rx:5,fill:BAD},k);txt(k,420,180,"20 served",{fs:12,wt:700,fill:GOOD});txt(k,420,198,"180 got 429",{fs:12,wt:700,fill:BAD});K.z.push(k);
k=kid(g);txt(k,46,232,"everyone else sent 40",{fs:12.5,wt:700});mk("rect",{x:46,y:242,width:72,height:24,rx:5,fill:GOOD},k);txt(k,130,260,"40 served, no slowdown",{fs:12,wt:700,fill:GOOD});K.z.push(k);
K.z.push(tk(g,46,310,"At most 20 pass: 10 from the full bucket plus about 10 refilled",{fs:12.5,wt:700}),tk(g,46,330,"over the minute. The bill and the capacity are protected.",{fs:12.5,wt:700}),tk(g,46,364,"A well-behaved client reads Retry-After and slows down.",{fs:12.5}),tk(g,46,394,"Numbers follow from the example limit and are not measurements.",{fs:12,fill:MUTE}));
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a,.45),
tl=>stage(tl,1,K.f,.35),
tl=>{stage(tl,2,K.f2,.3);tl.set(K.tok,{attr:{r:11}},.2);K.tok.forEach((c,i)=>tl.to(c,{attr:{r:0},duration:.25},3.0+i*.15));tl.to(K.tok[9],{attr:{r:11},duration:.3},5.8)},
tl=>stage(tl,3,K.k,.45),
tl=>stage(tl,4,K.q,.55),
tl=>stage(tl,5,K.z,.5)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if one client sends far too many requests?",h:"One loop can swamp a shared service",b:`<p>The LLM budget is shared: 120 requests per minute. A client called acme has a bug and sends 200 in one minute, while everyone else sends 40.</p><p>Other users slow down, and every request adds to the bill.</p>`,k:"Capacity and money are shared, so each client needs a cap.",f:"Capacity and traffic numbers are examples."},
{t:"Fixed window",tag:"STEP 1",q:"What is the simplest way to cap a client?",h:"Fixed window: count per minute",b:`<p>Allow 10 requests in each clock minute and reset the counter when the minute ends. It is easy to build.</p><p>The catch is the edge: 10 requests at 0:59 and 10 more at 1:01 are 20 requests in about 2 seconds.</p>`,k:"Fixed windows are simple but allow a burst across the boundary.",f:"Sliding windows reduce this problem but are more work."},
{t:"Token bucket",tag:"STEP 2",q:"Can we allow small bursts but keep the average low?",h:"Token bucket: spend tokens, refill slowly",b:`<p>A <b>token bucket</b> holds up to 10 tokens and gains one every 6 seconds. Each request spends one. With an empty bucket the request is rejected.</p><p>A short burst passes, but over a minute the client gets about 10 more requests.</p>`,k:"A bucket allows bursts and still caps the long-run rate.",f:"Size and refill rate are examples. Tune them to your capacity."},
{t:"What to limit",tag:"STEP 3",q:"Who exactly gets the limit?",h:"Pick the key and the unit",b:`<p>Choose what the limit belongs to: a user, an API key or a whole tenant, meaning one customer company. Each key gets its own bucket.</p><p>For LLM calls also count tokens, since one long request costs far more than a short one.</p>`,k:"Per-key limits make sure one client cannot spend everyone's share.",f:"If servers each keep their own counters, limits are approximate. A shared store such as Redis fixes that (covered in Caching with Redis)."},
{t:"429",tag:"STEP 4",q:"What does the client hear when it is over the limit?",h:"429 and Retry-After",b:`<p>The server replies with status <b>429 Too Many Requests</b> and a <b>Retry-After</b> header giving the seconds to wait. Both come from the HTTP standards.</p><p>A good client waits that long, then sends the request again.</p>`,k:"Reject clearly and say when to come back.",f:"Retry-After can also be a date. Clients that retry without waiting make things worse."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to acme's loop now?",h:"The loop is capped, others are safe",b:`<p>acme's 200 requests in a minute become at most 20 served and the rest get 429. The other clients' 40 requests are served as before.</p><p>The bill and the shared capacity are protected.</p>`,k:"Rate limits turn one client's bug into that client's problem.",f:"20 is computed from the example bucket: 10 in the bucket plus about 10 refilled."}];
const LEARN=["Why shared capacity needs caps","Fixed windows","Token buckets","Choosing the limit key","429 and Retry-After","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Return 429 with Retry-After, and the client waits before retrying",1,"Right. That tells the client how long to wait."],["Return 200 and ignore the request",0,"No. 200 means success, and the client would think it worked."],["Close the connection silently",0,"No. The client needs a clear status to react to."]];
