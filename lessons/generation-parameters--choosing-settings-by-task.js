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
/* Running example: one shop app with four jobs. The temperature values are common starting points to test, not rules; replies are illustrative. */
const TMAX=1.5;
/* dial: track from x to x+w, marker at value v */
function dial(g,x,y,w,v,col){mk("line",{x1:x,y1:y,x2:x+w,y2:y,stroke:EDGE,"stroke-width":3,"stroke-linecap":"round"},g);[0,.5,1,1.5].forEach(t=>{mk("line",{x1:x+t/TMAX*w,y1:y-6,x2:x+t/TMAX*w,y2:y+6,stroke:EDGE,"stroke-width":1.5},g);txt(g,x+t/TMAX*w,y+24,String(t),{fs:12,fill:MUTE,a:"middle"})});mk("circle",{cx:x+v/TMAX*w,cy:y,r:10,fill:col||DARK,stroke:"#fff","stroke-width":3},g)}
const JOBS=[["Extraction","file-search","read an invoice total",0,"0 to 0.2"],["Code and tools","wrench","write a tool call",0,"0 to 0.2"],["Answer from documents","book-open","answer a policy question",.2,"0 to 0.3"],["Brainstorming","lightbulb","invent product names",1,"0.8 to 1.2"]];
function buildWorld(){resetWorld();GS=[];
/* 0 */
let g=mkG();GS.push(g);
let c=card(g,30,40,540,130);txt(c,48,68,"One setting for everything: temperature 1.2",{fs:14,wt:700});
txt(c,48,98,"Same invoice, two runs: \"Total: 42.00\"",{fs:13});txt(c,48,120,"and then \"Total: about forty\"",{fs:13});
P(g,"extraction drifts",440,146,{fs:12.5,icon:"x",...BADP,w:160});
c=card(g,30,190,540,130);txt(c,48,218,"One setting for everything: temperature 0",{fs:14,wt:700});
txt(c,48,254,"Product names, ten tries: \"Swift Sole\" ten times",{fs:13});
P(g,"brainstorm is dull",440,296,{fs:12.5,icon:"x",...BADP,w:160});
note(g,300,380,["Our shop app has four jobs. They need different settings.","Temperature is the dial you met earlier."],{fs:14});
note(g,300,440,["(The replies are made-up examples.)"],{fs:12.5});
/* 1..4 job steps */
JOBS.forEach(([name,ic,job,t,rng],i)=>{g=mkG();GS.push(g);
c=card(g,30,40,540,110);P(g,name,150,66,{fs:14,icon:ic,...BLUEP,w:190});txt(c,48,114,"Job: "+job,{fs:14});txt(c,48,136,"Starting value to test: temperature "+rng,{fs:13,fill:MUTE});
dial(g,100,200,400,t,DK);P(g,"T = "+t,100+t/TMAX*400,168,{fs:13,w:50,...AMBP});
W["x"+i]=1;
if(i==0){c=card(g,30,260,540,150);txt(c,48,288,"Three runs of the same invoice",{fs:13,wt:700,fill:MUTE});["{ \"total\": 42.00 }","{ \"total\": 42.00 }","{ \"total\": 42.00 }"].forEach((s,k)=>{txt(c,48,320+k*28,"run "+(k+1),{fs:13,fill:MUTE});txt(c,120,320+k*28,s,{fs:14,wt:700,fill:GOOD})});note(g,300,450,["Extraction and classification have one right answer.","Same input should give the same output."],{fs:13.5})}
if(i==1){c=card(g,30,260,540,150);txt(c,48,288,"One wrong character breaks a tool call",{fs:13,wt:700,fill:MUTE});txt(c,48,324,"search_orders({ \"id\": 1042 })",{fs:14,wt:700,fill:GOOD});txt(c,48,360,"search_orders({ \"id\": 1042 )",{fs:14,wt:700,fill:BAD});P(g,"missing brace",470,392,{fs:12.5,...BADP,w:110});note(g,300,450,["Code and tool arguments must be exact.","Low temperature lowers the chance of a stray token."],{fs:13.5})}
if(i==2){c=card(g,30,260,540,150);txt(c,48,288,"Policy text: \"Returns are accepted within 30 days.\"",{fs:13,fill:MUTE});txt(c,48,326,"Low T: \"Returns within 30 days.\"",{fs:14,wt:700,fill:GOOD});txt(c,48,362,"High T: \"Returns take about a month.\"",{fs:14,wt:700,fill:BAD});note(g,300,450,["An answer built on retrieved documents should stay close","to them. Retrieval is covered in RAG end to end."],{fs:13.5})}
if(i==3){c=card(g,30,260,540,150);txt(c,48,288,"Ten tries at a product name",{fs:13,wt:700,fill:MUTE});["Swift Sole","Trail Cloud","Pebble Step","Urban Hare","Nimble Mile"].forEach((s,k)=>P(g,s,100+k*100,330+ (k%2)*36,{fs:12,w:s.length*7.2,...GOODP}));note(g,300,450,["Here variety is the goal. Many different ideas help,","and you pick the best one."],{fs:13.5})}
});
/* 5 table */
g=mkG();GS.push(g);
c=card(g,30,40,540,310);txt(c,48,68,"Starting points to test (not rules)",{fs:14,wt:700});
[["Job",48,"start"],["temperature",340,"end"],["risk if wrong",552,"end"]].forEach(([s,x,a])=>txt(g,x,100,s,{fs:12.5,fill:MUTE,wt:600,a}));
const risk=["wrong numbers","broken syntax","drifts from sources","dull ideas"];
JOBS.forEach(([name,ic,job,t,rng],i)=>{const y=140+i*50;txt(g,48,y,name,{fs:14,wt:700});txt(g,340,y,rng,{fs:14,a:"end"});txt(g,552,y,risk[i],{fs:13,a:"end",fill:MUTE})});
note(g,300,400,["Change one setting at a time and test on your own examples."],{fs:13.5});
note(g,300,440,["Some reasoning models restrict or fix these settings; check your model's docs."],{fs:12.5});
/* 6 solved */
g=mkG();GS.push(g);
JOBS.forEach(([name,ic,job,t,rng],i)=>{const y=40+i*104;const k=card(g,30,y,540,92);P(g,name,150,y+26,{fs:13,icon:ic,...BLUEP,w:190});txt(k,300,y+30,"T = "+(i==3?"1.0":t.toFixed?t:t),{fs:14,wt:700});dial(g,60,y+62,480,i==3?1:t,DK)});
note(g,300,480,["Same app, four requests, each with its own setting."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Is there one best setting?",h:"One setting does not fit all jobs",b:`<p>Our shop app extracts invoice totals and also brainstorms product names. At temperature 1.2 the invoice total drifts. At temperature 0 the names are all the same.</p><p>The right setting depends on the job.</p>`,k:"There is no single best setting."},
{t:"Extraction",tag:"STEP 1",q:"What about reading facts out of text?",h:"Extraction and classification: low",b:`<p>Reading an invoice total or labelling a message has one right answer. We want the same output every run.</p><p>A common start is temperature 0 to 0.2.</p>`,k:"One right answer means low variety.",f:"Starting values to test, not rules. Check them on your own examples."},
{t:"Code and tools",tag:"STEP 2",q:"What if the output must be exact code?",h:"Code and tool calls: low",b:`<p>A <b>tool call</b> is structured text the app runs, such as a function name and its arguments. One missing brace and it fails.</p><p>Keep temperature low, around 0 to 0.2.</p>`,k:"Exact text needs predictable picking.",f:"Tool calls are covered in How tool calling works."},
{t:"RAG answers",tag:"STEP 3",q:"And answers drawn from documents?",h:"Answers from documents: low",b:`<p>When the app first looks up documents and then answers from them (called <b>RAG</b>, covered later), the answer should stay close to the text.</p><p>A low value, around 0 to 0.3, keeps the wording faithful.</p>`,k:"Stay close to the source, so stay low."},
{t:"Brainstorming",tag:"STEP 4",q:"When do we want variety?",h:"Brainstorming and creative text: higher",b:`<p>For product names, many different ideas help. A higher temperature, around 0.8 to 1.2, spreads the picks.</p><p>You read the results and keep the best.</p>`,k:"When variety is the goal, turn it up.",f:"Higher values give more odd output too; filter the results."},
{t:"Cheat sheet",tag:"STEP 5",q:"Can we sum it up?",h:"A starting table",b:`<p>Low for facts, code and sources. Higher for ideas.</p><p>Change one setting at a time and test on your own examples. Often temperature alone is enough.</p>`,k:"Match the setting to what a wrong answer costs.",f:"These are common starting points, not guarantees."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"How does the shop app use this?",h:"Each request gets its own setting",b:`<p>Settings go in each request, so one app can use several. Extraction and tool calls use T near 0, policy answers use a low T, and name ideas use T near 1.</p><p>The same model now serves all four jobs.</p>`,k:"Set the dial per task, not per app."}];
const LEARN=["Why one setting fails","Extraction and classification","Code and tool calls","Answers from documents","Brainstorming","Settings per request"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Use the same temperature for every job",0,"No. Different jobs have different costs for a wrong or dull answer."],["Low for extraction and code, higher for brainstorming",1,"Right. Match variety to the job."],["High temperature makes tool calls more reliable",0,"The opposite: stray tokens can break exact output."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*.4));});
