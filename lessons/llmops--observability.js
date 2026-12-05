/* Running example: a support chatbot answers "Where is my order 1042?" slowly and wrongly. All numbers are examples. */
/* helpers for declarative steps: every element made by P,T,A,... is hidden at build; each step lists what it shows; the previous step's items fade out unless kept with K(el). */
const ALL=[];const reg=e=>(ALL.push(e),e);
const KS={ok:{fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD},bad:{fill:AMBER,stroke:BAD,tc:BAD,ic:BAD},warn:{fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#7a3410"},info:{fill:BLUE},dk:{fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"},green:{fill:GREENBG},plain:{}};
const BG={ok:"#e6f1dc",bad:"#fde9d6",warn:"#fdf0cf",info:"#e3ecfb",none:"#efe6d8"};
const P=(x,y,s,o={})=>{const g=reg(pill(svg,s,{...KS[o.k||"plain"],...o}));S(g,{x,y});g._x=x;g._y=y;return g};
const T=(x,y,s,o={})=>{const t=reg(txt(svg,x,y,s,{fs:13.5,fill:MUTE,a:"middle",...o}));return t};
const TL=(x,y,lines,o={})=>lines.map((s,i)=>T(x,y+i*(o.lh||23),s,o));
const A=(x1,y1,x2,y2,o={})=>{const a=reg(arrow(svg,x1,y1,x2,y2,o));a._draw=1;return a};
const PN=(x,y,w,h,title,icon,o={})=>reg(panel(svg,x,y,w,h,title,icon,o));
const BX=(x,y,w,h,o={})=>{const g=reg(mk("g",{},svg));box(g,x,y,w,h,o);return g};
const LIFE=(x,y1,y2)=>reg(mk("line",{x1:x,y1,x2:x,y2,stroke:MUTE,"stroke-width":1.5,"stroke-dasharray":"5 5"},svg));
const MSG=(x1,x2,y,label,o={})=>{const g=reg(mk("g",{},svg));mk("line",{x1,y1:y,x2,y2:y,stroke:o.k=="bad"?BAD:o.k=="ok"?GOOD:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)",...(o.dash?{"stroke-dasharray":"6 5"}:{})},g);txt(g,(x1+x2)/2,y-8,label,{fs:o.fs||12,a:"middle",wt:600,fill:o.k=="bad"?BAD:TXT});return g};
const LN=(x1,y1,x2,y2,o={})=>reg(mk("line",{x1,y1,x2,y2,stroke:o.stroke||EDGE,"stroke-width":o.sw||1.5,...(o.dash?{"stroke-dasharray":"5 4"}:{})},svg));
const ROWS=(x,y,w,rh,rows,cols,o={})=>{const out_=[];if(o.head){const g=reg(mk("g",{},svg));o.head.forEach((h,i)=>txt(g,cols[i],y+4,h,{fs:12,fill:MUTE,wt:600}));out_.push(g)}
rows.forEach((r,ri)=>{const g=reg(mk("g",{},svg));const yy=y+(o.head?26:0)+ri*rh;const kd=(o.kinds||[])[ri]||"none";mk("rect",{x,y:yy-rh/2+4,width:w,height:rh-6,rx:8,fill:BG[kd],"fill-opacity":.85},g);
r.forEach((c,i)=>{if(c&&typeof c=="object"){const p=pill(g,c.p,{fs:c.fs||12.5,...KS[c.k||"plain"]});S(p,{x:cols[i]+(c.p.length*(c.fs||12.5)*.6+22)/2,y:yy+4})}else txt(g,cols[i],yy+5,c,{fs:o.fs||13.5,wt:i==0?700:500,fill:i==0?TXT:(o.fill||TXT)})});out_.push(g)});return out_};
const BAR=(x,y,lw,bw,label,val,max,color,fmt,o={})=>{const g=reg(mk("g",{},svg));g.setAttribute("data-nc",1);txt(g,x,y+5,label,{fs:o.fs||13.5,wt:700});mk("rect",{x:x+lw,y:y-9,width:bw,height:18,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:x+lw,y:y-9,width:0,height:18,rx:5,fill:color},g);const t=txt(g,x+lw+bw+10,y+5,fmt(0),{fs:o.fs||13.5,wt:700});g.anim=(tl,at)=>{tl.to(f,{attr:{width:bw*val/max},duration:.8,ease:"power2.out"},at);count(tl,t,0,val,at,.8,v=>fmt(v))};return g};
const NUM=(x,y,from,to,fmt,o={})=>{const t=reg(txt(svg,x,y,fmt(from),{fs:o.fs||24,wt:700,a:o.a||"middle",fill:o.fill||TXT}));t.anim=(tl,at)=>count(tl,t,from,to,at,o.d||.9,fmt);return t};
const CODE=(x,y,w,lines,title,o={})=>{const g=reg(mk("g",{},svg));box(g,x,y,w,(title?40:18)+lines.length*(o.lh||21)+4,{fill:o.fill||"#fffaf3"});let yy=y+26;if(title){txt(g,x+14,yy,title,{fs:12,fill:MUTE,wt:600});yy+=24}lines.forEach(l=>{const L=typeof l=="string"?[l,""]:l;txt(g,x+14,yy,L[0],{fs:o.fs||13,wt:600,fill:L[1]=="bad"?BAD:L[1]=="ok"?GOOD:L[1]=="mute"?MUTE:TXT});yy+=o.lh||21});g.querySelectorAll("text").forEach(t=>t.setAttribute("style","white-space:pre"));return g};
const PK=(x1,y1,x2,y2,o={})=>{const g=reg(dot(svg,o.r||8,o.fill||"#e0b052"));S(g,{x:x1,y:y1});g._travel=[x1,y1,x2,y2,o.d||.9];return g};
const K=e=>({keep:e});
const flat=a=>a.flatMap(e=>Array.isArray(e)?flat(e):[e]);
let SPEC=[];
function runStep(i,tl){const cur=SPEC[i],ks=new Set(flat(cur).filter(e=>e.keep).map(e=>e.keep));
if(i>0){const pv=flat(SPEC[i-1]).map(e=>e.keep||e).filter(e=>!ks.has(e)&&!e._travel);out(tl,pv,0,.4)}
const slots=cur.reduce((n,e)=>n+(e.keep?0:1),0),gap=Math.max(.3,Math.min(.9,6.2/Math.max(1,slots)));let t=.55;
const show=(e,at)=>{if(e._travel){const q=e._travel;travel(tl,e,q[0],q[1],q[2],q[3],at,q[4])}else if(e._draw)draw(tl,e,at,.5);else{inn(tl,e,at,{x:e._x,y0:e._y||0})}if(e.anim)e.anim(tl,at+.35)};
cur.forEach(e=>{if(e.keep)return;if(Array.isArray(e)){flat(e).forEach((q,k)=>show(q,t+k*.22));t+=gap+.22*(flat(e).length-1)*.5}else{show(e,t);t+=gap}});}
function buildWorld(){resetWorld();ALL.length=0;SPEC=SC();hid(...ALL)}
const SC=()=>{
const s1=[P(300,60,"User: Where is my order 1042?",{fs:15,icon:"user",k:"warn"}),A(300,88,300,146),P(300,175,"Support chatbot",{fs:16,icon:"bot",k:"info"}),A(300,203,300,262),P(300,290,"LLM",{fs:16,icon:"brain",k:"dk",w:40}),
P(300,380,"answer: slow and wrong",{fs:15,icon:"x",k:"bad"}),P(300,435,"what happened inside? nothing was recorded",{fs:14,icon:"x",k:"bad"}),T(300,505,"The user is upset. The team has nothing to look at.")];
const s2=[CODE(40,60,520,["time        10:02:14","request_id  r-7f3a","user_id     u-204 (a code, not a name)","model       model-a, version 2","prompt      the exact text sent","answer      the exact text returned","latency_ms  9200      status  ok","tokens_in   1850      tokens_out  210"],"One log record per model call (example)"),
T(300,340,"Write one record like this for every call, in the same shape."),T(300,364,"The request_id lets you find all records of one user request."),P(300,430,"inputs, outputs, time, errors, tokens",{fs:14,icon:"list",k:"ok"})];
const s3=[PN(40,50,520,290,"Calls in the last minute (example)","activity"),
ROWS(52,100,496,46,[["r-7f3a","answer question","9,200 ms",{p:"slow",k:"warn"}],["r-7f3b","answer question","1,100 ms",{p:"ok",k:"ok"}],["r-7f3c","answer question","no reply",{p:"error 429",k:"bad"}],["r-7f3d","answer question","1,300 ms",{p:"ok",k:"ok"}]],[66,170,330,440],{head:["call","what","latency","status"],kinds:["warn","ok","bad","ok"]}),
T(300,380,"Latency is how long a call took. Log failures too, with the reason,"),T(300,404,"so a failed call is never silent.")];
const s4=[PN(40,50,520,250,"Tokens per call (example)","coins"),BAR(60,115,110,270,"r-7f3a in",1850,2000,"#b4561c",v=>Math.round(v).toLocaleString("en-US")),BAR(60,165,110,270,"r-7f3a out",210,2000,"#2f6f9f",v=>Math.round(v)),BAR(60,215,110,270,"r-7f3b in",420,2000,"#b4561c",v=>Math.round(v)),BAR(60,265,110,270,"r-7f3b out",190,2000,"#2f6f9f",v=>Math.round(v)),
T(300,350,"The API response reports these counts in its usage field."),T(300,374,"Long prompts cost more and are usually slower."),T(300,398,"Cost tracking later turns tokens into money.",{fs:12.5})];
const s5=[CODE(40,70,250,["My email is","ana@example.com,","where is order 1042?"],"What the user sent",{fs:12.5}),CODE(310,70,250,["My email is","[EMAIL],","where is order 1042?"],"What the log keeps",{fs:12.5}),
T(300,230,"Logs are copied to many tools and kept for months."),T(300,254,"So mask personal data before a record is stored,"),T(300,278,"and limit who can read logs and for how long."),T(300,330,"Detecting and masking is covered in PII redaction.",{fs:12.5})];
const s6=[P(300,60,"Search logs: request_id r-7f3a",{fs:15,icon:"search",k:"info"}),A(300,88,300,128),
P(300,160,"latency 9,200 ms, far above the others",{fs:14,icon:"timer",k:"warn"}),P(300,215,"prompt had 1,850 tokens: 14 documents pasted in",{fs:13.5,icon:"coins",k:"warn"}),P(300,270,"the answer used an old delivery policy",{fs:14,icon:"x",k:"bad"}),A(300,298,300,352),
P(300,385,"cause found: too many, partly outdated documents",{fs:14,icon:"circle-check",k:"ok"}),T(300,450,"Without the record this took guessing."),T(300,474,"With it, it took one search.")];
return [s1,s2,s3,s4,s5,s6]};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What can you do when an AI answer goes wrong?",h:"A wrong answer and nothing to look at",b:`<p>Our support chatbot got <b>"Where is my order 1042?"</b> and replied slowly with a wrong answer.</p><p>The team cannot see what the chatbot sent to the model or what came back. They can only guess.</p>`,k:"If you did not record a call, you cannot explain it later."},
{t:"What to log",tag:"STEP 1",q:"What should be recorded?",h:"One record for every model call",b:`<p><b>Observability</b> means recording enough about a running system to explain what it did. For an AI call, write the exact input and output, the time, the model version, the status and the token counts.</p><p>Give every user request a <b>request_id</b> so related records can be found together.</p>`,k:"Log inputs, outputs, timing, errors and tokens, in one fixed shape.",f:"Field names and values are examples. Your own system will use its own names."},
{t:"Latency and errors",tag:"STEP 2",q:"How do you spot a bad call?",h:"Time every call and keep the failures",b:`<p><b>Latency</b> is how long a call took. One call took 9,200 ms while the others took about a second.</p><p>One call failed with error 429 (too many requests). Failures get a record with the reason too.</p>`,k:"Slow calls and failed calls are different problems. Record both."},
{t:"Token usage",tag:"STEP 3",q:"Why was that call slow?",h:"Count the tokens",b:`<p>Every API response says how many <b>tokens</b> went in and came out. Our slow call sent 1,850 input tokens, far more than the 420 of a normal call.</p><p>More input tokens usually mean more cost and more waiting time.</p>`,k:"Token counts explain cost and often explain speed.",f:"Token numbers are examples."},
{t:"Privacy",tag:"STEP 4",q:"Is it safe to store everything?",h:"Logs can hold personal data",b:`<p>Prompts often contain emails, names and addresses. Logs get copied to dashboards and backups, so that data spreads.</p><p>Mask personal data before saving, keep logs only as long as needed and restrict who can read them.</p>`,k:"Observability must not become a data leak.",f:"Real masking uses detection tools, covered in PII redaction."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to order 1042?",h:"One search found the cause",b:`<p>The team searches for request r-7f3a. The record shows a 9,200 ms call with 1,850 input tokens.</p><p>The prompt carried 14 documents, some outdated, so the model used an old policy. Now the fix is clear.</p>`,k:"Logs turn a mystery into a search."}];
const LEARN=["Why you need records of AI calls","What to put in a log record","How latency and errors show problems","How token counts explain cost and speed","Why logs need privacy care"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Because without records you cannot explain a wrong or slow answer",1,"Right. Records let you search instead of guess."],["Because logs make the model faster",0,"No. Logging does not speed anything up; it lets you find out why something was slow."],["Because the model asks for them",0,"No. The model does not need logs; your team does."]];
const STEPS=N.map((_,i)=>tl=>runStep(i,tl));
