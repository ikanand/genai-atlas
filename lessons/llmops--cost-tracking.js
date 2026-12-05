/* Running example: a support assistant whose monthly model bill is $1,240. All spend numbers and rates are examples. */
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
const $f=v=>"$"+Math.round(v).toLocaleString("en-US");
const SC=()=>{
const s1=[P(300,70,"Monthly model invoice (example)",{fs:15,icon:"receipt",k:"warn"}),NUM(300,160,0,1240,$f,{fs:44}),T(300,215,"One number for the whole company."),A(300,245,300,300),P(300,330,"no feature, model or user shown",{fs:14,icon:"x",k:"bad"}),T(300,400,"The invoice only says how much was spent in total."),T(300,424,"It cannot say who or what spent it.")];
const s2=[CODE(40,60,520,["user         u-17","feature      summarize","model        model-large","input        3,000 tokens","output         500 tokens"],"One logged call (example)"),T(300,250,"Every call is logged with labels: user, feature and model."),A(300,285,300,320),CODE(40,330,520,["3,000 x $1 per million  = $0.003","  500 x $4 per million  = $0.002","cost of this call       = $0.005"],"Cost = tokens x price (example rates)"),T(300,470,"The token counts come from the usage field of each response."),T(300,494,"Price lists are applied by you, once, when the call is logged.")];
const pf=PN(40,50,520,300,"Spend by feature, this month (example)","bar-chart-3");
const fb=[BAR(70,150,110,260,"Chat",620,1240,"#b9cdea",$f),BAR(70,215,110,260,"Summaries",410,1240,"#fde68a",$f),BAR(70,280,110,260,"Search",210,1240,"#cfe5b4",$f)];
const s3=[pf,fb,T(300,395,"Add up the logged costs and group them by feature."),T(300,419,"Chat 620 + Summaries 410 + Search 210 = $1,240."),T(300,443,"The same logs can be grouped by user or by model.")];
const pm=PN(40,50,520,300,"Spend by model, this month (example)","cpu");
const mb=[BAR(70,150,130,240,"model-large",890,1240,"#e0b052",$f),BAR(70,215,130,240,"model-small",350,1240,"#cfe5b4",$f)];
const s4=[pm,mb,P(300,290,"Summaries use model-large: $410",{fs:14,icon:"search",k:"warn"}),T(300,395,"Grouping by model shows the large model costs most."),T(300,419,"Now there is something specific to check: do simple"),T(300,443,"summaries really need the large model?")];
const s5=[PN(40,50,520,300,"Budget for this month (example)","wallet"),BAR(70,190,0,400,"",1240,1500,"#e0b052",$f),LN(390,165,390,215,{stroke:BAD,dash:1}),T(390,152,"alert at 80%",{fs:12.5,fill:BAD}),LN(470,165,470,215,{stroke:EDGE,sw:2.5}),T(470,240,"budget $1,500",{fs:12.5,fill:TXT,wt:700}),P(300,300,"$1,240 of $1,500 spent, 83%",{fs:14,icon:"gauge",k:"warn"}),T(300,400,"A budget is a spending limit you choose per month,"),T(300,424,"per team or per feature. The alert line is set lower"),T(300,448,"than the limit so people have time to react.")];
const ln=[70,230,390,530],nm=[["Gateway","server",BLUE],["Cost log","database",GREENBG],["Alert","bell",AMBER],["Team","users",BLUE]];
const s6=[nm.map((c,i)=>P(ln[i],60,c[0],{fs:14,icon:c[1],fill:c[2]})),ln.map(x=>LIFE(x,90,440)),MSG(70,230,150,"log call, $0.005"),MSG(230,390,215,"spend is 83%",{k:"bad"}),MSG(390,530,280,"notify the team",{k:"bad"}),MSG(530,70,350,"switch to model-small",{k:"ok"}),T(300,480,"The alert fires before the budget is gone."),T(300,504,"People act while there is still money left.")];
const s7=[P(300,60,"Invoice $1,240",{fs:16,icon:"receipt",k:"warn"}),A(300,88,300,125),P(300,155,"Logged per call: user, feature, model",{fs:14,icon:"tags"}),A(300,183,300,220),P(300,250,"Summaries on model-large: $410",{fs:14,icon:"search",k:"warn"}),A(300,278,300,315),P(300,345,"Budget $1,500 with alert at 80%",{fs:14,icon:"bell",k:"info"}),A(300,373,300,410),P(300,440,"Spend is explained and watched",{fs:14,icon:"circle-check",k:"ok"}),T(300,510,"A total became a breakdown with a limit and an alert.")];
return [s1,s2,s3,s4,s5,s6,s7]};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Where did the money go?",h:"One invoice, no breakdown",b:`<p>Our support assistant calls a model all day. This month the invoice says <b>$1,240</b>.</p><p>Nobody knows which feature, model or user caused it, so nobody knows what to change.</p>`,k:"A total cost cannot tell you where to save.",f:"All spend numbers in this lesson are examples."},
{t:"Cost per call",tag:"STEP 1",q:"How do we find out who spent it?",h:"Log the cost of every call, with labels",b:`<p>Each model response says how many <b>input tokens</b> and <b>output tokens</b> it used. Multiply by the price per token to get the cost of the call.</p><p>Save it with labels: user, feature and model.</p>`,k:"Cost = tokens x price, stored with labels for every call.",f:"Rates are examples ($1 and $4 per million tokens). Use your provider's price list."},
{t:"Per feature",tag:"STEP 2",q:"What can we do with these records?",h:"Group the spend by feature",b:`<p>Add up the logged costs of each feature. Chat cost $620, summaries $410 and search $210.</p><p>The three parts add up to the $1,240 on the invoice, so nothing is missing.</p>`,k:"Labels let you split one total into parts that add up."},
{t:"Per model",tag:"STEP 3",q:"Which choice made the cost?",h:"Group by model as well",b:`<p>The same records, grouped by model, show that <b>model-large</b> cost $890 and <b>model-small</b> $350.</p><p>The summaries feature runs on the large model, so we have a first thing to check.</p>`,k:"Group by user, feature and model to find what to question."},
{t:"Budget",tag:"STEP 4",q:"How do we stop surprises next month?",h:"Set a budget and an alert line",b:`<p>A <b>budget</b> is the most you agree to spend in a period. Ours is $1,500 a month.</p><p>An <b>alert</b> line at 80% warns the team before the limit is reached.</p>`,k:"A budget is a number; an alert is the early warning."},
{t:"Alert",tag:"STEP 5",q:"Who is told, and how?",h:"The alert reaches the team in time",b:`<p>Each logged call adds to the running total. When it passes 80%, the alert system messages the team.</p><p>They can switch simple jobs to the smaller model or set a limit per feature.</p>`,k:"Alerts turn a cost report into an action while it still matters."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So where did the $1,240 go?",h:"The spend is explained and watched",b:`<p>Every call was logged with its cost. Grouping showed that summaries on the large model were a big share.</p><p>A budget and an alert now watch the total every day.</p>`,k:"Log, group, budget, alert: cost tracking in four moves."}];
const LEARN=["Why a total bill is not enough","How to compute the cost of one call","How grouping by feature splits the total","How grouping by model finds a choice to check","What a budget and an alert are","How an alert leads to action"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Log tokens and cost of each call with user, feature and model labels",1,"Right. Labelled records can be grouped to answer any who or what question."],["Read the monthly invoice more carefully",0,"No. The invoice only has the total."],["Ask each team to estimate its own spend",0,"No. Estimates drift; logged numbers do not."]];
const STEPS=N.map((_,i)=>tl=>runStep(i,tl));
