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
/* Running example: a support app sends an easy question ("Opening hours?") and a hard one ("Invoice mismatch"). Thresholds and timings are examples. */
const card=(x,y,w,h,title,l1,l2,ic)=>{const g=PN(x,y,w,h,title,ic);const t=mk("g",{});svg.appendChild(t);txt(t,x+14,y+66,l1,{fs:12.5});txt(t,x+14,y+88,l2,{fs:12.5});R(t);return [g,t]};
function buildWorld(){resetWorld();A=[];W.s=[];
W.s[0]=[pap("Opening hours?",110,150,"message-square",14),pap("Invoice mismatch",110,290,"message-square",14),drk("One large model",420,220,"brain",15),ARW(200,152,330,210),ARW(204,288,330,230),bad("every request pays the large-model price",300,380,"banknote",13),bad("if it is down, the whole app is down",300,430,"x",13),T(300,490,"An easy question does not need the biggest model.",{wt:600}),T(300,513,"And a single model is a single point of failure.")];
const rp=PN(40,80,520,190,"Routing rules (example)","git-branch");const rg=mk("g",{});svg.appendChild(rg);R(rg);
[["short, simple question","small model"],["long or complex request","large model"],["no rule matches","default model"]].forEach((r,i)=>{const y=145+i*40;RC(rg,52,y-20,496,34,i%2?PAPER:"#f3ebdd",{rx:6});txt(rg,62,y+3,"if "+r[0],{fs:13.5,wt:700});txt(rg,538,y+3,r[1],{fs:13.5,a:"end",wt:700,fill:"#1d4ed8"})});
W.s[1]=[rp,rg,pap("Opening hours?",110,330,null,14),ARW(205,330,330,330),okp("small model",440,330,"zap"),pap("Invoice mismatch",110,395,null,14),ARW(205,395,330,395),blu("large model",440,395,"brain"),T(300,455,"A router is the code that picks a model for each request.",{wt:600}),T(300,478,"Easy questions go cheap and fast; hard ones go to the strong model.")];
const c1=card(40,90,250,115,"By task","summaries: small model","reasoning: large model","list-checks"),c2=card(310,90,250,115,"By size","long input needs a model","with a big enough window","ruler"),c3=card(40,225,250,115,"By user plan","free plan: small model","paid plan: large model","users"),c4=card(310,225,250,115,"By classifier","a small model labels the","request, then rules decide","tags");
W.s[2]=[...c1,...c2,...c3,...c4,T(300,395,"You met the idea in Small vs large routing.",{wt:600}),T(300,418,"Rules are simplest. Check that they save money without hurting quality."),T(300,441,"Learned routers also exist; see the RouteLLM paper below.")];
const hp=PN(40,80,520,260,"Health checks: last 6 (every 10 s, example)","heart-pulse");const hg=mk("g",{});svg.appendChild(hg);R(hg);
const HR=[["Small model",[1,1,1,1,1,1],"healthy",GOOD],["Medium model",[1,1,2,2,1,2],"slow","#b45309"],["Large model",[1,1,0,0,0,0],"down",BAD]];
HR.forEach((r,i)=>{const y=150+i*60;txt(hg,60,y+5,r[0],{fs:13.5,wt:700});r[1].forEach((v,k)=>mk("circle",{cx:230+k*34,cy:y,r:9,fill:v==1?GOOD:v==2?"#e0b052":BAD,stroke:"#fff","stroke-width":2},hg));const p=pill(hg,r[2],{fs:12.5,fill:r[3]==GOOD?OKB:r[3]==BAD?REDB:AMBER,stroke:r[3],tc:r[3]==GOOD?GT:r[3]==BAD?BAD:AMT});S(p,{x:500,y})});
W.s[3]=[hp,hg,T(300,380,"A health check is a small test request sent to a model on a timer.",{wt:600}),T(300,403,"Green: answered quickly. Amber: answered slowly. Red: failed."),T(300,426,"Real failures in live traffic count as checks too.")];
const sA=pill(svg,"Healthy",{fs:14,icon:"heart-pulse",fill:OKB,stroke:GOOD,tc:GT,ic:GOOD}),sB=pill(svg,"Down",{fs:14,icon:"x",fill:REDB,stroke:BAD,tc:BAD,ic:BAD}),sC=pill(svg,"Testing",{fs:14,icon:"flask-conical",fill:AMBER,stroke:AMS,tc:AMT,ic:AMT});
P(sA,140,170);P(sB,460,170);P(sC,300,320);
W.s[4]=[sA,sB,sC,ARW(200,170,396,170),T(298,150,"3 failures in a row",{fs:12.5,fill:TXT,wt:700}),ARW(440,196,340,298),T(490,262,"after 30 s",{fs:12.5,fill:TXT,wt:700}),ARW(262,298,160,196),T(140,262,"test works",{fs:12.5,fill:TXT,wt:700}),amb("while Down: calls go to the backup",300,410,"arrow-right-left"),T(300,462,"This pattern is called a circuit breaker: stop calling what is failing.",{wt:600}),T(300,485,"If the test fails, wait and test again. Counts and times are examples.")];
const fp=PN(40,80,520,270,"Before trusting a fallback","clipboard-check");const fg=mk("g",{});svg.appendChild(fg);R(fg);
["Prompt and output format still work","Quality is good enough on our test set","Data rules allow this provider and region","Context window is big enough","Cost stays inside the budget"].forEach((s,i)=>{const y=150+i*38;const ic=iconEl("circle-check",18);ic.setAttribute("x",58);ic.setAttribute("y",y-9);ic.setAttribute("color",GOOD);fg.appendChild(ic);txt(fg,88,y+5,s,{fs:13.5,wt:600})});
W.s[5]=[fp,fg,T(300,395,"A backup model may answer differently, so test it before an outage.",{wt:600}),T(300,418,"Evaluating quality is covered in the evaluation chapter."),T(300,441,"Prompts may need small changes per model.")];
W.s[6]=[pap("Opening hours?",100,170,null,14),pap("Invoice mismatch",100,360,null,14),drk("Router",270,265,"git-branch",15),ARW(190,175,230,245),ARW(190,355,230,285),okp("small model",490,130,"zap"),blu("large model",490,230,"brain"),bad("down",490,275,"x",12),amb("backup model",490,390,"life-buoy"),ARW(318,255,420,138),ARW(318,265,415,228,{stroke:BAD,dash:1}),ARW(310,290,420,382),T(340,375,"failover",{fs:12.5,fill:TXT,wt:700}),okp("both questions answered, even with the large model down",300,470,"circle-check",13),T(300,520,"Pick a model per request, check health, switch when one fails.",{wt:600})];
hid(A)}
const STEPS=[
tl=>{W.s[0].forEach((g,i)=>sh(tl,g,.3+i*.5))},
tl=>run(tl,W.s[0],W.s[1],.6,.5),
tl=>run(tl,W.s[1],W.s[2],.6,.4),
tl=>run(tl,W.s[2],W.s[3],.6,.6),
tl=>run(tl,W.s[3],W.s[4],.6,.5),
tl=>run(tl,W.s[4],W.s[5],.6,.6),
tl=>run(tl,W.s[5],W.s[6],.6,.45)];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not send every request to one big model?",h:"One model for everything is costly and fragile",b:`<p>Our support app sends an easy question, "Opening hours?", and a hard one, "Invoice mismatch", to the same large model.</p><p>The easy one pays the large-model price, and if that model goes down, the whole app goes down with it.</p>`,k:"One model means paying for power you do not always need, and one point of failure."},
{t:"Routing",tag:"STEP 1",q:"How does the app choose a model for each request?",h:"A router applies rules",b:`<p>A <b>router</b> is code that picks a model for each request. Simple rules work well: a short, easy question goes to a small model, a long or complex one to a large model.</p><p>The easy question is now cheap and fast.</p>`,k:"Routing sends each request to the cheapest model that can do it.",f:"The rules shown are examples."},
{t:"Rule types",tag:"STEP 2",q:"What can a rule look at?",h:"Task, size, plan or a classifier",b:`<p>Rules can use the task, the input size, the user's plan, or a small <b>classifier</b>, a model that labels the request first.</p><p>You met the trade-off in Small vs large routing. Check that routing saves money without hurting answer quality.</p>`,k:"Start with simple rules; add a classifier only if they are not enough."},
{t:"Health checks",tag:"STEP 3",q:"How does the router know a model is down?",h:"Check each model on a timer",b:`<p>A <b>health check</b> is a small test request sent to each model at regular intervals. A model that answers fast is healthy, a slow one is slow, and one that fails is down.</p><p>Failures in real traffic count as evidence too.</p>`,k:"The router needs fresh facts about each model before it can avoid a bad one.",f:"Interval and counts are examples."},
{t:"Failover",tag:"STEP 4",q:"What happens when a model is down?",h:"Switch to a backup, and test again later",b:`<p><b>Failover</b> means sending traffic to a backup when the first choice fails. After 3 failures in a row the model is marked down.</p><p>After a pause the router tries one test request. If it works, the model is used again.</p>`,k:"Stop calling what is failing, but keep checking if it came back.",f:"3 failures and 30 seconds are example settings."},
{t:"Backup care",tag:"STEP 5",q:"Is any backup model good enough?",h:"Test the backup before you need it",b:`<p>A backup may follow the prompt differently, have a smaller context window, cost more, or sit in a region your data rules do not allow.</p><p>Test the backup on your own examples, not during the outage.</p>`,k:"A fallback you have never tested is a hope, not a plan."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happens to our two questions now?",h:"Each goes where it should",b:`<p>"Opening hours?" goes to the small model. "Invoice mismatch" goes to the large model, but it is down, so the router fails over to the backup.</p><p>Both users get an answer.</p>`,k:"Route by need, check health, fail over safely."}];
const LEARN=["Why one model is not enough","What a router does","What routing rules can use","How health checks work","How failover and circuit breakers work","What to check on a backup model"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["It sends traffic to a backup model when the first choice fails",1,"Right. The user still gets an answer."],["It makes every answer longer",0,"No. Failover only changes which model answers."],["It deletes the failing model",0,"No. The model stays, and is tested again later."]];
