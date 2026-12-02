/* Running example: a shoe shop help bot. Customer: "Can I return my shoes? I bought them 40 days ago." Shop rule (example): returns within 30 days. Reply wording is an example; real models vary. */
const reg=[];const G=()=>{const g=mk("g",{},svg);reg.push(g);return g};
function bub(p,x,y,w,lines,o={}){const h=20+lines.length*21;box(p,x,y,w,h,{fill:o.fill||PAPER,flat:true,stroke:o.stroke||EDGE});lines.forEach((s,i)=>txt(p,x+14,y+26+i*21,s,{fs:o.fs||14,fill:o.tc||TXT}));return h}
const SYS=[["You are the returns helper for a shoe shop.","ROLE","#dbe7ff"],["Returns are allowed within 30 days, if unworn.","RULES","#fde68a"],["If the case is unclear, ask for the order number.","RULES","#fde68a"],["Use 2 short sentences. End with the next step.","FORMAT","#cfe5b4"]];
function buildWorld(){resetWorld();reg.length=0;
/* persistent request scene */
W.pn=G();panel(W.pn,40,56,520,270,"One request to the model","send");
W.sys=G();box(W.sys,56,106,488,134,{fill:"#f4ece0",flat:true,stroke:MUTE});txt(W.sys,70,126,"SYSTEM PROMPT",{fs:12,fill:MUTE,wt:700});
W.empty=G();txt(W.empty,70,176,"(nothing here yet)",{fs:14,fill:MUTE});
W.sl=SYS.map((s,i)=>{const g=G();mk("rect",{x:62,y:134+i*24,width:476,height:24,rx:6,fill:s[2],"fill-opacity":.85},g);txt(g,70,151+i*24,s[0],{fs:13.5});txt(g,530,151+i*24,s[1],{fs:12,fill:MUTE,wt:700,a:"end"});return g});
W.usr=G();box(W.usr,56,252,488,60,{flat:true});txt(W.usr,70,270,"USER MESSAGE",{fs:12,fill:MUTE,wt:700});txt(W.usr,70,296,"Can I return my shoes? I bought them 40 days ago.",{fs:14});
W.a1=G();arrow(W.a1,300,334,300,362);
W.mdl=G();const m=pill(W.mdl,"LLM",{fs:16,w:50,icon:"brain",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(m,{x:300,y:380});
W.a2=G();arrow(W.a2,300,398,300,424);
const R=[["Sure! Many stores accept returns, but policies vary a","lot. Check your receipt, and let us know if you have","any other questions. Happy shopping!"],["Happy to help with your return!","Could you tell me a bit more about your order?"],["Sorry, 40 days is past our 30 day return limit, so I","cannot accept the return. If the date looks wrong, send","me your order number and I will check."],["Sorry, 40 days is past our 30 day return limit.","Next step: send me your order number if the date is wrong."]];
W.r=R.map((l,i)=>{const g=G();bub(g,40,428,520,l,{fill:i==3?"#e6f1dc":PAPER,stroke:i>1?GOOD:EDGE});return g});
const tg=(t,ic,f,s,c,x,y)=>{const g=G();const p=pill(g,t,{fs:13,icon:ic,fill:f,stroke:s,tc:c,ic:s});S(p,{x,y});return g};
W.t0a=tg("does not know our policy","x","#fde9d6",BAD,BAD,165,552);W.t0b=tg("long and vague","x","#fde9d6",BAD,BAD,440,552);
W.t2=tg("friendly, but still no policy","triangle-alert","#fde9d6","#b4561c","#7a3410",300,552);
W.t3=tg("correct: 40 days is too late","check","#cfe5b4",GOOD,"#2c4a17",300,552);
W.t4=tg("short, with a next step","check","#cfe5b4",GOOD,"#2c4a17",300,552);
W.dev=G();const dp=pill(W.dev,"developer writes it",{fs:13,icon:"code",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(dp,{x:300,y:552});
W.hide=G();const hp=pill(W.hide,"the customer never sees it",{fs:13,icon:"eye-off",fill:PAPER,stroke:EDGE});S(hp,{x:300,y:500});
/* step 5: stateless requests */
const rows=[["Request 1",[["SYSTEM",96,"#fde68a"],["USER",70,"#dbe7ff"]]],["Request 2",[["SYSTEM",96,"#fde68a"],["USER",70,"#dbe7ff"],["BOT",64,"#cfe5b4"],["USER",70,"#dbe7ff"]]],["Request 3",[["SYSTEM",96,"#fde68a"],["USER",70,"#dbe7ff"],["BOT",64,"#cfe5b4"],["USER",70,"#dbe7ff"],["BOT",64,"#cfe5b4"],["USER",70,"#dbe7ff"]]]];
W.rq=rows.map((r,i)=>{const g=G();const y=90+i*92;txt(g,40,y,r[0],{fs:13,wt:700});let x=40;r[1].forEach((c,j)=>{mk("rect",{x,y:y+12,width:c[1]-6,height:34,rx:8,fill:c[2],stroke:EDGE,"stroke-width":j==0?2.4:1.6},g);txt(g,x+(c[1]-6)/2,y+34,c[0],{fs:12.5,wt:700,a:"middle"});x+=c[1]});return g});
W.first=G();const fp=pill(W.first,"system prompt: first, every time",{fs:14,icon:"arrow-up-to-line",fill:"#fde68a",stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(fp,{x:300,y:380});
W.n1=G();txt(W.n1,300,430,"Each call starts fresh, so the system prompt is sent again.",{fs:13.5,fill:MUTE,a:"middle"});
W.n2=G();txt(W.n2,300,470,"It is the app's instructions, not a vault:",{fs:13.5,fill:MUTE,a:"middle"});txt(W.n2,300,492,"never put secrets in it.",{fs:13.5,fill:MUTE,a:"middle"});
hid(reg);
}
const PANEL=()=>[W.pn,W.sys,W.usr,W.a1,W.mdl,W.a2];
const STEPS=[
tl=>{inn(tl,W.pn,.2);inn(tl,W.sys,.5);inn(tl,W.empty,.7);inn(tl,W.usr,1.1);tl.to(W.a1,{autoAlpha:1,duration:.4},2.0);tl.to(W.mdl,{autoAlpha:1,duration:.4},2.4);tl.to(W.a2,{autoAlpha:1,duration:.4},3.0);inn(tl,W.r[0],3.6);inn(tl,W.t0a,5.4,{x:0,y0:0});inn(tl,W.t0b,5.9,{x:0,y0:0})},
tl=>{out(tl,[W.r[0],W.t0a,W.t0b],0);inn(tl,W.dev,.6);tl.to(W.sys,{keyframes:[{scale:1.03,duration:.3},{scale:1,duration:.3}],svgOrigin:"300 173"},.8);inn(tl,W.hide,2.4);tl.to(W.empty,{autoAlpha:1,duration:0},0)},
tl=>{out(tl,[W.dev,W.hide,W.empty],0);tl.to(W.sl[0],{autoAlpha:1,duration:.5},.5);tl.to(W.sl[0],{keyframes:[{scale:1.02,duration:.25},{scale:1,duration:.25}],svgOrigin:"300 146"},.6);tl.to(W.a1,{keyframes:[{opacity:.4,duration:.2},{opacity:1,duration:.2}]},1.6);inn(tl,W.r[1],2.4);inn(tl,W.t2,4.4)},
tl=>{out(tl,[W.r[1],W.t2],0);tl.to(W.sl[1],{autoAlpha:1,duration:.5},.5);tl.to(W.sl[2],{autoAlpha:1,duration:.5},1.1);inn(tl,W.r[2],3.0);inn(tl,W.t3,5.2)},
tl=>{out(tl,[W.r[2],W.t3],0);tl.to(W.sl[3],{autoAlpha:1,duration:.5},.5);inn(tl,W.r[3],2.4);inn(tl,W.t4,4.4)},
tl=>{out(tl,[...PANEL(),...W.sl,W.r[3],W.t4],0);W.rq.forEach((g,i)=>inn(tl,g,.6+i*.9));tl.to(W.first,{autoAlpha:1,duration:.5},3.8);tl.fromTo(W.first,{y:10},{y:0,duration:.5},3.8);inn(tl,W.n1,4.8);inn(tl,W.n2,5.6)},
tl=>{out(tl,[...W.rq,W.first,W.n1,W.n2],0);tl.to([...PANEL(),...W.sl],{autoAlpha:1,duration:.6},.6);tl.to(W.r[3],{autoAlpha:1,duration:.5},1.6);tl.to(W.t4,{autoAlpha:1,duration:.5},2.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the bot answer so badly?",h:"A bare question gets a generic answer",b:`<p>A customer of a shoe shop asks: <b>"Can I return my shoes? I bought them 40 days ago."</b> The model gets only that sentence.</p><p>It knows nothing about our shop, our rules or how we talk, so it gives a long, vague answer.</p>`,k:"With no instructions, the model guesses who it is and what to say."},
{t:"What it is",tag:"STEP 1",q:"Where can we put instructions that the customer does not type?",h:"The system prompt",b:`<p>A <b>system prompt</b> is text the developer sends with every request, before the customer's message. The customer never sees it.</p><p>It sets the standing instructions: who the model is, what to follow, how to answer.</p>`,k:"The system prompt is the developer's standing instructions for the model.",f:"APIs name it differently: a message with the role system, a separate system field, or a developer role. The idea is the same."},
{t:"Role",tag:"STEP 2",q:"What should the first line say?",h:"Part 1: a role",b:`<p>Start with <b>who the model is</b>: "You are the returns helper for a shoe shop."</p><p>The answer now sounds like the shop. But it still does not know our return policy, so it can only ask.</p>`,k:"A role sets voice and focus, not knowledge.",f:"Reply wording is an example. Real models phrase it differently each time."},
{t:"Rules",tag:"STEP 3",q:"How does it learn what is allowed?",h:"Part 2: rules",b:`<p>Next add the <b>rules</b>: returns are allowed within 30 days, and if the case is unclear, ask for the order number.</p><p>Now the answer uses our policy: 40 days is too late. Rules give the model the facts it cannot know.</p>`,k:"Put the rules the answer must follow in the system prompt.",f:"The 30 day rule is an example shop policy."},
{t:"Output format",tag:"STEP 4",q:"How do we control the shape of the answer?",h:"Part 3: output format",b:`<p>Last, say <b>how to reply</b>: two short sentences, ending with the next step.</p><p>The answer is the same decision, but short and useful. The format is part of the instruction, not an afterthought.</p>`,k:"Say the length, tone and shape you want in plain words."},
{t:"Placement",tag:"STEP 5",q:"Do we send it only once?",h:"First in every request",b:`<p>A model call does not remember earlier calls (covered in Stateless calls and conversation history). So the system prompt goes <b>first</b> in every request, again and again.</p><p>It is the app's instructions, not a safe: do not put secrets in it.</p>`,k:"Send the system prompt first, in every call."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what did the system prompt change?",h:"Same question, a useful answer",b:`<p>The customer's message did not change. The system prompt added a <b>role</b>, <b>rules</b> and a <b>format</b>.</p><p>The bot now says 40 days is past the limit, in two short sentences, with a next step.</p>`,k:"System prompt = role + rules + output format, sent first."}];
const LEARN=["What a system prompt is","Giving the model a role","Putting rules in it","Setting the output format","Where it goes in each request"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["Standing instructions from the developer, sent first in every request",1,"Right. It sets role, rules and format, and the customer never sees it."],["A message the customer types to start the chat",0,"No. The customer types the user message; the system prompt comes from the developer."],["A place to store secret keys safely",0,"No. Treat it as visible instructions; never put secrets in it."]];
