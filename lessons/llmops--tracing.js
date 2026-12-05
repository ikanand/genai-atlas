/* Running example: the chatbot answer to "Where is my order 1042?" takes 4.2 s. Span times are examples. */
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
const SPAN=(y,label,ind,st,du,tot,color,o={})=>{const g=reg(mk("g",{},svg));g.setAttribute("data-nc",1);txt(g,58+ind,y+5,label,{fs:o.fs||12.5,wt:600});const bx=o.bx||268,bw=o.bw||272;mk("rect",{x:bx,y:y-9,width:bw,height:18,rx:4,fill:"#efe6d8"},g);const f=mk("rect",{x:bx+bw*st/tot,y:y-9,width:0,height:18,rx:4,fill:color,stroke:EDGE,"stroke-width":1.2},g);g.anim=(tl,at)=>tl.to(f,{attr:{width:Math.max(3,bw*du/tot)},duration:.6,ease:"power2.out"},at);return g};
const SC=()=>{
const s1=[P(300,60,"User: Where is my order 1042?",{fs:15,icon:"user",k:"warn"}),A(300,88,300,150),P(300,180,"Support chatbot",{fs:16,icon:"bot",k:"info"}),A(300,208,300,270),P(300,300,"answer after 4.2 s",{fs:16,icon:"timer",k:"warn"}),
P(300,390,"one number, no breakdown",{fs:15,icon:"x",k:"bad"}),T(300,455,"Inside, the chatbot made several calls."),T(300,479,"Which one took the time is not visible.")];
const s2=[CODE(40,70,520,["name         llm call 1","start        0.4 s after the request began","duration     1.5 s","status       ok","trace_id     t-91c2   (same for the whole request)","span_id      s-02"],"One span (example)"),T(300,290,"A span is one timed step: a name, a start, a duration and a status."),T(300,314,"A trace is all the spans of one request, tied together by the trace id."),P(300,390,"trace = request, span = one step inside it",{fs:14,icon:"list-tree",k:"ok"})];
const W1=[["handle request  4.2 s",0,0,4.2,"#b9cdea"],["retrieve documents  0.3 s",16,.1,.3,"#cfe5b4"],["llm call 1  1.5 s",16,.4,1.5,"#b9cdea"],["order lookup  0.4 s",16,1.9,.4,"#fde68a"],["llm call 2  1.8 s",16,2.3,1.8,"#b9cdea"]];
const pn3=PN(40,50,520,310,"Trace of one request (example)","list-tree");
const wf=W1.map((r,i)=>SPAN(130+i*50,r[0],r[1],r[2],r[3],4.2,r[4]));
const s3=[pn3,wf,T(300,410,"A step can start other steps. They sit inside the parent's time,"),T(300,434,"like a call stack, so the picture reads as a waterfall."),T(300,458,"Each bar starts when that step starts.")];
const hl=BX(46,312,508,36,{fill:"none",stroke:BAD,flat:1,rx:8});
const s4=[K(pn3),wf.map(K),hl,P(300,400,"the slowest step: llm call 2, 1.8 s",{fs:14,icon:"timer",k:"warn"}),CODE(40,445,520,["input tokens 3,900 (it was given the order data as well)"],null,{fs:12.5})];
const ln=[80,225,375,520],nm=[["Browser","globe",BLUE],["API","server",GREENBG],["Agent","bot",BLUE],["Orders","database",AMBER]];
const s5=[nm.map((c,i)=>P(ln[i],60,c[0],{fs:14,icon:c[1],fill:c[2]})),ln.map(x=>LIFE(x,90,430)),MSG(80,225,150,"request",{}),MSG(225,375,215,"traceparent: t-91c2",{fs:11.5}),MSG(375,520,280,"traceparent: t-91c2",{fs:11.5}),MSG(520,375,345,"order data",{k:"ok"}),MSG(375,225,400,"answer",{k:"ok"}),T(300,480,"The trace id travels with every call, in a standard header named"),T(300,504,"traceparent (W3C Trace Context), so each service adds its spans.")];
const s6=[P(300,70,"Trace t-91c2",{fs:16,icon:"list-tree",k:"info"}),A(300,98,300,140),P(300,170,"Browser, API, Agent, Orders in one view",{fs:14,icon:"activity",k:"plain"}),A(300,198,300,240),P(300,270,"slowest step: llm call 2, 1.8 s",{fs:14,icon:"timer",k:"warn"}),P(300,325,"cause: 3,900 input tokens",{fs:14,icon:"coins",k:"warn"}),A(300,353,300,395),P(300,425,"fix: send only the needed order fields",{fs:14,icon:"circle-check",k:"ok"}),T(300,495,"A total time became a map of where the time went.")];
return [s1,s2,s3,s4,s5,s6]};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Which call made the answer slow?",h:"4.2 seconds, and no breakdown",b:`<p>The chatbot answered <b>"Where is my order 1042?"</b> after 4.2 seconds. That is a single number.</p><p>Inside, it searched documents, called the model, looked up the order and called the model again. Logs for each call do not show how they fit together.</p>`,k:"One total time cannot tell you which step to fix."},
{t:"Span",tag:"STEP 1",q:"How do we measure each step?",h:"A span is one timed step",b:`<p>A <b>span</b> records one step: its name, start time, duration and status. All spans of one request share a <b>trace id</b>, and together they form a <b>trace</b>.</p><p>Tracing tools like OpenTelemetry create spans around the calls you care about.</p>`,k:"A trace is a request. A span is one step inside it."},
{t:"Nested calls",tag:"STEP 2",q:"How do the steps fit together?",h:"Spans nest inside each other",b:`<p>The request span contains the document search, the first model call, the order lookup and the second model call. Each child starts and ends inside its parent.</p><p>Drawn on a time axis this is a <b>waterfall</b>.</p>`,k:"A waterfall shows order and duration of every step.",f:"The times are examples."},
{t:"Find the slow step",tag:"STEP 3",q:"Where did the time go?",h:"Read the longest bar",b:`<p>The second model call took 1.8 s, the longest step. Opening that span shows it received 3,900 input tokens.</p><p>Span details, called attributes, explain why a step was slow.</p>`,k:"Spans carry attributes such as model name and token counts."},
{t:"Trace ID end to end",tag:"STEP 4",q:"What if the request crosses several services?",h:"Pass the trace id along",b:`<p>Each service sends the trace id to the next one in a header. The standard header is called <b>traceparent</b>.</p><p>Every service records its spans under the same id, so one trace covers the whole path.</p>`,k:"Propagating the trace id joins spans from many services.",f:"The header carries more than the id (a span id and flags); simplified here."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So why was the answer slow?",h:"A map of where time went",b:`<p>Trace t-91c2 shows the whole path across four parts. The slowest step is the second model call, caused by 3,900 input tokens.</p><p>The fix is to send only the order fields the model needs.</p>`,k:"Tracing turns one total into a map you can act on."}];
const LEARN=["Why one total time is not enough","What a span and a trace are","How nested spans read as a waterfall","How attributes explain a slow step","How the trace id crosses services"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["It shows which step inside a request took the time",1,"Right. Spans break one request into timed steps."],["It makes every request faster by itself",0,"No. Tracing only shows you where to look."],["It replaces the need to log inputs and outputs",0,"No. Traces and logs work together."]];
const STEPS=N.map((_,i)=>tl=>runStep(i,tl));
