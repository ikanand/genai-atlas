/* Running example: 20 requests to a chat assistant, times in seconds. The times are examples; the averages and percentiles are computed from them. */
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
const LAT=[1.0,1.0,1.1,1.1,1.2,1.2,1.2,1.3,1.3,1.4,1.4,1.5,1.5,1.6,1.6,1.7,1.8,1.9,7.5,9.5];
const SC=()=>{
const s1=[P(300,70,"Dashboard: average latency 2.1 s",{fs:15,icon:"gauge",k:"ok"}),T(300,125,"That looks fine."),A(300,155,300,205),P(300,235,"Users: it sometimes takes 8 seconds",{fs:15,icon:"message-circle",k:"bad"}),T(300,310,"Both are true. The average is a single number,"),T(300,334,"and it cannot show a few very slow requests."),T(300,380,"Latency is the time from sending a request"),T(300,404,"until the answer is complete.")];
const pn=PN(40,50,520,390,"20 requests, fastest on the left (example)","bar-chart-3");
const bars=LAT.map((l,i)=>{const g=reg(mk("g",{},svg));mk("rect",{x:50+i*25,y:410-l*28,width:18,height:l*28,rx:3,fill:l>5?"#e8a06a":"#b9cdea",stroke:EDGE,"stroke-width":1.3},g);return g});
const axis=T(300,430,"each bar is one request, height is seconds",{fs:12});
const avg=LN(44,351.5,556,351.5,{stroke:BAD,dash:1});const avgT=T(160,336,"average 2.1 s",{fs:12.5,fill:BAD,wt:700});
const s2=[pn,bars,axis,avg,avgT,T(300,470,"18 of the 20 requests are faster than the average."),T(300,494,"The two slow ones pull it up, so it describes nobody."),T(300,518,"Average = sum of all times / 20 = 41.8 / 20 = 2.1 s.")];
const p50=P(250,300,"P50 = 1.4 s",{fs:13,k:"ok"}),p95=P(420,170,"P95 = 7.5 s",{fs:13,k:"warn"});
const s3=[K(pn),bars.map(K),K(axis),p50,LN(284,314,284,368,{stroke:GOOD,sw:2}),p95,LN(480,184,505,195,{stroke:"#b4561c",sw:2}),T(300,470,"Sort the times, then pick by position. P50 is the middle:"),T(300,494,"half of requests are this fast or faster. P95 is the time"),T(300,518,"that 19 of 20 requests stay within. P stands for percentile.")];
const pt=PN(40,50,520,300,"Same 20 requests, four numbers (example)","table-2");
const rows=ROWS(60,110,480,52,[["Average",{p:"2.1 s",k:"plain"},"hides the slow ones"],["P50",{p:"1.4 s",k:"ok"},"a typical request"],["P95",{p:"7.5 s",k:"warn"},"1 request in 20 is slower"],["P99",{p:"9.5 s",k:"bad"},"1 request in 100 is slower"]],[70,190,310],{head:["number","value","what it tells you"],kinds:["none","ok","warn","bad"]});
const s4=[pt,rows,T(300,395,"P95 is the number to watch: it shows what the unlucky"),T(300,419,"users see, without being only the single worst case."),T(300,443,"With 20 requests P99 is just the slowest; real dashboards use thousands.",{fs:12.5})];
const pc=PN(40,50,520,300,"Chance that a page is slow (example)","layers");
const cb=[BAR(70,150,170,230,"1 call per page",5,30,"#b9cdea",v=>Math.round(v)+"%"),BAR(70,215,170,230,"5 calls per page",22.6,30,"#e8a06a",v=>Math.round(v)+"%")];
const s5=[pc,cb,T(300,290,"Each call is slow 5% of the time and calls are independent.",{fs:12.5}),T(300,395,"Pages and agents make many calls. The page is slow when any"),T(300,419,"one is slow: 1 - 0.95 x 0.95 x 0.95 x 0.95 x 0.95 = 23%."),T(300,443,"This is tail latency: the slowest few percent hurt a lot.")];
const s6=[CODE(40,60,520,["target        P95 under 3.0 s",["today         P95 7.5 s","bad"],["status        over target","bad"]],"Latency target for the chat feature (example)"),A(300,230,300,275),P(300,305,"find the slow 5% in the traces",{fs:14,icon:"list-tree",k:"info"}),A(300,333,300,375),P(300,405,"fix, then watch P95 again",{fs:14,icon:"circle-check",k:"ok"}),T(300,475,"A target is a number you agree on, per feature."),T(300,499,"Interactive chat may allow more or less than autocomplete.")];
const s7=[P(300,60,"Average 2.1 s looked fine",{fs:15,icon:"gauge",k:"ok"}),A(300,88,300,125),P(300,155,"P50 1.4 s, P95 7.5 s, P99 9.5 s",{fs:14,icon:"bar-chart-3",k:"warn"}),A(300,183,300,220),P(300,250,"Target: P95 under 3 s",{fs:14,icon:"target",k:"info"}),A(300,278,300,315),P(300,345,"Slow requests found and fixed",{fs:14,icon:"circle-check",k:"ok"}),T(300,415,"The users' 8 seconds are now visible on the dashboard."),T(300,439,"Watch percentiles, not only the average.")];
return [s1,s2,s3,s4,s5,s6,s7]};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do users complain when the dashboard looks fine?",h:"The average says 2.1 s, users say 8 s",b:`<p>Our chat assistant's dashboard shows an <b>average</b> latency of 2.1 seconds. Latency is the time until the answer is complete.</p><p>Yet some users wait about 8 seconds and complain.</p>`,k:"A dashboard number can look fine while real users wait."},
{t:"Average",tag:"STEP 1",q:"Where do the slow requests go?",h:"The average hides a few slow requests",b:`<p>Here are 20 requests. 18 finish in under 2 seconds and 2 take 7.5 and 9.5 seconds.</p><p>Adding all times and dividing by 20 gives 2.1 s, which matches almost nobody.</p>`,k:"An average mixes fast and slow requests into one number.",f:"The 20 times are made-up examples."},
{t:"Percentile",tag:"STEP 2",q:"What should we measure instead?",h:"Sort the times and pick a position",b:`<p>A <b>percentile</b> sorts the times and picks the value that a share of requests stay within. <b>P50</b>, the median, is 1.4 s.</p><p><b>P95</b> is 7.5 s: 19 of the 20 requests finished within that time.</p>`,k:"P95 means 95% of requests were this fast or faster."},
{t:"Reading P95",tag:"STEP 3",q:"Which numbers do we look at together?",h:"Read the numbers side by side",b:`<p>P50 shows the typical request: 1.4 s. P95 shows that 1 request in 20 is slower than 7.5 s. <b>P99</b> is the same idea for 1 in 100.</p><p>The distance between P50 and P95 tells you how uneven the service is.</p>`,k:"Typical is P50, unlucky is P95, rare is P99.",f:"With only 20 requests, P99 is just the slowest one. Real dashboards use thousands of requests."},
{t:"Tail latency",tag:"STEP 4",q:"Why does a slow 5% matter so much?",h:"One slow call makes the whole page slow",b:`<p>The <b>tail</b> is the slowest few percent of requests. A page or agent often makes several calls.</p><p>If each call is slow 5% of the time, a page with 5 calls is slow 23% of the time.</p>`,k:"Many calls per request turn a small tail into a common problem.",f:"The 23% assumes the calls are independent. Real calls are often related."},
{t:"Targets",tag:"STEP 5",q:"What number should we aim for?",h:"Agree a target and watch it",b:`<p>Pick a target for each feature, such as <b>P95 under 3 seconds</b> for chat. Our P95 is 7.5 s, so we are over target.</p><p>The traces of the slowest requests show what to fix.</p>`,k:"A target turns a percentile into a pass or fail check.",f:"The 3 second target is an example. Choose yours from how the feature is used."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So why did users wait?",h:"The slow 5% is now visible",b:`<p>The average of 2.1 s hid P95 of 7.5 s. With percentiles on the dashboard, the users' 8 seconds show up and have a target.</p><p>Now the team can trace and fix those requests.</p>`,k:"Watch percentiles, not only the average."}];
const LEARN=["Why an average can mislead","What a percentile is","How to read P50, P95 and P99","What tail latency is","How to set a latency target"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["It shows how slow the slowest few percent of requests are",1,"Right. P95 shows what unlucky users see."],["It is always smaller than the average",0,"No. P95 is usually larger than the average when there are slow requests."],["It is the time of the single slowest request",0,"No. That is the maximum. P95 skips the slowest 5%."]];
const STEPS=N.map((_,i)=>tl=>runStep(i,tl));
