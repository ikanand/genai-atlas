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
/* Running example: "List three benefits of exercise." The reply, its token split and all counts are illustrative. */
const TK=["Exercise"," helps"," your"," heart",","," lifts"," your"," mood"," and"," improves"," sleep","."];
const MAXT=8;
/* chips: draws tokens as small boxes in rows; first `keep` coloured, the rest red/grey */
function chips(g,x,y,toks,keep,o={}){const out=[];let cx=x,cy=y;toks.forEach((t,i)=>{const w=Math.max(26,t.length*8.4+14);if(cx+w>x+(o.w||500)){cx=x;cy+=36}const gg=mkG(g);const kept=i<keep;box(gg,cx,cy,w,28,{flat:true,rx:7,fill:kept?"#cfe5b4":"#f3ded9",stroke:kept?GOOD:BAD,sw:1.5});txt(gg,cx+w/2,cy+19,t.trim()||"_",{fs:13.5,a:"middle",wt:600});out.push(gg);cx+=w+6});return out}
const REPLY="Exercise helps your heart, lifts your mood";
function buildWorld(){resetWorld();GS=[];
/* 0 problem */
let g=mkG();GS.push(g);
P(g,"List three benefits of exercise.",300,40,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
let c=card(g,30,80,540,120);txt(c,48,110,"Reply (cut off)",{fs:14,wt:700,fill:BAD});txt(c,48,144,"\"1. Exercise helps your heart, lifts your",{fs:15});txt(c,48,170,"mood and impr",{fs:15});
P(g,"cut mid-word",470,110,{fs:12.5,icon:"scissors",...BADP});
c=card(g,30,230,540,120);txt(c,48,260,"Another reply (never ends)",{fs:14,wt:700,fill:BAD});txt(c,48,294,"\"1. ... 2. ... 3. ... 4. ... 5. ... 6. ... 7. ... and so on\"",{fs:14});txt(c,48,322,"You pay for every token it keeps writing.",{fs:13,fill:MUTE});
note(g,300,400,["Two opposite problems: too short, and too long.","Two settings give us control."],{fs:14});
/* 1 max tokens */
g=mkG();GS.push(g);
P(g,"max_tokens = "+MAXT,300,44,{fs:15,...AMBP,icon:"ruler"});
c=card(g,30,80,540,170);txt(c,48,108,"The reply, one token per box (a token is a small piece of text)",{fs:13,wt:700});
W.ch1=chips(g,48,128,TK,MAXT);
W.cnt=txt(g,48,230,"tokens written: 0 of "+MAXT,{fs:14,wt:700});txt(g,562,230,"red boxes: never written",{fs:12.5,fill:BAD,a:"end"});
c=card(g,30,280,540,90);txt(c,48,310,"Result",{fs:14,wt:700,fill:BAD});txt(c,48,340,"\"Exercise helps your heart, lifts your mood\"",{fs:14.5});
note(g,300,410,["The model counts its own tokens. When the count reaches the","limit, generation stops, even in the middle of a sentence."],{fs:13.5});
note(g,300,460,["(Token split simplified: real splits differ by model.)"],{fs:12.5});
/* 2 truncated */
g=mkG();GS.push(g);
c=card(g,30,40,540,290);txt(c,48,68,"Response (simplified)",{fs:14,wt:700,fill:"#1d4ed8"});
txt(c,48,108,"text:",{fs:14,fill:MUTE});txt(c,110,108,"\"Exercise helps your heart, lifts your mood\"",{fs:13.5});
txt(c,48,150,"finish reason:",{fs:14,fill:MUTE});P(g,"length",245,146,{fs:14,w:62,...BADP});
txt(c,48,196,"If the model had finished on its own:",{fs:13,fill:MUTE});
txt(c,48,230,"finish reason:",{fs:14,fill:MUTE});P(g,"stop",245,226,{fs:14,w:50,...GOODP});
txt(c,48,290,"The name differs by provider (stop reason, finish reason).",{fs:12.5,fill:MUTE});
note(g,300,380,["\"length\" means: the limit cut it, not the model.","Always read this field before trusting the text."],{fs:14});
/* 3 sizing */
g=mkG();GS.push(g);
c=card(g,30,40,540,300);txt(c,48,68,"Same question, three limits (example sizes)",{fs:14,wt:700});
[["max 8",8,"cut off",BAD],["max 40",12,"complete, 12 tokens used",GOOD],["max 4000",12,"complete, 12 tokens used",GOOD]].forEach(([a,u,d,col],i)=>{const y=108+i*68;txt(g,48,y,a,{fs:15,wt:700});
mk("rect",{x:150,y:y-14,width:300,height:20,rx:6,fill:"#e8dfd2"},g);mk("rect",{x:150,y:y-14,width:300*Math.min(u,i==0?8:12)/(i==0?8:i==1?40:4000)*(i==2?1:1),height:20,rx:6,fill:col==GOOD?GOOD:BAD},g);
txt(g,150,y+24,d,{fs:12.5,fill:col})});
txt(g,48,322,"Bar = tokens used out of the limit.",{fs:12.5,fill:MUTE});
note(g,300,390,["max_tokens is a ceiling, not a target. A short answer","uses only what it needs, so a high limit costs nothing extra","when the model stops by itself."],{fs:13.5});
/* 4 stop strings */
g=mkG();GS.push(g);
c=card(g,30,40,540,200);txt(c,48,68,"Without a stop string",{fs:14,wt:700,fill:BAD});
txt(c,48,104,"Answer: Exercise helps your heart.",{fs:14});txt(c,48,132,"Question: Is walking exercise?",{fs:14,fill:BAD});txt(c,48,160,"Answer: Yes, it is.",{fs:14,fill:BAD});
txt(c,48,214,"The model keeps inventing more questions.",{fs:12.5,fill:MUTE});
c=card(g,30,260,540,130);txt(c,48,288,"stop = [\"Question:\"]",{fs:14,wt:700,fill:GOOD});
txt(c,48,324,"Answer: Exercise helps your heart.",{fs:14});P(g,"stopped here",440,356,{fs:12.5,icon:"circle-stop",...GOODP});
note(g,300,436,["A stop string is text that ends the reply as soon as it appears.","The stop string itself is not included in the result."],{fs:13.5});
/* 5 handling */
g=mkG();GS.push(g);
P(g,"read the finish reason",300,50,{fs:14,icon:"scan-text",...BLUEP,w:240});
arrow(g,240,76,140,126);arrow(g,360,76,460,126);
c=card(g,30,130,240,160);txt(c,48,160,"stop",{fs:15,wt:700,fill:GOOD});txt(c,48,190,"Model finished.",{fs:13.5});txt(c,48,214,"Use the text.",{fs:13.5});
c=card(g,330,130,240,160);txt(c,348,160,"length",{fs:15,wt:700,fill:BAD});txt(c,348,190,"Cut off by the limit.",{fs:13.5});txt(c,348,214,"Do not use as final.",{fs:13.5});
note(g,300,340,["When it is cut off you can:","raise max_tokens, ask for a shorter answer,","or send the text back and ask it to continue."],{fs:13.5});
note(g,300,430,["Costs and token budgets are covered in Token cost control."],{fs:13});
/* 6 solved */
g=mkG();GS.push(g);
P(g,"List three benefits of exercise.",300,40,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
c=card(g,30,80,540,200);txt(c,48,108,"max_tokens = 60, stop = [\"4.\"]",{fs:14,wt:700,fill:"#7c3aed"});
txt(c,48,144,"1. Exercise helps your heart.",{fs:14.5});txt(c,48,170,"2. It lifts your mood.",{fs:14.5});txt(c,48,196,"3. It improves sleep.",{fs:14.5});
P(g,"finish reason: stop",300,244,{fs:13,...GOODP,w:230});
note(g,300,330,["Long enough to finish, short enough to be cheap,","and it ends where we said."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const XTRA={1:tl=>{W.ch1.forEach((k,i)=>{tl.fromTo(k,{autoAlpha:0},{autoAlpha:1,duration:.25},.9+i*.28)});tl.call(()=>{W.ch1.forEach((k,i)=>{})},null,0);const o={v:0};tl.fromTo(o,{v:0},{v:MAXT,duration:MAXT*.28,ease:"none",onUpdate:()=>{W.cnt.textContent="tokens written: "+Math.round(o.v)+" of "+MAXT}},.9);}};
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we control how long the reply is?",h:"Cut off, or never ends",b:`<p>We ask "List three benefits of exercise." One reply stops in the middle of a word. Another keeps writing and we pay for every extra token.</p><p>A <b>token</b> is a small piece of text the model writes one at a time.</p>`,k:"Reply length needs a limit and an end marker.",f:"Both replies are illustrative."},
{t:"max_tokens",tag:"STEP 1",q:"How do we set a limit?",h:"max_tokens caps the length",b:`<p><b>max_tokens</b> is a setting: the most tokens the model may write in one reply. Here it is ${MAXT}.</p><p>After ${MAXT} tokens the model stops, even in the middle of a sentence.</p>`,k:"max_tokens is a hard ceiling on the reply.",f:"Some providers count tokens differently or name the field differently."},
{t:"Truncated",tag:"STEP 2",q:"How do we know it was cut off?",h:"The finish reason tells us",b:`<p>The response says why it stopped. <b>length</b> means the limit cut it. <b>stop</b> means the model finished on its own.</p><p>If you skip this field you may show half an answer as if it were whole.</p>`,k:"Check why the reply ended before you trust it.",f:"Field names and values differ by provider; check yours."},
{t:"Picking a limit",tag:"STEP 3",q:"What number should we pick?",h:"A ceiling, not a target",b:`<p>With a limit of 8 the reply is cut. With 40 or 4000 it finishes, and it uses 12 tokens either way.</p><p>So a generous limit does not make answers longer. It only protects you from runaway replies.</p>`,k:"Set the limit above what a good answer needs.",f:"Token counts are examples. The reply length itself is steered by the prompt."},
{t:"Stop strings",tag:"STEP 4",q:"Can we end the reply at a chosen place?",h:"A stop string ends the reply early",b:`<p>A <b>stop string</b> is text that ends the reply as soon as the model writes it. Here the stop string is "Question:".</p><p>The model had started to invent a new question. The reply ends before it, and the stop string is left out.</p>`,k:"Stop strings end the reply at a marker you choose.",f:"Providers allow a small number of stop strings; check the limit."},
{t:"Handling",tag:"STEP 5",q:"What does the app do when it is cut off?",h:"Branch on the finish reason",b:`<p>If the reason is stop, use the text. If it is length, treat the reply as unfinished.</p><p>Then raise the limit, ask for a shorter answer, or ask the model to continue.</p>`,k:"Cut-off replies need a plan, not a silent pass-through."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did our example get fixed?",h:"Long enough, and it ends in the right place",b:`<p>With max_tokens set to 60 and a stop string for "4.", the model lists three benefits and stops.</p><p>The finish reason is stop, so we can trust the whole answer.</p>`,k:"Use a ceiling, a stop marker and a check on the finish reason.",f:"The example reply is illustrative."}];
const LEARN=["Why length needs control","What max_tokens does","What a finish reason tells","How to pick a limit","What stop strings do","How to handle cut-off replies"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Raising max_tokens always makes answers longer",0,"No. It is a ceiling; short answers still end early."],["Finish reason length means the limit cut the reply",1,"Right. Treat that reply as unfinished."],["The stop string is included at the end of the reply",0,"No. Generation stops and the stop string is left out."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>{if(!(i==1&&W.ch1.includes(k)))tl.to(k,{autoAlpha:1,duration:.5},.5+j*.4)});if(XTRA[i])XTRA[i](tl)});
