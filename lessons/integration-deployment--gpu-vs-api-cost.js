const OKB="#cfe5b4",REDB="#fde9d6",AMS="#b4561c",AMT="#7a3410",GT="#2c4a17";
let A=[];
const R=g=>{A.push(g);return g};
const P=(g,x,y)=>{S(g,{x,y});g._y=y;return R(g)};
const T=(x,y,s,o={})=>R(txt(svg,x,y,s,{fs:12.5,fill:MUTE,a:"middle",...o}));
const sh=(tl,g,at)=>tl.fromTo(g,{autoAlpha:0,y:(g._y||0)+12},{autoAlpha:1,y:g._y||0,duration:.5,ease:"power2.out"},at);
const okp=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:OKB,stroke:GOOD,tc:GT,ic:GOOD}),x,y);
const bad=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic||"x",fill:REDB,stroke:BAD,tc:BAD,ic:BAD}),x,y);
const amb=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:AMBER,stroke:AMS,tc:AMT,ic:AMT}),x,y);
const blu=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:BLUE,stroke:EDGE}),x,y);
const pap=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic}),x,y);
const drk=(s,x,y,ic,fs)=>P(pill(svg,s,{fs:fs||13.5,icon:ic,fill:DARK,stroke:EDGE,tc:PAPER,ic:PAPER}),x,y);
const ARW=(x1,y1,x2,y2,o)=>R(arrow(svg,x1,y1,x2,y2,o));
const PN=(x,y,w,h,t,ic,o)=>R(panel(svg,x,y,w,h,t,ic,o));
const BX=(x,y,w,h,o)=>R(box(svg,x,y,w,h,o));
const RC=(p,x,y,w,h,fill,o={})=>mk("rect",{x,y,width:w,height:h,rx:o.rx??5,fill,stroke:o.stroke,"stroke-width":o.sw},p);
const run=(tl,prev,items,t0=.6,gap=.55)=>{out(tl,prev,0);items.forEach((g,i)=>sh(tl,g,t0+i*gap))};
/* Running example: an app using 40 million tokens a day. All prices and speeds are examples: API $1 per million tokens, one GPU server $60 per day making up to 129.6 million tokens a day. */
const lst=(p,x,y,items,ic,col)=>{const g=mk("g",{});svg.appendChild(g);items.forEach((s,i)=>{const e=iconEl(ic,17);e.setAttribute("x",x);e.setAttribute("y",y+i*44-10);e.setAttribute("color",col);g.appendChild(e);txt(g,x+26,y+i*44+4,s,{fs:12.5,wt:600})});return R(g)};
function buildWorld(){resetWorld();A=[];W.s=[];
const b0=BX(60,100,480,190);const g0=mk("g",{});svg.appendChild(g0);R(g0);txt(g0,84,138,"Monthly API bill (example)",{fs:13,fill:MUTE,wt:600});W.c0=txt(g0,84,205,"$0",{fs:50,wt:700});txt(g0,84,252,"40 million tokens a day × $1 per million × 30 days",{fs:12.5,fill:MUTE});
W.s[0]=[b0,g0,pap("Would our own GPU be cheaper?",300,345,"server",14),T(300,395,"Providers charge per token. A GPU server is rented per hour.",{wt:600}),T(300,418,"Two different ways to pay; which is cheaper depends on use.")];
const ch=PN(30,80,540,330,"Cost per day, by tokens per day (examples)","line-chart");const cg=mk("g",{});svg.appendChild(cg);R(cg);
mk("line",{x1:90,y1:350,x2:540,y2:350,stroke:EDGE,"stroke-width":1.6},cg);mk("line",{x1:90,y1:150,x2:90,y2:350,stroke:EDGE,"stroke-width":1.6},cg);
txt(cg,90,368,"0",{fs:12,fill:MUTE,a:"middle"});txt(cg,293,368,"60",{fs:12,fill:MUTE,a:"middle"});txt(cg,530,368,"130",{fs:12,fill:MUTE,a:"middle"});txt(cg,310,392,"million tokens a day",{fs:12,fill:MUTE,a:"middle"});
W.la=mk("line",{x1:90,y1:350,x2:530,y2:160,stroke:"#1d4ed8","stroke-width":3},svg);R(W.la);W.lg=mk("line",{x1:90,y1:262,x2:530,y2:262,stroke:"#b45309","stroke-width":3},svg);R(W.lg);
const dotb=mk("circle",{cx:293,cy:262,r:7,fill:BAD,stroke:"#fff","stroke-width":2.5},svg);R(dotb);
W.s[1]=[ch,cg,W.la,T(130,200,"API: pay per token",{fs:13,fill:"#1d4ed8",wt:700,a:"start"}),W.lg,T(530,252,"own GPU: $60 a day, flat",{fs:13,fill:"#b45309",wt:700,a:"end"}),dotb,bad("break-even: 60 million a day",395,318,"target",12.5),T(300,435,"Below the crossing, per-token is cheaper. Above it, the GPU wins.",{wt:600}),T(300,458,"But the GPU line stops at one server's capacity: 129.6 million a day.")];
const p2=PN(30,80,540,170,"One GPU server, 24 hours (busy about 30%)","clock");const cells=mk("g",{});svg.appendChild(cells);R(cells);
for(let i=0;i<24;i++)RC(cells,48+(i%12)*42,128+Math.floor(i/12)*40,38,32,i>=8&&i<=14?OKB:"#efe6d8",{stroke:EDGE,sw:1.2});txt(cells,48,222,"green: serving requests   grey: idle but still billed",{fs:12.5,fill:MUTE});
const p2b=PN(30,265,540,205,"Cost per million tokens (example)","coins");const ug=mk("g",{});svg.appendChild(ug);R(ug);
W.ub=[["100% busy",.463],["50% busy",.926],["30% busy",1.543]].map(([l,v],i)=>{const g=mk("g",{});ug.appendChild(g);const y=330+i*42;txt(g,46,y+14,l,{fs:13,wt:700});RC(g,150,y,300,20,"#efe6d8");g.f=RC(g,150,y,0,20,v<1?GOOD:BAD);g.t=txt(g,540,y+15,"$0.00",{fs:13.5,wt:700,a:"end"});g.v=v;return g});
const apil=mk("line",{x1:300,y1:316,x2:300,y2:448,stroke:"#1d4ed8","stroke-width":2,"stroke-dasharray":"5 4"},ug);const apit=txt(ug,300,462,"API: $1.00",{fs:12.5,fill:"#1d4ed8",wt:700,a:"middle"});
W.s[2]=[p2,cells,p2b,ug,...W.ub];
const cA=PN(30,90,255,250,"Today: 40M a day","calendar"),cB=PN(315,90,255,250,"Growth: 100M a day","trending-up");const tA=mk("g",{});svg.appendChild(tA);R(tA);const tB=mk("g",{});svg.appendChild(tB);R(tB);
[["GPU busy: about 31%",0],["own: $1.50 per million",0],["API: $1.00 per million",0]].forEach((r,i)=>txt(tA,46,160+i*34,r[0],{fs:13,wt:i==1?700:500}));
[["GPU busy: about 77%",0],["own: $0.60 per million",0],["API: $1.00 per million",0]].forEach((r,i)=>txt(tB,331,160+i*34,r[0],{fs:13,wt:i==1?700:500}));
W.s[3]=[cA,tA,bad("API is cheaper",157,300,"x",13),cB,tB,okp("own GPU is cheaper",442,300,"check",13),T(300,375,"Break-even here is about 46% busy: $60 a day divided by $1 per million",{wt:600}),T(300,398,"is 60 million tokens, which is 46% of 129.6 million."),T(300,421,"Rent per day is divided by the tokens you actually produce.")];
const hl=PN(30,80,270,330,"Often forgotten","list-x");const hli=lst(null,48,150,["spare server for failover","room for traffic peaks","people to run and update it","monitoring and logging","model upgrades and testing"],"circle-alert","#b45309");
const hr=PN(320,80,250,330,"Per million, at 100M a day","scale");const hg=mk("g",{});svg.appendChild(hg);R(hg);
W.hb=[["API",1.0,"#6aa5d6"],["1 server, no spare",.6,GOOD],["2 servers (1 spare)",1.2,BAD]].map(([l,v,c],i)=>{const g=mk("g",{});hg.appendChild(g);const y=172+i*72;txt(g,336,y-8,l,{fs:12.5,wt:700});RC(g,336,y,150,20,"#efe6d8");g.f=RC(g,336,y,0,20,c);g.t=txt(g,336,y+40,"$0.00",{fs:13,wt:700});g.v=v;return g});
W.s[4]=[hl,hli,hr,hg,...W.hb,T(300,440,"A second server doubles rent to $120 a day: $1.20 per million at 100M.",{wt:600}),T(300,463,"People's time is real cost too; it is not in these numbers.")];
const rl=PN(30,90,255,260,"Reasons to self-host","server"),rr=PN(315,90,255,260,"Reasons to use an API","cloud");
const rli=lst(null,46,160,["data must stay in house","a custom or tuned model","steady latency, no shared limits","works inside your network"],"check","#3f7a22"),rri=lst(null,331,160,["no GPUs or engineers to run","newest models, quickly","pay only for what you use","easy to scale for spikes"],"check","#1d4ed8");
W.s[5]=[rl,rli,rr,rri,T(300,390,"Cost is only one reason. Privacy or control can decide it alone.",{wt:600}),T(300,413,"Open-weights models for self-hosting: see Open vs closed weights.")];
const fl=[blu("1. count tokens per day",300,130,"hash",14),blu("2. estimate how busy a GPU would be",300,225,"gauge",14),blu("3. add spare, peaks and people",300,320,"plus",14)];
W.s[6]=[...fl,ARW(300,152,300,200),ARW(300,247,300,295),okp("40M a day: stay on the API, check again near 100M",300,425,"circle-check",13),T(300,475,"Per-token is cheapest when use is low or uneven.",{wt:600}),T(300,498,"Per-hour wins when a GPU stays busy and you can run it well.")];
hid(A)}
const STEPS=[
tl=>{W.s[0].slice(0,2).forEach(g=>sh(tl,g,.3));count(tl,W.c0,0,1200,.8,1.6,v=>"$"+Math.round(v).toLocaleString("en-US"));[2,3,4].forEach((k,j)=>sh(tl,W.s[0][k],2.6+j*.6))},
tl=>{out(tl,W.s[0],0);sh(tl,W.s[1][0],.4);sh(tl,W.s[1][1],.4);draw(tl,W.la,1,1.2);sh(tl,W.s[1][3],1.2);draw(tl,W.lg,2.4,1.0);sh(tl,W.s[1][5],2.8);sh(tl,W.s[1][6],4);sh(tl,W.s[1][7],4.3);sh(tl,W.s[1][8],5.3);sh(tl,W.s[1][9],5.9)},
tl=>{out(tl,W.s[1],0);sh(tl,W.s[2][0],.4);sh(tl,W.s[2][1],.4);sh(tl,W.s[2][2],2);sh(tl,W.s[2][3],2.2);W.ub.forEach((b,i)=>{const at=2.8+i*.8;tl.to(b.f,{attr:{width:300*b.v/2},duration:.7},at);count(tl,b.t,0,b.v,at,.7,v=>"$"+v.toFixed(2))})},
tl=>{out(tl,W.s[2],0);W.s[3].forEach((g,i)=>sh(tl,g,.5+i*.5))},
tl=>{out(tl,W.s[3],0);sh(tl,W.s[4][0],.4);sh(tl,W.s[4][1],.6);sh(tl,W.s[4][2],2.4);sh(tl,W.s[4][3],2.4);W.hb.forEach((b,i)=>{const at=3+i*.8;tl.to(b.f,{attr:{width:150*b.v/1.2},duration:.7},at);count(tl,b.t,0,b.v,at,.7,v=>"$"+v.toFixed(2))});sh(tl,W.s[4][threeIdx()],5.8);sh(tl,W.s[4][threeIdx()+1],6.4)},
tl=>run(tl,W.s[4],W.s[5],.6,.5),
tl=>run(tl,W.s[5],W.s[6],.6,.5)];
function threeIdx(){return 7}
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Our API bill keeps growing. Should we run our own GPUs?",h:"A bill that scales with use",b:`<p>Our app uses 40 million tokens a day at $1 per million. That is $1,200 a month and it grows with every new user.</p><p>A GPU server is rented per hour, not per token. Would that be cheaper?</p>`,k:"API cost grows with use; a rented GPU costs the same busy or idle.",f:"All prices and speeds in this lesson are examples. Real ones vary widely by provider, model and hardware."},
{t:"Two cost lines",tag:"STEP 1",q:"How do the two ways of paying compare?",h:"Per-token rises, per-hour is flat",b:`<p>The API line rises with every token. A GPU server costs a flat $60 a day (example), up to what it can produce.</p><p>The lines cross at the <b>break-even</b> point: 60 million tokens a day.</p>`,k:"Break-even is where the two costs are equal."},
{t:"Utilisation",tag:"STEP 2",q:"Does the GPU cost the same whether it is busy or not?",h:"You pay for idle hours too",b:`<p><b>Utilisation</b> is the share of time the GPU does useful work. A server busy 30 percent of the day still bills all 24 hours.</p><p>Cost per million tokens falls as utilisation rises: $1.54 at 30 percent, $0.46 at 100 percent.</p>`,k:"A GPU is cheap per token only when it stays busy.",f:"The example server makes up to 129.6 million tokens a day, which is 1,500 tokens per second around the clock."},
{t:"Break-even",tag:"STEP 3",q:"What does that mean for our app?",h:"At 40M a day the API wins",b:`<p>At 40 million tokens a day the server would be busy only about 31 percent, so our own cost is $1.50 per million against $1.00 for the API.</p><p>At 100 million a day it would be about 77 percent busy and cost $0.60 per million.</p>`,k:"The answer depends on how much traffic you really have."},
{t:"Hidden costs",tag:"STEP 4",q:"Is the rent the whole cost?",h:"Spare capacity and people add up",b:`<p>You need a spare server in case one fails, room for peaks, monitoring, upgrades and people to run it.</p><p>With one spare server the rent doubles to $120 a day, so 100 million tokens cost $1.20 per million. That is more than the API.</p>`,k:"Count the whole system, not just the GPU rent.",f:"The cost of people's time is real but is not in these numbers."},
{t:"Other reasons",tag:"STEP 5",q:"Is cost the only reason to choose?",h:"Privacy and control also decide",b:`<p>Some teams self-host because data must stay in house, or they need a custom model or steady latency without shared limits.</p><p>Others stay on an API for the newest models and no hardware to run.</p>`,k:"Cost is one factor next to privacy, control and effort."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what should our app do?",h:"Measure, then decide",b:`<p>Count tokens per day, estimate how busy a GPU would be, then add spare capacity, peaks and people.</p><p>At 40 million a day we stay on the API and check again as traffic grows toward 100 million.</p>`,k:"Per-token wins at low or uneven use; per-hour wins at steady high use."}];
const LEARN=["Per-token vs per-hour pricing","What break-even means","Why utilisation matters","How to apply it to our traffic","What hidden costs add","When non-cost reasons decide"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["A rented GPU bills for every hour, busy or idle, so a quiet GPU costs more per token",1,"Right. That is why utilisation matters."],["GPUs always cost less than an API",0,"No. At low use the API is often cheaper."],["APIs always cost less than a GPU",0,"No. At steady high use a busy GPU can be cheaper."]];
