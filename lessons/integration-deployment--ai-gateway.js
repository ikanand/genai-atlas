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
/* Running example: three teams (Search, Support, Data) share two model providers. Limits, ratios and logs are examples. */
const TM=["Search","Support","Data"];
const tmY=[150,260,370];
function buildWorld(){resetWorld();A=[];W.s=[];
const apps=TM.map((t,i)=>pap(t+" app",85,tmY[i],"app-window",14));
const keys=TM.map((t,i)=>P(pill(svg,"key",{fs:12,icon:"key-round",fill:"#fde68a",stroke:AMS}),85,tmY[i]+36));
const pv=["Provider A","Provider B"].map((t,i)=>drk(t,505,190+i*120,"cloud",14));
const dir=[];TM.forEach((t,i)=>[0,1].forEach(j=>dir.push(ARW(150,tmY[i],440,190+j*120,{sw:1.6}))));
W.base=[...apps,...keys,...pv];
W.s[0]=[...apps,...keys,...pv,...dir,bad("keys in 3 places, no shared limits",300,470,"x"),T(300,515,"Each team stores provider keys and calls providers directly.",{wt:600}),T(300,538,"One buggy loop in one app can use up everyone's budget.")];
const gw=PN(215,100,170,330,"Gateway","shield",{head:OKB});
const aIn=TM.map((t,i)=>ARW(150,tmY[i],212,[190,260,330][i],{sw:1.8}));
const aOut=[0,1].map(j=>ARW(388,190+j*120+20,440,190+j*120,{sw:1.8}));
W.s[1]=[gw,...aIn.map((a,i)=>a),...aOut,T(300,250,"checks every call",{fs:13,wt:700,fill:TXT}),T(300,274,"before it goes on",{fs:13}),okp("one door in front of all models",300,490,"door-open"),T(300,530,"An AI gateway is a proxy: apps call it, and it calls the providers.",{wt:600})];
const kt=PN(40,90,520,250,"Gateway key table (example)","table-2",{head:BLUE});
const kg=mk("g",{});svg.appendChild(kg);R(kg);
txt(kg,60,150,"team key",{fs:12,fill:MUTE,wt:700});txt(kg,230,150,"identity",{fs:12,fill:MUTE,wt:700});txt(kg,380,150,"provider key",{fs:12,fill:MUTE,wt:700});
TM.forEach((t,i)=>{const y=184+i*46;RC(kg,52,y-22,496,38,i%2?PAPER:"#f3ebdd",{rx:6});txt(kg,62,y+3,"gw-"+t.toLowerCase().slice(0,3)+"-...",{fs:13.5,wt:700});txt(kg,230,y+3,t+" team",{fs:13.5});txt(kg,380,y+3,"hidden in gateway",{fs:13,fill:MUTE})});
W.s[2]=[kt,kg,amb("revoke Data's key: others unaffected",300,375,"ban"),T(300,425,"Apps hold only a gateway key that names the team.",{wt:600}),T(300,448,"Real provider keys live in one safe place: the gateway."),T(300,471,"How keys are stored and rotated: covered in Secrets management and key rotation.")];
const bp=PN(40,90,520,260,"Tokens used today (example limit 100,000 each)","gauge");
const BV=[["Search",40000,GOOD],["Support",95000,"#b45309"],["Data",100000,BAD]];
const bars=BV.map(([t,v,c],i)=>{const g=mk("g",{});svg.appendChild(g);const y=170+i*60;txt(g,60,y-8,t,{fs:13.5,wt:700});RC(g,60,y,330,18,"#e8dfd2");g.f=RC(g,60,y,0,18,c);g.t=txt(g,465,y+14,"0",{fs:13.5,wt:700,a:"end"});g.v=v;return R(g)});
W.bars=bars;
const blocked=bad("429",525,290,"x",12.5);
W.s[3]=[bp,...bars,blocked,T(300,395,"A token limit caps how many tokens a team may use in a time window.",{wt:600}),T(300,418,"Data hit its limit, so its extra calls are refused."),T(300,441,"Search and Support keep working. Limits shown are examples.")];
const lb=[blu("Deployment 1",490,190,"server",13.5),blu("Deployment 2",490,330,"server",13.5)];
W.s[4]=[drk("Gateway",110,260,"shield",14),...lb,ARW(165,258,380,200,{sw:2}),ARW(165,262,380,320,{sw:2}),T(270,200,"70%",{fs:14,wt:700,fill:TXT}),T(270,320,"30%",{fs:14,wt:700,fill:TXT}),
bad("slow",490,125,"alert-triangle",12.5),amb("send less to the slow one",300,420,"scale"),T(300,470,"The gateway spreads calls over copies of the same model.",{wt:600}),T(300,493,"Covered in Load balancing and autoscaling and Model routing and fallbacks."),T(300,516,"The 70 and 30 percent split is an example.")];
const lg=PN(30,90,540,260,"Request log (example rows)","scroll-text");
const lgr=mk("g",{});svg.appendChild(lgr);R(lgr);
const LH=["team","model","tokens","result"];[50,170,330,440].forEach((x,i)=>txt(lgr,x,150,LH[i],{fs:12,fill:MUTE,wt:700}));
const LR=[["Search","model-a","820","200 ok"],["Support","model-a","1,450","200 ok"],["Support","model-a","0","cache hit"],["Data","model-b","0","429 limit"]];
LR.forEach((r,i)=>{const y=184+i*40;RC(lgr,40,y-20,520,34,i%2?PAPER:"#f3ebdd",{rx:6});[50,170,330,440].forEach((x,j)=>txt(lgr,x,y+3,r[j],{fs:13,wt:j==3?700:500,fill:j==3?(r[3]=="200 ok"?GOOD:r[3]=="cache hit"?"#1d4ed8":BAD):TXT}))});
W.s[5]=[lg,lgr,amb("cache hit: no provider call",170,395,"zap"),blu("every call is logged",430,395,"scroll-text"),T(300,445,"The gateway sees every call, so it can cache repeats and count tokens.",{wt:600}),T(300,468,"Caching ideas: covered in Prompt cache vs semantic cache.")];
const ap2=TM.map((t,i)=>pap(t,60,tmY[i]-20,null,13));
const g2=PN(150,100,180,260,"Gateway","shield",{head:OKB});const chk=["keys","limits","balance","cache","logs"];
const cg=mk("g",{});svg.appendChild(cg);R(cg);chk.forEach((c,i)=>{const y=162+i*38;txt(cg,170,y+4,c,{fs:14,wt:700});const ic=iconEl("check",16);ic.setAttribute("x",290);ic.setAttribute("y",y-8);ic.setAttribute("color",GOOD);cg.appendChild(ic)});
W.s[6]=[...ap2,ARW(105,130,146,200,{sw:1.8}),ARW(105,240,146,240,{sw:1.8}),ARW(105,350,146,280,{sw:1.8}),g2,cg,ARW(334,230,400,200,{sw:1.8}),ARW(334,290,400,320,{sw:1.8}),drk("Provider A",480,190,"cloud",13),drk("Provider B",480,330,"cloud",13),okp("shared control for every team",300,420,"sparkles"),T(300,470,"Trade-off: the gateway is one more hop and must itself be kept running.",{wt:600}),T(300,493,"Run several copies of it.")];
hid(A)}
const STEPS=[
tl=>{W.s[0].forEach((g,i)=>sh(tl,g,.3+(i<9?i*.12:(i-9)*.2+1.5)))},
tl=>{out(tl,W.s[0].filter(g=>!W.base.includes(g)),0);W.s[1].forEach((g,i)=>sh(tl,g,.6+i*.3))},
tl=>{out(tl,[...W.base,...W.s[1]],0);W.s[2].forEach((g,i)=>sh(tl,g,.6+i*.5))},
tl=>{out(tl,W.s[2],0);W.s[3].forEach((g,i)=>sh(tl,g,.6+Math.min(i,4)*.12));W.bars.forEach((b,i)=>{const at=1.4+i*.8;tl.to(b.f,{attr:{width:330*b.v/100000},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.7,v=>Math.round(v).toLocaleString("en-US"))})},
tl=>{out(tl,W.s[3],0);W.s[4].forEach((g,i)=>sh(tl,g,.6+i*.4))},
tl=>{out(tl,W.s[4],0);W.s[5].forEach((g,i)=>sh(tl,g,.6+i*.6))},
tl=>{out(tl,W.s[5],0);W.s[6].forEach((g,i)=>sh(tl,g,.6+i*.3))}];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What goes wrong when every team calls providers directly?",h:"Keys and limits are scattered",b:`<p>Three teams, Search, Support and Data, each keep their own provider key and call providers directly.</p><p>Keys sit in three places, no one sees total use, and one buggy loop in one app can use up everyone's budget.</p>`,k:"Direct calls leave no single place for control."},
{t:"Gateway",tag:"STEP 1",q:"Where can shared rules live?",h:"Put one proxy in front of the models",b:`<p>An <b>AI gateway</b> is a proxy server that sits between your apps and the model providers. Apps call the gateway, and the gateway calls the provider.</p><p>Because every call passes through it, rules can be enforced in one place.</p>`,k:"A gateway is the one door every model call goes through."},
{t:"Keys",tag:"STEP 2",q:"How does the gateway know who is calling?",h:"Each team gets its own gateway key",b:`<p>Every app sends a <b>gateway key</b> that names its team. The gateway looks it up and finds who is calling.</p><p>The real provider keys stay inside the gateway, so you can revoke one team's key without touching the others.</p>`,k:"Identity in, provider keys hidden."},
{t:"Limits",tag:"STEP 3",q:"How do we stop one team using the whole budget?",h:"Set a token limit per team",b:`<p>The gateway counts <b>tokens</b>, the pieces of text models read and write, for each team. Data used its whole limit, so its further calls are refused with a 429 error, "too many requests".</p><p>The other teams are not affected.</p>`,k:"Per-team limits protect everyone else.",f:"The 100,000 daily limit and the usage numbers are examples."},
{t:"Balancing",tag:"STEP 4",q:"What if one model deployment is slow or busy?",h:"Spread calls across copies",b:`<p>A <b>deployment</b> is one running copy of a model. The gateway can split calls over several, and send less to one that is slow.</p><p>Here 70 percent goes to deployment 1 and 30 percent to deployment 2.</p>`,k:"The gateway can balance load behind a single address.",f:"The 70 and 30 split is an example. Details are covered later in the chapter."},
{t:"Cache and logs",tag:"STEP 5",q:"What else can a single door do?",h:"Cache repeats and log every call",b:`<p>Since the gateway sees every request, it can answer a repeated one from a <b>cache</b>, a store of earlier answers, and skip the provider.</p><p>It also writes a <b>log</b> line for each call: team, model, tokens and result.</p>`,k:"One place to save money and see what happens.",f:"Log rows are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what changed for our three teams?",h:"Shared control, one place",b:`<p>Keys are hidden, limits are per team, load is spread, repeats are cached and every call is logged. All three teams use the same door.</p><p>The price: one more hop, so the gateway must be run in several copies.</p>`,k:"Keys, limits, balancing, caching and logs in one place."}];
const LEARN=["Why direct calls get messy","What an AI gateway is","How gateway keys identify teams","How token limits work","How the gateway spreads load","What caching and logging add"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It is one place to hold keys, apply limits, balance load, cache and log",1,"Right. Every call passes through it."],["It makes the model smarter",0,"No. The gateway does not change the model."],["It replaces the need for providers",0,"No. It sits in front of providers."]];
