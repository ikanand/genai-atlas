/* Running example: a support bot reads the ticket "I was charged twice this month." and must return
   {"category": ..., "urgency": ...}. Categories, ranges and replies are examples. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339",CU="#fff1c2",GR="#cfe5b4";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:o.icon||"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
const MODEL=()=>pill(svg,"Model",{fs:16,w:60,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});
const TICKET="Ticket: I was charged twice this month.";
function ico(p,name,x,y,c){const i=iconEl(name,20);i.setAttribute("x",x);i.setAttribute("y",y);i.setAttribute("stroke",c);i.style.color=c;p.appendChild(i)}
function buildWorld(){resetWorld();
/* 0 problem */
W.tk=pill(svg,TICKET,{fs:14,icon:"ticket",fill:AMBER});S(W.tk,{x:300,y:40});W.a0=arrow(svg,300,58,300,78);
W.m0=MODEL();S(W.m0,{x:300,y:104});W.a1=arrow(svg,300,130,300,152);
W.rc=card(svg,20,160,560,"Model reply, used as it is","file-json",['{"category": "bilng",','  "urgency": "high"}']);
W.rb0=W.rc.band(0,0,"#fcd4d4");W.rb1=W.rc.band(1,1,"#fcd4d4");
W.rl0=txt(svg,330,221,"not billing, bug or other",{fs:12,fill:BAD,wt:700});W.rl1=txt(svg,330,239,"a word, not a number 1 to 5",{fs:12,fill:BAD,wt:700});
W.a2=arrow(svg,300,258,300,284);W.ap=bd("app crashes or stores bad data");S(W.ap,{x:300,y:312});
W.n0=nt("A model reply is text. Nothing guarantees its shape.",372);
/* 1 schema */
W.sp=mk("g",{},svg);panel(W.sp,30,30,540,200,"Schema check of the reply","list-checks");
txt(W.sp,50,86,"rule",{fs:12,fill:MUTE,wt:700});txt(W.sp,330,86,"reply has",{fs:12,fill:MUTE,wt:700});
W.sr=[["parses as JSON",'valid',1],["category is billing, bug or other",'"bilng"',0],["urgency is a whole number 1 to 5",'"high"',0]].map((r,i)=>{const y=122+i*36;const g=mk("g",{},svg);txt(g,50,y,r[0],{fs:12.5});txt(g,330,y,r[1],{fs:12.5,wt:700});ico(g,r[2]?"circle-check":"x",524,y-15,r[2]?GOOD:BAD);return g});
W.rj=bd("rejected: the app never sees it");S(W.rj,{x:300,y:280});
W.n1=nt("A schema lists the fields and the allowed values.",338);W.n1b=nt("Pydantic does this check in code (see Input validation with schemas).",362);
/* 2 content filters */
W.fp=mk("g",{},svg);panel(W.fp,30,25,540,150,"Content checks on a draft reply to the customer","shield-check");
[["personal data","card or phone numbers","credit-card"],["unsafe text","abuse, threats, harmful advice","ban"],["leaked rules","your hidden system prompt","lock"]].forEach((r,i)=>{const y=86+i*34;ico(W.fp,r[2],48,y-15,IB);txt(W.fp,80,y,r[0],{fs:13,wt:700});txt(W.fp,230,y,r[1],{fs:12.5,fill:MUTE})});
W.da=mk("g",{},svg);box(W.da,30,200,540,52,{fill:AM});txt(W.da,46,231,"Refund sent to card 4111 1111 1111 1111.",{fs:13});
W.dap=bd("blocked",13);S(W.dap,{x:500,y:226});
W.db=mk("g",{},svg);box(W.db,30,270,540,52,{fill:GR});txt(W.db,46,301,"Thanks, Ana. We are fixing the billing error.",{fs:13});
W.dbp=gp("passes",13);S(W.dbp,{x:500,y:296});
W.n2=nt("Check text before it is shown. Guardrails are covered in Guardrails.",372);W.n2b=nt("The card number above is a standard test number.",396);
/* 3 retry sequence */
W.ha=pill(svg,"App",{fs:15,icon:"monitor",fill:BL,stroke:EDGE});S(W.ha,{x:150,y:50});W.hm=pill(svg,"Model",{fs:15,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.hm,{x:450,y:50});
W.ll=mk("g",{},svg);[150,450].forEach(x=>mk("line",{x1:x,y1:76,x2:x,y2:390,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},W.ll));
function msg(y,label,toModel,c){const g=mk("g",{},svg);const a=toModel?arrow(g,154,y,446,y):arrow(g,446,y,154,y);txt(g,300,y-8,label,{fs:12,wt:600,a:"middle",fill:c||TXT});return g}
W.q=[msg(110,"classify this ticket",1),msg(160,'{"category":"bilng","urgency":"high"}',0,BAD),msg(250,"that failed: fix category and urgency",1),msg(300,'{"category":"billing","urgency":4}',0,"#2c4a17")];
W.qf=bd("check fails",12);S(W.qf,{x:150,y:204});W.qo=gp("check passes",12);S(W.qo,{x:150,y:342});
W.n3=nt("Send the error back so the model can correct itself.",414);W.n3b=nt("Set a retry limit. Each retry costs tokens and time.",438);
/* 4 limit and fallback */
W.at=[["try 1",30],["retry 1",225],["retry 2",420]].map(r=>{const g=mk("g",{},svg);box(g,r[1],40,150,70,{fill:"#f4ece0"});txt(g,r[1]+75,64,r[0],{fs:13,wt:700,a:"middle"});const p=bd("invalid",12);S(p,{x:r[1]+75,y:90});g.p=p;return g});
W.ap4=[0,1].map(i=>arrow(svg,183+i*195,75,222+i*195,75));
W.lm=pill(svg,"limit reached: stop retrying",{fs:14,icon:"octagon-alert",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"});S(W.lm,{x:300,y:170});W.a4=arrow(svg,300,114,300,150);W.a4b=arrow(svg,300,190,300,222);
W.fb=[["show a safe default message","message-square-warning"],["send the ticket to a person","user-round"],["log the failure for review","file-text"]].map((r,i)=>{const p=pill(svg,r[0],{fs:14,icon:r[1],fill:BL,stroke:EDGE});S(p,{x:300,y:250+i*50});return p});
W.n4=nt("Never loop forever: every try costs money (see Token cost control).",420);
/* 5 valid is not correct */
W.t5=pill(svg,TICKET,{fs:14,icon:"ticket",fill:AMBER});S(W.t5,{x:300,y:50});W.a5=arrow(svg,300,70,300,92);
W.r5=card(svg,20,100,560,"Model reply","file-json",['{"category": "bug", "urgency": 4}'],{lh:20});
W.k5=gp("schema check: passes",{fs:14});S(W.k5,{x:300,y:215});
W.w5=bd("but the ticket is about billing, so this is wrong");S(W.w5,{x:300,y:265});
W.n5=nt("A valid shape is not a correct answer.",330);W.n5b=nt("Meaning is checked with test sets and review (covered in Why evaluate).",354);
/* 6 solved */
W.h6=pill(svg,'Reply: {"category":"billing","urgency":4}',{fs:13,icon:"file-json",fill:BL,stroke:EDGE});S(W.h6,{x:300,y:50});
W.c6=[["parsed and schema ok after 1 retry","list-checks"],["content filter: clean","shield-check"],["stored as a billing ticket, urgency 4","database"]].map((r,i)=>{const p=gp(r[0],{fs:14,icon:r[1]});S(p,{x:300,y:140+i*80});return p});
W.a6=[0,1,2].map(i=>arrow(svg,300,66+i*80+(i?8:4),300,124+i*80));
W.n6=nt("Parse, check, filter, retry within a limit, then fall back.",400);W.n6b=nt("Only checked output reaches the app.",424);
W.ALL=[W.tk,W.a0,W.m0,W.a1,W.rc,W.rb0,W.rb1,W.rl0,W.rl1,W.a2,W.ap,W.n0,W.sp,...W.sr,W.rj,W.n1,W.n1b,W.fp,W.da,W.dap,W.db,W.dbp,W.n2,W.n2b,W.ha,W.hm,W.ll,...W.q,W.qf,W.qo,W.n3,W.n3b,...W.at,...W.at.map(g=>g.p),...W.ap4,W.lm,W.a4,W.a4b,...W.fb,W.n4,W.t5,W.a5,W.r5,W.k5,W.w5,W.n5,W.n5b,W.h6,...W.c6,...W.a6,W.n6,W.n6b];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const STEPS=[
tl=>{inn(tl,W.tk,.3,{x:300,y0:40});show(tl,W.a0,1);show(tl,W.m0,1.4);show(tl,W.a1,2);show(tl,W.rc,2.5);show(tl,W.rb0,3.4);show(tl,W.rl0,3.4);show(tl,W.rb1,4);show(tl,W.rl1,4);show(tl,W.a2,4.8);inn(tl,W.ap,5.3,{x:300,y0:312});inn(tl,W.n0,6.2)},
tl=>{out(tl,keep(W.sp,W.sr,W.rj,W.n1,W.n1b),0);show(tl,W.sp,.4);W.sr.forEach((g,i)=>show(tl,g,1+i*.9));inn(tl,W.rj,4,{x:300,y0:280});inn(tl,W.n1,5);inn(tl,W.n1b,5.4)},
tl=>{out(tl,keep(W.fp,W.da,W.dap,W.db,W.dbp,W.n2,W.n2b),0);show(tl,W.fp,.4);show(tl,W.da,1.6);inn(tl,W.dap,2.4,{x:500,y0:226});show(tl,W.db,3.6);inn(tl,W.dbp,4.4,{x:500,y0:296});inn(tl,W.n2,5.6);inn(tl,W.n2b,6)},
tl=>{out(tl,keep(W.ha,W.hm,W.ll,W.q,W.qf,W.qo,W.n3,W.n3b),0);show(tl,W.ha,.3);show(tl,W.hm,.3);show(tl,W.ll,.5);show(tl,W.q[0],1);show(tl,W.q[1],2);inn(tl,W.qf,3,{x:150,y0:204});show(tl,W.q[2],3.8);show(tl,W.q[3],4.8);inn(tl,W.qo,5.6,{x:150,y0:342});inn(tl,W.n3,6.4);inn(tl,W.n3b,6.8)},
tl=>{out(tl,keep(W.at,W.at.map(g=>g.p),W.ap4,W.lm,W.a4,W.a4b,W.fb,W.n4),0);W.at.forEach((g,i)=>{show(tl,g,.4+i*.9);inn(tl,g.p,.8+i*.9,{x:[105,300,495][i],y0:90})});W.ap4.forEach((a,i)=>show(tl,a,1.2+i*.9));show(tl,W.a4,3);inn(tl,W.lm,3.4,{x:300,y0:170});show(tl,W.a4b,4.2);W.fb.forEach((p,i)=>inn(tl,p,4.6+i*.7,{x:300,y0:250+i*50}));inn(tl,W.n4,6.8)},
tl=>{out(tl,keep(W.t5,W.a5,W.r5,W.k5,W.w5,W.n5,W.n5b),0);inn(tl,W.t5,.3,{x:300,y0:50});show(tl,W.a5,.9);show(tl,W.r5,1.3);inn(tl,W.k5,2.4,{x:300,y0:215});inn(tl,W.w5,3.6,{x:300,y0:265});inn(tl,W.n5,5);inn(tl,W.n5b,5.4)},
tl=>{out(tl,keep(W.h6,W.c6,W.a6,W.n6,W.n6b),0);inn(tl,W.h6,.3,{x:300,y0:50});W.c6.forEach((p,i)=>{show(tl,W.a6[i],.9+i*1);inn(tl,p,1.3+i*1,{x:300,y0:140+i*80})});inn(tl,W.n6,5);inn(tl,W.n6b,5.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if the model's reply is not what your app expects?",h:"Model output is only text",b:`<p>Our bot reads the ticket <b>"I was charged twice this month."</b> and must reply with a <b>category</b> and an <b>urgency</b>.</p><p>It replies with a misspelled category and a word where a number belongs. The app uses it as it is.</p>`,k:"Never trust the shape of model output.",f:"The categories and the reply are examples."},
{t:"Schema",tag:"STEP 1",q:"How does the app notice a bad shape?",h:"Schema validation",b:`<p>A <b>schema</b> is a list of the fields you expect, their types and allowed values. The app <b>validates</b> the reply: it checks each rule.</p><p>Here two rules fail, so the reply is rejected.</p>`,k:"Check the shape in code before using the reply.",f:"Getting the model to follow a schema in the first place is covered in Structured outputs."},
{t:"Filters",tag:"STEP 2",q:"What about the content of the text?",h:"Content filters",b:`<p>A right shape can still hold text you must not show. A <b>content filter</b> scans text for things like personal data, unsafe language or leaked rules.</p><p>Our bot also drafts a reply to the customer. The first draft has a card number, so it is blocked.</p>`,k:"Check what the text says, not only its shape.",f:"Real filters range from simple patterns to models and are not perfect."},
{t:"Retry",tag:"STEP 3",q:"What do you do when a check fails?",h:"Retry on invalid",b:`<p>Call the model again and include the <b>error</b>: what was wrong and what is allowed. Models can often fix their own mistake when told.</p><p>Here the second reply passes the check.</p>`,k:"Send the error back so the model can fix it.",f:"A retry is not guaranteed to work."},
{t:"Limit",tag:"STEP 4",q:"What if it keeps failing?",h:"A limit and a fallback",b:`<p>Set a <b>retry limit</b>, here two. Each retry costs tokens and time.</p><p>When the limit is reached, use a <b>fallback</b>: a safe default message, a person, or a log entry for review.</p>`,k:"Cap the retries, then fail safely.",f:"The limit of two is an example."},
{t:"Not enough",tag:"STEP 5",q:"Does a valid reply mean a correct one?",h:"Valid is not the same as correct",b:`<p>A reply of <b>"bug"</b> passes every rule above, but our ticket is about billing. The model was wrong in a way a schema cannot see.</p><p>Wrong answers need other checks, such as test sets and human review.</p>`,k:"Validation checks form. Correctness needs more.",f:"Why models state wrong things is covered in Hallucination."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"What reaches the app now?",h:"Only checked output",b:`<p>Our corrected reply is parsed, checked against the schema after one retry, scanned by the filter and stored as a <b>billing</b> ticket with urgency <b>4</b>.</p><p>If it had kept failing, the fallback would have run.</p>`,k:"Parse, check, filter, retry within a limit, then fall back."}];
const LEARN=["Why output must be checked","How a schema check works","What content filters do","How retry on invalid works","Why retries need a limit","Why valid is not correct"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The shape is right, but the answer can still be wrong",1,"Right. A schema checks form, not truth."],["The reply is always correct",0,"No. A wrong value in the right shape passes a schema."],["The reply is safe to show to anyone",0,"No. Content checks are a separate step."]];
