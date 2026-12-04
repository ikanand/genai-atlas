let GS=[];
const kids=g=>Array.from(g.children);
const mkG=p=>mk("g",{},p||svg);
const DK={fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"};
const BADP={fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD};
const GOODP={fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD};
const BLUEP={fill:"#dbe7ff",stroke:"#1d4ed8",tc:"#1e3a8a",ic:"#1d4ed8"};
const AMBP={fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"};
const P=(g,text,x,y,o)=>{const p=pill(g,text,o);S(p,{x,y});return p};
function lane(g,x,top,bot,name,icon,o){mk("line",{x1:x,y1:top+16,x2:x,y2:bot,stroke:EDGE,"stroke-width":1.5,"stroke-dasharray":"5 5"},g);return P(g,name,x,top,{fs:14,icon,...o})}
function msg(g,x1,x2,y,label,o={}){const m=mkG(g);arrow(m,x1,y,x2,y,{stroke:o.stroke});txt(m,(x1+x2)/2,y-8,label,{fs:o.fs||13,fill:o.fill||TXT,a:"middle",wt:600});if(o.sub)txt(m,(x1+x2)/2,y+17,o.sub,{fs:12,fill:MUTE,a:"middle"});return m}
function note(g,x,y,lines,o={}){const m=mkG(g);lines.forEach((s,i)=>txt(m,x,y+i*(o.lh||20),s,{fs:o.fs||13.5,fill:o.fill||MUTE,a:o.a||"middle",wt:o.wt||500}));return m}
function card(g,x,y,w,h,o={}){const m=mkG(g);box(m,x,y,w,h,{fill:o.fill||PAPER,flat:o.flat});return m}
/* horizontal bars: items [label,value,color,text] ; value 0..1 */
function bars(g,x,y,w,items,o={}){const lw=o.lw||110,bw=w-lw-70,gap=o.gap||30;items.forEach((it,i)=>{const yy=y+i*gap;txt(g,x,yy+5,it[0],{fs:o.fs||13.5,wt:700,fill:it[2]||TXT});mk("rect",{x:x+lw,y:yy-8,width:bw,height:16,rx:5,fill:"#e8dfd2"},g);mk("rect",{x:x+lw,y:yy-8,width:Math.max(2,bw*it[1]),height:16,rx:5,fill:it[2]||BLUE},g);txt(g,x+w,yy+5,it[3],{fs:o.fs||13.5,wt:700,a:"end"})})}
/* Running example: a support app with 100 requests a day, 80 easy and 20 hard. Costs are example units (small model 1, large model 10, router 0.1 per request), not real prices. */
const NREQ=100,EASY=80,HARD=20,CS=1,CL=10,CR=.1;
const ALL_LARGE=NREQ*CL,ROUTED=EASY*CS+HARD*CL+NREQ*CR;
const ESC=25,CASC=NREQ*CS+ESC*CL;
const SAVE=v=>Math.round((1-v/ALL_LARGE)*100);
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"100 requests a day",300,40,{fs:15,icon:"inbox",fill:AMBER,stroke:"#b4561c"});
let c=card(g,30,80,260,100);txt(c,48,108,"80 easy",{fs:15,wt:700,fill:GOOD});txt(c,48,134,"\"What are your opening",{fs:13});txt(c,48,154,"hours?\"",{fs:13});
c=card(g,310,80,260,100);txt(c,328,108,"20 hard",{fs:15,wt:700,fill:BAD});txt(c,328,134,"\"Why was my refund only",{fs:13});txt(c,328,154,"partly paid?\"",{fs:13});
arrow(g,300,190,300,236);
P(g,"large model for all",300,262,{fs:14,icon:"brain",...DK,w:220});
c=card(g,30,300,540,100);txt(c,48,330,"Cost per day (example units)",{fs:13,fill:MUTE,wt:600});bars(g,48,362,510,[["all large",1,BAD,String(ALL_LARGE)]],{lw:110});
note(g,300,440,["The easy 80 do not need the big, expensive model."],{fs:14});
/* 1 classify */
g=mkG();GS.push(g);
P(g,"router",300,50,{fs:14,icon:"split",...BLUEP,w:140});
c=card(g,30,90,260,230);txt(c,48,118,"Signals for easy",{fs:14,wt:700,fill:GOOD});["short question","common topic (hours)","one fact needed","answer is in a FAQ"].forEach((s,i)=>txt(c,48,152+i*30,"+ "+s,{fs:13.5}));
c=card(g,310,90,260,230);txt(c,328,118,"Signals for hard",{fs:14,wt:700,fill:BAD});["long, detailed message","several questions at once","needs reasoning over rules","money or legal impact"].forEach((s,i)=>txt(c,328,152+i*30,"+ "+s,{fs:13.5}));
note(g,300,370,["The router is a small, cheap step that reads the request","and labels it easy or hard. It can be fixed rules, a small","classifier, or a small language model."],{fs:13.5});
/* 2 flow */
g=mkG();GS.push(g);
P(g,"request",300,40,{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});arrow(g,300,62,300,100);
P(g,"router",300,122,{fs:14,icon:"split",...BLUEP,w:140});
arrow(g,250,142,150,208);arrow(g,350,142,450,208);
txt(g,120,166,"easy: "+EASY,{fs:13.5,wt:700,fill:GOOD,a:"middle"});txt(g,480,166,"hard: "+HARD,{fs:13.5,wt:700,fill:BAD,a:"middle"});
c=card(g,40,214,220,110);P(g,"small model",150,244,{fs:13,icon:"zap",...GOODP,w:160});txt(c,58,296,"cost "+CS+" each",{fs:13,fill:MUTE});txt(c,58,314,"fast",{fs:13,fill:MUTE});
c=card(g,340,214,220,110);P(g,"large model",450,244,{fs:13,icon:"brain",...DK,w:160});txt(c,358,296,"cost "+CL+" each",{fs:13,fill:MUTE});txt(c,358,314,"slower",{fs:13,fill:MUTE});
note(g,300,380,["Each request goes to the cheapest model that can handle it."],{fs:14});
note(g,300,430,["Router cost: "+CR+" per request (example)."],{fs:13});
/* 3 cascade */
g=mkG();GS.push(g);
lane(g,100,40,330,"App","bot",DK);lane(g,300,40,330,"Small","zap",GOODP);lane(g,500,40,330,"Large","brain",BLUEP);
msg(g,100,300,110,"1 ask small");
msg(g,300,100,170,"answer + check",{sub:"is it good enough?"});
P(g,"check fails",200,218,{fs:12.5,icon:"x",...BADP,w:130});
msg(g,100,500,268,"2 ask large",{sub:"only if the check failed"});
note(g,300,380,["A cascade tries the small model first and escalates when","a check says the answer is weak. The check can be a","confidence score, a rule, or a second model."],{fs:13.5});
/* 4 costs */
g=mkG();GS.push(g);
c=card(g,30,40,540,270);txt(c,48,68,"Cost per day (example units, "+NREQ+" requests)",{fs:14,wt:700});
bars(g,48,112,510,[["all large",1,BAD,String(ALL_LARGE)],["routed",ROUTED/ALL_LARGE,"#1d4ed8",String(ROUTED)],["cascade",CASC/ALL_LARGE,"#7c3aed",String(CASC)]],{lw:110,gap:36});
txt(g,48,226,"routed: 80x1 + 20x10 + 100x0.1 = "+ROUTED,{fs:13});txt(g,48,250,"cascade: 100x1 + "+ESC+" retries x10 = "+CASC,{fs:13});txt(g,48,280,"Saving: routed "+SAVE(ROUTED)+"%, cascade "+SAVE(CASC)+"%.",{fs:13.5,wt:700,fill:GOOD});
note(g,300,360,["The savings come from the share of easy requests.","If most requests were hard, there would be little to save."],{fs:13.5});
note(g,300,420,["These are example numbers. Measure your own traffic."],{fs:13});
/* 5 risks */
g=mkG();GS.push(g);
[["Misrouted hard request","A hard request sent to the small model gets a weak answer.","circle-alert"],["Extra delay","A cascade adds the small model's time before the large one.","clock"],["Needs a test set","Measure quality per route on your own examples.","clipboard-check"]].forEach(([a,b,ic],i)=>{const y=40+i*110;const k=card(g,30,y,540,98);P(g,a,170,y+28,{fs:13.5,icon:ic,...(i==0?BADP:AMBP),w:230});txt(k,48,y+70,b,{fs:13.5,fill:MUTE})});
note(g,300,400,["Routers can be learned from examples of which model","did well; see the RouteLLM paper below."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
P(g,"100 requests a day",300,40,{fs:15,icon:"inbox",fill:AMBER,stroke:"#b4561c"});
c=card(g,30,80,540,180);txt(c,48,108,"Before: all large",{fs:14,wt:700,fill:BAD});txt(c,540,108,String(ALL_LARGE)+" units",{fs:14,wt:700,a:"end",fill:BAD});
txt(c,48,150,"After: easy 80 to small, hard 20 to large",{fs:14,wt:700,fill:GOOD});txt(c,540,150,ROUTED+" units",{fs:14,wt:700,a:"end",fill:GOOD});
txt(c,48,196,"Saving: "+SAVE(ROUTED)+"% (example units)",{fs:16,wt:700});txt(c,48,226,"Hard requests still get the large model.",{fs:13.5,fill:MUTE});
note(g,300,320,["Production routing with fallbacks is covered in","Model routing and fallbacks."],{fs:13.5});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not use the best model for everything?",h:"Paying large-model prices for easy questions",b:`<p>Our support app gets ${NREQ} requests a day. ${EASY} are easy, like opening hours. ${HARD} are hard, like a partly paid refund.</p><p>Sending all to the large model costs ${ALL_LARGE} units, and most of that is wasted.</p>`,k:"Most traffic is easier than the worst case.",f:"Costs are example units, not real prices."},
{t:"Classify",tag:"STEP 1",q:"How do we tell easy from hard?",h:"A router labels each request",b:`<p>A <b>router</b> is a small, cheap step that reads a request and decides which model should handle it.</p><p>It can look at length, topic and whether reasoning is needed. It can be rules, a small classifier or a small language model.</p>`,k:"Classify first, answer second.",f:"The signals shown are typical examples."},
{t:"Routing",tag:"STEP 2",q:"What happens after the label?",h:"Easy to small, hard to large",b:`<p><b>Routing</b> sends easy requests to a small model and hard ones to a large model.</p><p>The small model costs ${CS} unit and is fast. The large costs ${CL} and is slower. The router itself costs ${CR}.</p>`,k:"Each request goes to the cheapest model that can do it.",f:"Example costs."},
{t:"Cascade",tag:"STEP 3",q:"What if we cannot tell in advance?",h:"A cascade tries small first",b:`<p>A <b>cascade</b> asks the small model first. A check decides whether the answer is good enough.</p><p>If not, the same request goes to the large model.</p>`,k:"Escalate only when the check fails.",f:"How good the check is decides how well a cascade works."},
{t:"Savings",tag:"STEP 4",q:"How much do we save?",h:"Count the units",b:`<p>Routed: ${EASY} x ${CS} + ${HARD} x ${CL} + ${NREQ} x ${CR} = ${ROUTED} units, about ${SAVE(ROUTED)}% less.</p><p>Cascade, if ${ESC} requests escalate: ${CASC} units, about ${SAVE(CASC)}% less.</p>`,k:"Savings depend on the share of easy requests.",f:`Example units and an assumed ${ESC} escalations; measure your own.`},
{t:"Risks",tag:"STEP 5",q:"What can go wrong?",h:"Misrouting and extra delay",b:`<p>A hard request sent to the small model gets a weak answer. A cascade adds the small model's time before the large one.</p><p>So test each route on your own examples before you rely on it.</p>`,k:"Cheaper only counts if quality holds.",f:"Test sets are covered in Benchmarks vs your own test set."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did our app gain?",h:"Same answers where it matters, lower bill",b:`<p>Easy requests now go to the small model; hard ones still reach the large one.</p><p>The bill drops from ${ALL_LARGE} to ${ROUTED} example units.</p>`,k:"Route by difficulty to spend the large model where it counts."}];
const LEARN=["Why one big model is wasteful","What a router does","How routing flows","What a cascade is","How savings are counted","Risks of routing"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["A router decides which model handles each request",1,"Right. It classifies difficulty first."],["Routing always improves quality",0,"No. It mainly cuts cost; quality must be tested."],["A cascade sends every request to the large model first",0,"No. It tries the small model first and escalates only if a check fails."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.45));});
