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
/* Running example: the question "Can I return worn shoes?" sent to a store chatbot. All model replies are illustrative, not real output. */
const Q="Can I return worn shoes?";
function buildWorld(){resetWorld();GS=[];
let g=mkG();GS.push(g);
P(g,Q,300,50,{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
let c=card(g,30,100,260,150);txt(c,50,132,"Chatbot of shop A",{fs:15,wt:700});txt(c,50,164,"\"No. Worn items cannot",{fs:14});txt(c,50,186,"be returned.\"",{fs:14});txt(c,50,222,"short and strict",{fs:13,fill:MUTE});
c=card(g,310,100,260,150);txt(c,330,132,"Chatbot of shop B",{fs:15,wt:700});txt(c,330,164,"\"Of course! Tell me more",{fs:14});txt(c,330,186,"about your shoes :)\"",{fs:14});txt(c,330,222,"chatty and loose",{fs:13,fill:MUTE});
P(g,"same question, same kind of model",300,300,{fs:14,icon:"circle-alert",...BADP});
note(g,300,360,["What the model writes depends on more than the","question. Four kinds of input decide it."],{fs:14});
note(g,300,420,["(The replies here are made-up examples.)"],{fs:12.5});
/* 1 instructions */
g=mkG();GS.push(g);
c=card(g,30,40,540,150);txt(c,50,70,"Instructions (hidden from the customer)",{fs:14,wt:700,fill:"#1d4ed8"});
txt(c,50,104,"You are the support bot of shop A.",{fs:14});txt(c,50,128,"Follow the returns policy: unworn items only.",{fs:14});txt(c,50,152,"Answer in one short sentence.",{fs:14});
arrow(g,300,200,300,244);
P(g,Q,300,276,{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
arrow(g,300,300,300,344);
c=card(g,30,350,540,90);txt(c,50,382,"Reply",{fs:14,wt:700,fill:GOOD});txt(c,50,412,"\"No. Worn items cannot be returned.\"",{fs:14.5});
note(g,300,480,["Instructions tell the model who it is and what rules to follow.","(Covered in System prompt.)"],{fs:13.5});
/* 2 examples */
g=mkG();GS.push(g);
c=card(g,30,40,540,200);txt(c,50,70,"Examples (a question and the reply we want)",{fs:14,wt:700,fill:"#b4561c"});
txt(c,50,106,"Q: Can I return unopened socks?",{fs:14});txt(c,50,130,"A: Yes. Within 30 days. [policy 2]",{fs:14,fill:GOOD,wt:700});
txt(c,50,172,"Q: Can I return a damaged coat?",{fs:14});txt(c,50,196,"A: Yes. Send a photo first. [policy 5]",{fs:14,fill:GOOD,wt:700});
txt(c,50,226,"(example policy text)",{fs:12,fill:MUTE});
P(g,Q,300,290,{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});arrow(g,300,314,300,350);
c=card(g,30,356,540,90);txt(c,50,388,"Reply copies the pattern",{fs:14,wt:700,fill:GOOD});txt(c,50,418,"A: No. Worn items are not accepted. [policy 3]",{fs:14.5});
note(g,300,486,["Examples show the model the shape of a good answer.","(Covered in Few-shot examples.)"],{fs:13.5});
/* 3 history */
g=mkG();GS.push(g);
c=card(g,30,40,540,230);txt(c,50,70,"Conversation history (sent again with every call)",{fs:14,wt:700,fill:"#1d4ed8"});
P(g,"user",90,112,{fs:12.5,w:44,...AMBP});txt(c,130,117,"I bought shoes 3 days ago.",{fs:14});
P(g,"bot",90,156,{fs:12.5,w:44,...DK});txt(c,130,161,"Thanks. What can I help with?",{fs:14});
P(g,"user",90,200,{fs:12.5,w:44,...AMBP});txt(c,130,205,Q,{fs:14,wt:700});
txt(c,50,254,"The model keeps no memory; the app resends this list.",{fs:12.5,fill:MUTE});
arrow(g,300,278,300,318);
c=card(g,30,324,540,100);txt(c,50,356,"Reply uses the history",{fs:14,wt:700,fill:GOOD});txt(c,50,388,"\"Your shoes are 3 days old, but worn items cannot be returned.\"",{fs:13});
note(g,300,466,["Earlier turns give the model context it cannot guess.","(Covered in Stateless calls and conversation history.)"],{fs:13.5});
/* 4 settings */
g=mkG();GS.push(g);
c=card(g,30,40,540,250);txt(c,50,70,"Settings (numbers, not text)",{fs:14,wt:700,fill:"#7c3aed"});
[["temperature","0.2","how much the pick varies"],["max_tokens","60","longest reply allowed"],["stop","\"###\"","text that ends the reply"]].forEach(([a,b,d],i)=>{const y=112+i*56;P(g,a,130,y,{fs:14,...BLUEP,w:130});P(g,b,268,y,{fs:14,w:60,...AMBP});txt(c,320,y+5,d,{fs:13.5,fill:MUTE})});
txt(c,50,272,"They do not add words. They change how the reply is picked.",{fs:12.5,fill:MUTE});
c=card(g,30,320,260,110);txt(c,50,350,"temperature 0.2",{fs:14,wt:700});txt(c,50,378,"\"No. Worn items cannot",{fs:13.5});txt(c,50,398,"be returned.\"",{fs:13.5});
c=card(g,310,320,260,110);txt(c,330,350,"temperature 1.5",{fs:14,wt:700});txt(c,330,378,"\"Unfortunately worn shoes",{fs:13.5});txt(c,330,398,"fall outside our policy.\"",{fs:13.5});
note(g,300,470,["Same words in, a different pick. Settings are covered next,","starting with Temperature. (Replies are examples.)"],{fs:13.5});
/* 5 together */
g=mkG();GS.push(g);
[["Instructions","shield","who the bot is, the rules",AMBP],["Examples","list","the shape of a good reply",AMBP],["History","messages-square","what was said before",AMBP],["Question",null,Q,AMBP]].forEach(([a,ic,d,o],i)=>{const y=60+i*58;const k=card(g,30,y-24,320,48);txt(k,46,y-3,a,{fs:14,wt:700});txt(k,46,y+14,d,{fs:12,fill:MUTE})});
mk("rect",{x:30,y:36,width:320,height:224,rx:12,fill:"none",stroke:"#b4561c","stroke-width":2,"stroke-dasharray":"7 5"},g);
txt(g,190,284,"one block of text the model reads",{fs:12.5,fill:MUTE,a:"middle",wt:600});
arrow(g,350,148,400,148);
c=card(g,404,100,166,96);P(g,"model",487,128,{fs:14,icon:"brain",...DK});txt(c,420,170,"settings pick",{fs:12.5,fill:"#7c3aed",wt:700});txt(c,420,186,"the next token",{fs:12.5,fill:"#7c3aed",wt:700});
arrow(g,487,200,487,240);
c=card(g,404,244,166,60);txt(c,420,280,"Reply",{fs:14,wt:700,fill:GOOD});
note(g,300,360,["Text inputs set what the model is asked.","Settings set how the answer is chosen."],{fs:14});
note(g,300,420,["Change one input at a time to see its effect."],{fs:13.5});
/* 6 solved */
g=mkG();GS.push(g);
P(g,Q,300,46,{fs:14,icon:"message-square",fill:AMBER,stroke:"#b4561c"});
[["Instructions","shop A rules: unworn only","\"No. Worn items cannot be returned.\""],["Examples","pattern with policy number","\"No. Worn items are not accepted. [policy 3]\""],["History","knows shoes are 3 days old","\"Your shoes are 3 days old, but worn items...\""],["Settings","low temperature","same words every time, steady"]].forEach(([a,b,r],i)=>{const y=86+i*96;const k=card(g,30,y,540,84);txt(k,48,y+28,a,{fs:14.5,wt:700});txt(k,160,y+28,b,{fs:13,fill:MUTE});txt(k,48,y+60,r,{fs:13.5,wt:600,fill:GOOD})});
note(g,300,490,["Same question, different answers: each input has a job."],{fs:14});
hid(GS.flatMap(kids));
}
const NSTEP=7;
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do two chatbots answer the same question so differently?",h:"Same question, two answers",b:`<p>We ask "Can I return worn shoes?" to two shop chatbots. Shop A gives a short, strict reply. Shop B is chatty and loose.</p><p>Both use a similar model. So what else shapes the answer?</p>`,k:"The question alone does not decide the reply.",f:"The two replies are made-up examples."},
{t:"Instructions",tag:"STEP 1",q:"What tells the bot who it is?",h:"Instructions set the role and rules",b:`<p><b>Instructions</b> are text the app adds before the question. They say who the bot is, which rules to follow and how long to answer.</p><p>The customer never sees them, but the model reads them first.</p>`,k:"Instructions set role, rules and style.",f:"Example wording. Details are covered in System prompt."},
{t:"Examples",tag:"STEP 2",q:"How can we show the style we want?",h:"Examples show the pattern",b:`<p>Instead of describing a good answer, we can paste two <b>examples</b>: a question and the reply we want.</p><p>The model tends to continue the pattern, so the new reply copies the same shape.</p>`,k:"Examples teach the format by showing it.",f:"Policy numbers are invented. Covered in Few-shot examples."},
{t:"History",tag:"STEP 3",q:"How does it know what was said before?",h:"History gives context",b:`<p>The <b>conversation history</b> is the list of earlier messages. The model remembers nothing between calls, so the app sends the whole list again each time.</p><p>That is how the reply can mention that the shoes are 3 days old.</p>`,k:"Earlier turns are part of the input.",f:"Covered in Stateless calls and conversation history."},
{t:"Settings",tag:"STEP 4",q:"Is everything the model sees text?",h:"Settings change how the reply is picked",b:`<p><b>Settings</b> are numbers in the request, such as <b>temperature</b>, <b>max_tokens</b> and <b>stop</b>. They do not add words.</p><p>They control how the model picks each next token and when it stops.</p>`,k:"Settings steer the picking, not the prompt.",f:"The two replies are examples. Each setting gets its own lesson."},
{t:"Together",tag:"STEP 5",q:"How do all four fit in one request?",h:"One block of text plus settings",b:`<p>Instructions, examples, history and the question are joined into one block of text. The model reads it all.</p><p>The settings then decide how the reply is picked from what the model predicts.</p>`,k:"Text sets what is asked; settings set how it is chosen.",f:"Simplified: real APIs send these parts as separate fields, and the model sees them as one token sequence."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So why did the two bots differ?",h:"Each input has a job",b:`<p>Shop A wrote strict instructions and used low temperature. Shop B gave loose instructions. Same question, different answers.</p><p>When a reply is wrong, ask which of the four inputs to change.</p>`,k:"Debug a reply by changing one input at a time."}];
const LEARN=["Why replies differ","What instructions do","What examples do","What history does","What settings do","How the parts combine"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Only the question decides the reply",0,"No. Instructions, examples, history and settings all shape it."],["Instructions, examples, history and settings all shape the reply",1,"Right. Four kinds of input work together."],["Temperature adds words to the prompt",0,"No. Settings are numbers that change how the reply is picked."]];
const STEPS=Array.from({length:NSTEP},(_,i)=>tl=>{if(i>0)out(tl,kids(GS[i-1]),0,.4);kids(GS[i]).forEach((k,j)=>tl.to(k,{autoAlpha:1,duration:.5},.5+j*(i==0?.5:.5)));});
