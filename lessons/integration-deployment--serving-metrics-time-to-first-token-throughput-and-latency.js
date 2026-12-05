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
/* Running example: one chat answer of 120 tokens. All numbers are examples, not measurements. */
function buildWorld(){resetWorld();A=[];W.s=[];
const p0=PN(40,90,520,225,"Same total time, different feel","users");const g0=mk("g",{});svg.appendChild(g0);R(g0);
txt(g0,58,165,"Chat A",{fs:13.5,wt:700});RC(g0,130,150,216,24,AMBER,{stroke:EDGE,sw:1.4});RC(g0,346,150,144,24,OKB,{stroke:EDGE,sw:1.4});txt(g0,130,194,"nothing for 3 s, then fast text",{fs:12.5,fill:MUTE});
txt(g0,58,245,"Chat B",{fs:13.5,wt:700});RC(g0,130,230,22,24,AMBER,{stroke:EDGE,sw:1.4});RC(g0,152,230,338,24,OKB,{stroke:EDGE,sw:1.4});txt(g0,130,274,"starts at once, then slow text",{fs:12.5,fill:MUTE});txt(g0,500,167,"5 s",{fs:13,wt:700});txt(g0,500,247,"5 s",{fs:13,wt:700});
W.s[0]=[p0,g0,bad("one number, 'slow', hides what is wrong",300,370,"gauge",13),T(300,420,"Both chats take 5 seconds, but users complain about different things.",{wt:600}),T(300,443,"We need separate numbers for the start and for the speed.")];
const p1=PN(40,90,520,200,"The wait before the first word","timer");const g1=mk("g",{});svg.appendChild(g1);R(g1);
RC(g1,60,170,96,34,AMBER,{stroke:EDGE,sw:1.4});RC(g1,156,170,192,34,BLUE,{stroke:EDGE,sw:1.4});txt(g1,60,228,"queue 0.2 s",{fs:12.5});txt(g1,156,228,"read the prompt 0.4 s",{fs:12.5});
mk("line",{x1:348,y1:150,x2:348,y2:215,stroke:GOOD,"stroke-width":2.5},g1);txt(g1,60,262,"0 s",{fs:12,fill:MUTE});txt(g1,540,262,"1 s",{fs:12,fill:MUTE,a:"end"});
W.s[1]=[p1,g1,okp("first token at 0.6 s",420,150,"flag",13),T(300,335,"Time to first token (TTFT) is the wait until the first piece of the answer.",{wt:600}),T(300,358,"It includes waiting in line and the model reading the prompt."),T(300,381,"Chat apps feel fast when this is small.")];
const p2=PN(40,90,520,200,"After the first token","type");const g2=mk("g",{});svg.appendChild(g2);R(g2);
txt(g2,60,168,"tokens received",{fs:13,fill:MUTE,wt:600});W.c2a=txt(g2,60,214,"0",{fs:34,wt:700});txt(g2,300,168,"seconds since the first token",{fs:13,fill:MUTE,wt:600});W.c2b=txt(g2,300,214,"0.0",{fs:34,wt:700});
W.eq2=mk("g",{});svg.appendChild(W.eq2);R(W.eq2);txt(W.eq2,60,262,"120 tokens in 3.0 s",{fs:15,wt:700});
W.s[2]=[p2,g2,W.eq2,okp("40 tokens per second",300,335,"zap",14),T(300,385,"Tokens per second is how fast the answer streams after it starts.",{wt:600}),T(300,408,"A token is a small piece of text; a word is about 1 to 2 tokens.")];
const p3=PN(40,90,520,250,"End-to-end latency","sigma");const g3=mk("g",{});svg.appendChild(g3);R(g3);
txt(g3,60,165,"time to first token",{fs:14,wt:600});txt(g3,540,165,"0.6 s",{fs:15,wt:700,a:"end"});
txt(g3,60,200,"+ 120 tokens at 40 per second",{fs:14,wt:600});txt(g3,540,200,"3.0 s",{fs:15,wt:700,a:"end"});
mk("line",{x1:60,y1:218,x2:540,y2:218,stroke:EDGE,"stroke-width":1.5},g3);txt(g3,60,248,"latency for the whole answer",{fs:14,wt:700});W.c3=txt(g3,540,250,"0.0 s",{fs:20,wt:700,a:"end",fill:GOOD});
RC(g3,60,280,80,24,AMBER,{stroke:EDGE,sw:1.4});RC(g3,140,280,400,24,OKB,{stroke:EDGE,sw:1.4});txt(g3,60,324,"start",{fs:12,fill:MUTE});txt(g3,540,324,"typing",{fs:12,fill:MUTE,a:"end"});
W.s[3]=[p3,g3,T(300,385,"Latency is the total time from sending a request to receiving all of it.",{wt:600}),T(300,408,"Long answers are mostly typing time; short ones are mostly the start.")];
const p4=PN(30,80,540,300,"One server, more users (example)","users");
const rows=[[1,40],[4,32],[8,25]];W.b4=rows.map(([n,v],i)=>{const g=mk("g",{});svg.appendChild(g);R(g);const y=184+i*66;txt(g,46,y+13,n+(n==1?" user":" users"),{fs:13.5,wt:700});RC(g,130,y,330,14,"#efe6d8");g.f1=RC(g,130,y,0,14,"#6aa5d6");RC(g,130,y+22,330,14,"#efe6d8");g.f2=RC(g,130,y+22,0,14,GOOD);g.t1=txt(g,540,y+12,"0",{fs:12.5,wt:700,a:"end"});g.t2=txt(g,540,y+34,"0",{fs:12.5,wt:700,a:"end"});g.n=n;g.v=v;return g});
W.lg4=[blu("each user, tokens per second",190,130,null,12),okp("server total, tokens per second",430,130,null,12)];
W.s[4]=[p4,...W.lg4,...W.b4,T(300,420,"Throughput is the total work per second across all users.",{wt:600}),T(300,443,"More users raise throughput, but each user gets less speed."),T(300,466,"The shape is real; the exact numbers depend on model and hardware.")];
const p5=PN(30,80,540,330,"100 requests, how long each took (example)","bar-chart-3");
const cnt=[20,45,20,10,5];const hg=mk("g",{});svg.appendChild(hg);R(hg);
cnt.forEach((c,i)=>{RC(hg,60+i*90+6,340-c*3.6,78,c*3.6,i<3?"#9bb8e8":i==3?"#e0b052":"#e07f6a",{stroke:EDGE,sw:1.4});txt(hg,60+i*90+45,334,String(c),{fs:12.5,wt:700,a:"middle"});txt(hg,60+i*90+45,362,(i*2)+"-"+(i*2+2)+" s",{fs:12,fill:MUTE,a:"middle"})});
const l50=mk("line",{x1:195,y1:160,x2:195,y2:340,stroke:GOOD,"stroke-width":2,"stroke-dasharray":"5 4"},hg),l95=mk("line",{x1:420,y1:160,x2:420,y2:340,stroke:BAD,"stroke-width":2,"stroke-dasharray":"5 4"},hg);
W.s[5]=[p5,hg,okp("P50: 3 s",195,142,null,12.5),bad("P95: 8 s",420,142,null,12.5),T(300,440,"P95 means 95 of 100 requests were faster than this.",{wt:600}),T(300,463,"The slowest few show up under load, so averages hide them."),T(300,486,"More in Latency percentiles (P50, P95, P99).")];
const p6=PN(30,80,540,280,"Report card for our chat answer","clipboard-list");const g6=mk("g",{});svg.appendChild(g6);R(g6);
[["Time to first token","0.6 s","how soon it starts"],["Tokens per second","40","how fast it types"],["Latency","3.6 s","whole answer, one user"],["Throughput","200 / s","8 users together"],["P95 latency","8 s","the slow tail"]].forEach((r,i)=>{const y=150+i*40;RC(g6,42,y-22,516,34,i%2?PAPER:"#f3ebdd",{rx:6});txt(g6,54,y,r[0],{fs:13.5,wt:700});txt(g6,300,y,r[1],{fs:14,wt:700,a:"end",fill:"#1d4ed8"});txt(g6,320,y,r[2],{fs:12.5,fill:MUTE})});
W.s[6]=[p6,g6,okp("now we can say which part is slow",300,415,"search",13.5),T(300,465,"Start slow: look at TTFT. Typing slow: tokens per second.",{wt:600}),T(300,488,"Slow only for some users: look at P95 and throughput.")];
hid(A)}
const STEPS=[
tl=>{W.s[0].forEach((g,i)=>sh(tl,g,.3+i*.6))},
tl=>run(tl,W.s[0],W.s[1],.6,.6),
tl=>{out(tl,W.s[1],0);W.s[2].slice(0,2).forEach((g,i)=>sh(tl,g,.5));count(tl,W.c2a,0,120,1.2,3,v=>Math.round(v));count(tl,W.c2b,0,3,1.2,3,v=>v.toFixed(1));sh(tl,W.s[2][2],4.4);sh(tl,W.s[2][3],5);sh(tl,W.s[2][4],5.5);sh(tl,W.s[2][5],6)},
tl=>{out(tl,W.s[2],0);W.s[3].slice(0,2).forEach(g=>sh(tl,g,.5));count(tl,W.c3,0,3.6,2.4,1,v=>v.toFixed(1)+" s");sh(tl,W.s[3][2],3.8);sh(tl,W.s[3][3],4.3)},
tl=>{out(tl,W.s[3],0);W.s[4].slice(0,3).forEach((g,i)=>sh(tl,g,.5+i*.2));W.b4.forEach((b,i)=>{const at=1.2+i*1.1;sh(tl,b,at);tl.to(b.f1,{attr:{width:330*b.v/200},duration:.7},at+.2);tl.to(b.f2,{attr:{width:330*b.v*b.n/200},duration:.7},at+.4);count(tl,b.t1,0,b.v,at+.2,.7,v=>Math.round(v));count(tl,b.t2,0,b.v*b.n,at+.4,.7,v=>Math.round(v))});[6,7,8].forEach((k,j)=>sh(tl,W.s[4][k],5+j*.5))},
tl=>run(tl,W.s[4],W.s[5],.6,.5),
tl=>run(tl,W.s[5],W.s[6],.6,.5)];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Users say the model is slow. What does that mean?",h:"One word, two different problems",b:`<p>Chat A shows nothing for 3 seconds, then writes fast. Chat B starts at once, then writes slowly. Both take 5 seconds in total.</p><p>A single "slow" number cannot tell them apart.</p>`,k:"We need separate numbers for the start and for the speed.",f:"All numbers in this lesson are examples, not measurements."},
{t:"First token",tag:"STEP 1",q:"How long until the first word appears?",h:"Time to first token",b:`<p><b>Time to first token</b> (TTFT) is the wait between sending a request and seeing the first piece of the answer.</p><p>It includes time in a queue and the time the model spends reading the prompt. Here it is 0.6 s.</p>`,k:"TTFT is how fast the answer starts."},
{t:"Speed",tag:"STEP 2",q:"And once it has started?",h:"Tokens per second",b:`<p>After the first token, the answer streams. A <b>token</b> is a small piece of text.</p><p>Our answer is 120 tokens and takes 3.0 s, so the speed is 40 tokens per second.</p>`,k:"Tokens per second is how fast the answer is written."},
{t:"Latency",tag:"STEP 3",q:"How long does the whole answer take?",h:"Latency adds both parts",b:`<p><b>Latency</b> is the total time for one request. It is the time to first token plus the output tokens divided by the speed.</p><p>0.6 s plus 3.0 s gives 3.6 s.</p>`,k:"Latency = start + typing."},
{t:"Throughput",tag:"STEP 4",q:"What changes when many users share a server?",h:"Throughput and latency pull apart",b:`<p><b>Throughput</b> is the total tokens per second the server produces for all users together.</p><p>More users keep the GPU busier, so throughput rises, but each user gets fewer tokens per second.</p>`,k:"Throughput measures the server; latency measures one user's experience.",f:"The bars are example numbers. Real curves depend on the model, hardware and engine."},
{t:"P95",tag:"STEP 5",q:"Do averages tell the whole story?",h:"Look at the slow tail",b:`<p>Take 100 requests. <b>P50</b>, the median, is the time half were faster than: 3 s here. <b>P95</b> is the time 95 were faster than: 8 s.</p><p>Under load a few requests get very slow, and the average hides them.</p>`,k:"Report P50 and P95, not just the average.",f:"The histogram is an example. Percentiles are covered in Latency percentiles."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which complaint is which?",h:"Each number answers one question",b:`<p>Slow to start means a high time to first token. Slow typing means low tokens per second. Slow only at busy times points to throughput and P95.</p><p>Now Chat A and Chat B have different, measurable problems.</p>`,k:"Measure the start, the speed, the total and the tail."}];
const LEARN=["Why one 'slow' number is not enough","What time to first token is","What tokens per second is","How latency adds up","Throughput vs latency","What P50 and P95 mean"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Throughput is total tokens per second for all users; latency is the time for one request",1,"Right. They can move in opposite directions."],["They are two names for the same number",0,"No. One measures the server, the other one user's wait."],["Throughput is the time to the first token",0,"No. That is time to first token (TTFT)."]];
