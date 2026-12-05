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
/* 0 burst */
let g=grp();panel(g,30,90,540,330,"A burst of uploads","upload");
K.a=[tk(g,46,152,"500 documents uploaded in 10 seconds (example)",{fs:13,wt:700}),tk(g,46,176,"that is 500 / 10 = 50 documents per second",{fs:12.5,fill:MUTE})];
K.ab=[];const b1=kid(g);txt(b1,46,222,"arrive",{fs:12.5,wt:700});K.ab.push([mk("rect",{x:150,y:206,width:0,height:24,rx:6,fill:"#e0b052"},b1),360]);txt(b1,556,224,"50/s",{fs:12.5,wt:700,a:"end"});
const b2=kid(g);txt(b2,46,262,"embedding",{fs:12.5,wt:700});K.ab.push([mk("rect",{x:150,y:246,width:0,height:24,rx:6,fill:"#7aa6e0"},b2),40]);txt(b2,206,264,"5/s",{fs:12.5,wt:700});
K.a.push(b1,b2,rowc(g,46,306,508,40,"Direct calls: the service overloads, requests time out",{fill:BADF,icon:"x",ic:BAD,fs:12}),tk(g,46,380,"Uploads are lost. We need somewhere for the work to wait.",{fs:13,wt:700}));
/* 1 producers/consumers */
g=grp();panel(g,30,90,540,330,"Producers, queue, consumers","inbox");
K.p=[bx(g,46,170,110,70,"Producer",{icon:"server"})];
const qk=kid(g);box(qk,196,170,170,70,{flat:true});txt(qk,281,262,"queue",{fs:12.5,wt:700,a:"middle"});
for(let i=0;i<5;i++)mk("rect",{x:206+i*30,y:196,width:24,height:24,rx:5,fill:"#e0b052",stroke:EDGE,"stroke-width":1.4},qk);K.p.push(qk);
K.c=[0,1,2].map(i=>bx(g,430,150+i*54,124,44,"Consumer "+(i+1),{fs:12}));
const ar=kid(g);arrow(ar,158,205,194,205);arrow(ar,368,205,428,172,{sw:1.8});arrow(ar,368,205,428,205,{sw:1.8});arrow(ar,368,205,428,238,{sw:1.8});K.ar=ar;
K.t=[tk(g,46,320,"Producer: code that sends a message, here \"embed document 7\".",{fs:12.5}),tk(g,46,340,"Consumer: code that takes a message and does the work.",{fs:12.5}),tk(g,46,366,"The queue holds messages until a consumer is free.",{fs:12.5,wt:700}),tk(g,46,386,"The upload returns at once. Add consumers to go faster.",{fs:12.5,wt:700})];
/* 2 at least once */
g=grp();panel(g,30,90,540,330,"At-least-once delivery","repeat");
mk("line",{x1:150,y1:176,x2:150,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);mk("line",{x1:450,y1:176,x2:450,y2:380,stroke:"#c8bfae","stroke-width":2,"stroke-dasharray":"6 5"},g);
txt(g,150,160,"Queue",{fs:14,wt:700,a:"middle"});txt(g,450,160,"Worker",{fs:14,wt:700,a:"middle"});
const sq=(y,x1,x2,s,col)=>{const k=kid(g);arrow(k,x1,y,x2,y,{stroke:col||"#5c5248"});txt(k,300,y-8,s,{fs:12,wt:600,a:"middle"});return k};
K.s=[sq(200,150,440,"deliver message 7"),(()=>{const k=kid(g);ic(k,"x",450,236,22,BAD);txt(k,300,240,"worker crashes before acknowledging",{fs:12,wt:700,fill:BAD,a:"middle"});return k})(),(()=>{const k=kid(g);txt(k,170,282,"no ack after timeout: still unacknowledged",{fs:12,fill:MUTE});return k})(),sq(318,150,440,"deliver message 7 again"),sq(352,440,150,"ack: done","#3f7a22")];
K.s.push(tk(g,46,396,"A message can arrive twice, never lost. Be ready for repeats.",{fs:12.5,wt:700}));
/* 3 DLQ */
g=grp();panel(g,30,90,540,330,"Dead-letter queue","archive");
K.d=[bx(g,46,150,120,60,"Queue"),bx(g,240,150,120,60,"Worker")];
const ar2=kid(g);arrow(ar2,168,180,238,180);K.d.push(ar2);
K.at=["try 1","try 2","try 3"].map((s,i)=>{const k=kid(g),x=206+i*68;mk("rect",{x,y:228,width:60,height:30,rx:8,fill:BADF,stroke:BAD,"stroke-width":1.6},k);txt(k,x+30,248,s,{fs:12,wt:700,a:"middle"});return k});
K.d.push(...K.at);
const ar3=kid(g);arrow(ar3,300,262,430,300,{stroke:BAD});K.d.push(ar3);
K.d.push(bx(g,420,300,134,64,"Dead-letter queue",{fs:11.5,fill:BADF}),tk(g,46,300,"Message: embed broken.pdf",{fs:12.5,wt:700}),tk(g,46,320,"The file is corrupt, so it fails every time.",{fs:12,fill:MUTE}),tk(g,46,386,"After 3 tries (example) it is set aside, so it stops blocking",{fs:12.5,wt:700}),tk(g,46,404,"others. A person or a script looks at it later.",{fs:12.5,wt:700}));
/* 4 back-pressure */
g=grp();panel(g,30,90,540,330,"Queue length over time (example)","chart-line");
const TX=t=>80+t*7.5,DY=d=>300-d*.32;
mk("line",{x1:80,y1:300,x2:560,y2:300,stroke:"#c8bfae","stroke-width":1.5},g);[0,10,20,30,40,50,60].forEach(t=>txt(g,TX(t),318,t+"s",{fs:11,fill:MUTE,a:"middle"}));
txt(g,46,152,"messages waiting",{fs:12,fill:MUTE,wt:600});
K.line=mk("path",{d:`M${TX(0)} ${DY(0)} L${TX(10)} ${DY(400)} L${TX(50)} ${DY(0)}`,fill:"none",stroke:"#b4561c","stroke-width":4,"stroke-linejoin":"round"},g);
K.pk=[tk(g,TX(10)+16,DY(400)-8,"400 waiting at 10 s",{fs:12,wt:700}),tk(g,TX(50)+8,DY(0)-10,"empty at 50 s",{fs:12,wt:700})];
K.pk.push(tk(g,46,346,"Back-pressure: if work arrives faster than it is done, the queue",{fs:12.5,wt:700}),tk(g,46,364,"grows. Watch its length, then add consumers, cap the queue",{fs:12.5}),tk(g,46,382,"or tell producers to slow down (covered in Rate limiting).",{fs:12.5}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"The same burst with a queue","circle-check");
const SR=[["Uploads accepted","500 of 500",GOODF],["Uploads lost","0",GOODF],["All embedded after","50 s (2 consumers x 5/s)",GOODF],["With 3 consumers","about 33 s (500 / 15)",GOODF],["Corrupt file","waiting in the dead-letter queue",AMBER]];
K.z=SR.map((r,i)=>{const k=kid(g),y=142+i*48;mk("rect",{x:46,y,width:508,height:40,rx:8,fill:r[2],stroke:"#d6ccbb","stroke-width":1.4},k);txt(k,58,y+25,r[0],{fs:13,wt:700});txt(k,550,y+25,r[1],{fs:12.5,a:"end"});return k});
K.z.push(tk(g,46,392,"Numbers follow from the example: 50 per second in for 10 seconds.",{fs:12,fill:MUTE}));
hid(G,KIDS);
}
const STEPS=[
tl=>{stage(tl,0,K.a,.45);K.ab.forEach((b,i)=>tl.fromTo(b[0],{attr:{width:0}},{attr:{width:b[1]},duration:.7,ease:"power2.out"},1.6+i*.7))},
tl=>stage(tl,1,[K.p[0],K.p[1],K.ar,...K.c,...K.t],.3),
tl=>stage(tl,2,K.s,.55),
tl=>stage(tl,3,K.d,.3),
tl=>{stage(tl,4,K.pk,.5);draw(tl,K.line,1.0,2.2)},
tl=>stage(tl,5,K.z,.4)
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What happens when 500 uploads arrive at once?",h:"A burst is faster than the work",b:`<p>Users upload 500 documents in 10 seconds, which is 50 per second. The embedding service can only do 5 per second.</p><p>If the API calls it directly, the service overloads, requests time out and uploads are lost.</p>`,k:"We need a place for work to wait its turn.",f:"All numbers are examples."},
{t:"Queue",tag:"STEP 1",q:"Where can the work wait?",h:"A queue sits between producer and consumer",b:`<p>A <b>message queue</b> holds small <b>messages</b>, each describing a job such as "embed document 7". The <b>producer</b> adds messages and a <b>consumer</b> takes one, does the work and takes the next.</p><p>The upload returns at once, and adding more consumers speeds things up.</p>`,k:"A queue decouples how fast work arrives from how fast it is done.",f:"Brokers differ in details. This is the common shape."},
{t:"Delivery",tag:"STEP 2",q:"What if a consumer crashes mid-job?",h:"At-least-once delivery means repeats",b:`<p>When a consumer finishes, it sends an <b>ack</b>, short for acknowledgement. If no ack arrives in time, the queue gives the message to a consumer again.</p><p>So a message is never lost, but it can be processed twice. Making that safe is covered in Idempotency keys.</p>`,k:"At least once: possibly twice, never zero.",f:"Some systems offer other guarantees with extra cost and conditions. Check your broker's documentation."},
{t:"Dead letters",tag:"STEP 3",q:"What if a message fails every time?",h:"Failing messages go to a dead-letter queue",b:`<p>A corrupt PDF fails on every try. Without a limit it would retry forever and waste a consumer.</p><p>After a set number of tries, here 3, the queue moves the message to a <b>dead-letter queue</b>, a side queue for people to inspect.</p>`,k:"A dead-letter queue stops one bad message from blocking everything.",f:"The limit of 3 tries is an example."},
{t:"Back-pressure",tag:"STEP 4",q:"What if the queue keeps growing?",h:"Watch the queue length",b:`<p>With 2 consumers doing 5 per second each, the queue peaks at 400 waiting at 10 seconds and is empty at 50 seconds.</p><p><b>Back-pressure</b> means pushing back when work arrives faster than it is done: add consumers, cap the queue or slow the producers.</p>`,k:"A queue that only grows is an alarm, not a buffer.",f:"The curve is computed from the example rates: 500 in, 10 per second out."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to the 500 uploads?",h:"Nothing is lost and all are processed",b:`<p>All 500 uploads are accepted at once and the queue drains in 50 seconds. A third consumer would cut that to about 33 seconds.</p><p>The corrupt file waits in the dead-letter queue for a person to look at it.</p>`,k:"A queue turns a burst into steady work you can scale and retry.",f:"Times assume every consumer always runs at 5 per second."}];
const LEARN=["Why work needs a buffer","Producers, queues and consumers","At-least-once delivery","Dead-letter queues","Back-pressure","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The queue redelivers the message, so the worker must handle repeats",1,"Right. At-least-once delivery means a message can come twice."],["The message is lost, because it was never acknowledged",0,"No. Unacknowledged messages are delivered again."],["The message goes straight to the dead-letter queue",0,"No. Only messages that fail repeatedly are moved there."]];
