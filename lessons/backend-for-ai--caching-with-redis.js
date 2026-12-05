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
function TBL(g,x,y,ws,rows,o={}){const h=o.h||26,W0=ws.reduce((a,b)=>a+b,0);rows.forEach((r,i)=>{let cx=x;RECT(g,x,y+i*h,W0,h,i==0?"#e8dfd2":(o.hl&&o.hl.includes(i)?"#fde68a":(i%2?"#fffaf3":"#f6efe3")),{rx:0,stroke:EDGE,sw:1});r.forEach((c,j)=>{txt(g,cx+8,y+i*h+h/2+4.5,c,{fs:o.fs||12.5,wt:i?500:700});cx+=ws[j]})})}
const NB=n=>" ".repeat(n);
/* Running example: 100 users ask "What is our refund policy?". Each LLM call: 2 s and $0.01 (example numbers). */
function stat(g,x,big,label){const t=txt(g,x,190,big,{fs:28,wt:700,a:"middle"});txt(g,x,218,label,{fs:12.5,fill:MUTE,a:"middle"});return t}
function buildWorld(){initW();let g;
/* 0 */
g=add(0,CARD(30,90,540,200,"100 users ask: what is the refund policy?","users"));
W.s0a=stat(g,120,"0","LLM calls");W.s0b=stat(g,300,"2 s","each call");W.s0c=stat(g,480,"$0.00","total cost");
add(0,P("the same answer is computed 100 times",300,345,"bad",{icon:"x",fs:13}));
add(0,NOTE(405,"Most questions repeat, but every one pays for a new LLM call."));add(0,NOTE(428,"Time and price per call are examples."));
/* 1 cache-aside */
g=add(1,CARD(30,90,540,140,"Request 1: not in the cache yet (a miss)","x"));
["1 check cache","2 not found","3 ask LLM, 2 s","4 save, reply"].forEach((t,i)=>PL(g,t,[95,225,355,485][i]-(i==2?5:0),170,i==2?"amb":"plain",{fs:12}));
g=add(1,CARD(30,250,540,140,"Request 2: found (a hit)","check"));
["1 check cache","2 found it","3 reply at once"].forEach((t,i)=>PL(g,t,[105,255,425][i],330,i==2?"ok":"plain",{fs:12.5}));
add(1,NOTE(440,"Cache-aside: the app looks in the cache first, and fills it"));add(1,NOTE(463,"itself after a miss. The cache is just a fast copy of results."));
/* 2 redis */
g=add(2,CARD(30,90,540,150,"Redis: a key-value store that lives in memory","zap"));TBL(g,50,145,[200,290],[["key","value"],["answer:refund-policy","You can get a refund within 30 days."]],{h:34,fs:12});
g=add(2,CARD(30,260,540,130,"Two commands","code"));txt(g,50,322,"SET answer:refund-policy <text> EX 3600",{fs:13.5,wt:600});txt(g,50,352,"GET answer:refund-policy",{fs:13.5,wt:600});
add(2,NOTE(430,"EX 3600 means: keep this key for 3600 seconds."));add(2,NOTE(453,"Memory is much faster than disk, but smaller and costlier."));
/* 3 ttl + eviction */
g=add(3,CARD(30,90,250,270,"TTL: time to live","timer"));
txt(g,48,152,"answer:refund-policy",{fs:12.5,wt:700});RECT(g,48,170,210,20,"#e8dfd2",{stroke:EDGE});W.b3=BAR(g,48,170,20,"#cfe5b4");W.t3=txt(g,48,214,"3600 s left",{fs:13,wt:700});
PL(g,"expired: key removed",150,270,"bad",{icon:"x",fs:12});txt(g,48,320,"next request asks the LLM",{fs:12,fill:MUTE});
g=add(3,CARD(320,90,250,290,"Memory full: eviction","trash-2"));
TBL(g,338,140,[214],[["keys in memory"],["key A, used 9 min ago"],["key B, used 4 min ago"],["key C, used 2 min ago"],["key D, just used"]],{h:28,fs:12,hl:[1]});
PL(g,"new key E arrives",445,300,"amb",{fs:12});PL(g,"A is removed",445,340,"bad",{fs:12,icon:"trash-2"});
add(3,NOTE(410,"TTL: each key expires on its own. Eviction: when memory is"));add(3,NOTE(433,"full, a rule removes keys. A common one drops the least recently used."));
/* 4 invalidation */
g=add(4,CARD(30,90,540,190,"The cached answer goes stale","history"));TBL(g,50,145,[90,430],[["time","what happens (example)"],["10:00","answer cached: refund within 30 days"],["10:05","policy changed: refund within 14 days"],["10:06","a user asks: cache says 30 days"]],{h:30,fs:12.5,hl:[3]});
add(4,P("cache invalidation: remove or refresh changed entries",300,335,"ok",{icon:"trash-2",fs:13}));
add(4,P("on a policy change, delete the key",300,385,"ok",{icon:"check",fs:13}));add(4,P("or accept stale answers until the TTL ends",300,430,"amb",{icon:"timer",fs:13}));
add(4,NOTE(485,"Pick a TTL by asking: how wrong can this answer be, for how long?"));
/* 5 what to cache */
g=add(5,CARD(30,90,540,330,"What to cache in an AI app","list-checks"));
[["Embedding of a text","same text gives the same vector","cache","ok"],["Answer to a common question","key must include model and prompt version","cache, with care","amb"],["Answer using one user's data","never under a key other users can hit","do not share","bad"],["Counters, such as requests per user","tiny numbers that change fast","fits Redis","ok"]].forEach((r,i)=>{const y=160+i*62;txt(g,50,y,r[0],{fs:14,wt:700});txt(g,50,y+21,r[1],{fs:12,fill:MUTE});PL(g,r[2],470,y+8,r[3],{fs:12.5})});
add(5,NOTE(465,"Caching by meaning, not exact text, is a separate technique."));
/* 6 solved */
g=add(6,CARD(30,90,540,200,"Same 100 users, now with a cache","circle-check"));
W.s6a=stat(g,120,"100","LLM calls");W.s6b=stat(g,300,"2 ms","99 replies from cache");W.s6c=stat(g,480,"$1.00","total cost");
add(6,P("one LLM call, 99 instant replies",300,345,"ok",{icon:"circle-check",fs:14}));
add(6,NOTE(405,"Example numbers. Hit rate in real apps is lower than 99 percent."));add(6,NOTE(428,"Cache time of 2 ms is also an example."));
fin();}
const STEPS=mkSteps(7,{
0:tl=>{count(tl,W.s0a,0,100,1.2,1.4,v=>Math.round(v));count(tl,W.s0c,0,1,1.2,1.4,v=>"$"+v.toFixed(2))},
3:tl=>{tl.to(W.b3,{attr:{width:210},duration:.01},0);tl.to(W.b3,{attr:{width:0},duration:3,ease:"none"},1.8);count(tl,W.t3,3600,0,1.8,3,v=>Math.round(v)+" s left")},
6:tl=>{count(tl,W.s6a,100,1,1.2,1.2,v=>Math.round(v));count(tl,W.s6c,1,.01,1.2,1.2,v=>"$"+v.toFixed(2))}});
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why pay for the same answer again and again?",h:"100 users, one question",b:`<p>100 users ask our app "what is the refund policy?". Each request calls the LLM, takes about 2 seconds and costs money.</p><p>The answer is the same every time.</p>`,k:"Repeated work is slow and costs money.",f:"2 seconds and $0.01 per call are example numbers."},
{t:"Cache-aside",tag:"STEP 1",q:"Where do we keep an answer we already have?",h:"Look in the cache first",b:`<p>A <b>cache</b> is a fast store holding copies of results. With the <b>cache-aside</b> pattern, the app checks the cache first.</p><p>Not found, a <b>miss</b>: ask the LLM and save the answer. Found, a <b>hit</b>: reply at once.</p>`,k:"Check the cache first, fill it after a miss."},
{t:"Redis",tag:"STEP 2",q:"What do we use as the cache?",h:"Redis, a store in memory",b:`<p><b>Redis</b> is a popular key-value store that keeps data in memory. You SET a key to a value and GET it back, much faster than reading from disk.</p><p>Our key is the question, the value is the answer.</p>`,k:"Redis is a very fast key-value store in memory.",f:"Redis is one example. Other caches work the same way."},
{t:"TTL and eviction",tag:"STEP 3",q:"Memory is limited. What gets thrown out?",h:"Keys expire or are evicted",b:`<p>A <b>TTL</b> (time to live) makes a key expire after a set time. When memory is full, <b>eviction</b> removes keys by a rule, for example the least recently used one.</p><p>The next request after a removal is just a miss.</p>`,k:"TTL expires keys by age, eviction frees memory by rule.",f:"Eviction rules are configurable in Redis. Least recently used is one common choice."},
{t:"Invalidation",tag:"STEP 4",q:"What if the real answer changes?",h:"Stale answers",b:`<p>If the refund policy changes at 10:05, the cache still holds the old answer. That is a <b>stale</b> answer.</p><p><b>Invalidation</b> means removing or refreshing entries when their source changes. A short TTL limits how long a stale answer lives.</p>`,k:"Decide how a changed answer gets out of the cache.",f:"Times in the table are examples."},
{t:"What to cache",tag:"STEP 5",q:"Is everything safe to cache?",h:"Choose what goes in",b:`<p>Embeddings of the same text, answers to common questions and small counters suit a cache.</p><p>Build the key from everything that changes the answer, such as the model and the prompt version. Never store one user's private answer under a key others can hit.</p>`,k:"A cache key must contain everything the answer depends on."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What changed for our 100 users?",h:"One call, 99 instant replies",b:`<p>The first user caused one LLM call. The other 99 got the saved answer from Redis within milliseconds.</p><p>We paid for one call instead of 100.</p>`,k:"A cache turns repeated work into cheap lookups.",f:"Real hit rates are lower. These numbers show the idea only."}];
const LEARN=["Why repeated calls waste money","How cache-aside works","What Redis is","TTL and eviction","Why caches go stale","What is safe to cache"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The answer might be out of date, so decide how it gets refreshed",1,"Right. Invalidation and TTL control staleness."],["The cache is always correct once filled",0,"No. A cache copy can go stale when the source changes."],["Caches cannot hold LLM answers",0,"No. They can, if the key covers everything the answer depends on."]];
