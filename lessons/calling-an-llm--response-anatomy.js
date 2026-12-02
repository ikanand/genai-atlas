/* Running example: the reply "The capital of France is Paris." Ids, token counts and values are examples. */
function card(p,x,y,w,title,icon,lines,o={}){const lh=o.lh||18,fs=o.fs||12.5,h=38+lines.length*lh+18;const g=mk("g",{},p);panel(g,x,y,w,h,title,icon,{head:o.head});
const els=lines.map((l,i)=>{const s=Array.isArray(l)?l:[l];const t=txt(g,x+16,y+38+10+lh*(i+.75),s[0],{fs,fill:s[1]||TXT});t.style.whiteSpace="pre";return t});
g.els=els;g.h=h;g.band=(i0,i1,fill)=>{const r=mk("rect",{x:x+6,y:y+38+8+lh*i0,width:w-12,height:lh*(i1-i0+1),rx:4,fill},g);g.insertBefore(r,els[0]);return r};return g}
const show=(tl,e,at,d=.5)=>tl.to(e,{autoAlpha:1,duration:d},at);
const AM="#fde9d6",BL="#dbe7ff",IB="#1d4ed8",DK="#4b4339";
const gp=(t,o={})=>pill(svg,t,{fs:o.fs||14,icon:o.icon||"circle-check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});
const bd=(t,fs)=>pill(svg,t,{fs:fs||14,icon:"x",fill:AM,stroke:BAD,tc:BAD,ic:BAD});
const nt=(t,y,w)=>txt(svg,300,y,t,{fs:13,fill:MUTE,a:"middle",wt:w||500});
const MODEL=()=>pill(svg,"Model",{fs:16,w:60,icon:"brain",fill:DK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});
function buildWorld(){resetWorld();
/* 0 problem */
W.m0=MODEL();S(W.m0,{x:300,y:60});W.a0=arrow(svg,300,86,300,142);
W.r0=pill(svg,"The capital of France is Paris.",{fs:16,icon:"message-square",fill:"#cfe5b4",stroke:GOOD});S(W.r0,{x:300,y:170});
W.b0=[["is this the whole answer",250],["how many tokens it used",300],["which call this was",350]].map(b=>{const p=bd(b[0]);S(p,{x:300,y:b[1]});return p});
W.n0=nt("The text alone hides all of this.",410);
/* response card */
W.rq=card(svg,20,20,560,"Chat Completions response body (example)","file-json",['{','  "id": "resp-123",','  "model": "model-name",','  "choices": [','    {','      "message": {','        "role": "assistant",','        "content": "The capital of France is Paris."','      },','      "finish_reason": "stop"','    }','  ],','  "usage": {','    "prompt_tokens": 24,','    "completion_tokens": 8,','    "total_tokens": 32','  }','}'],{lh:17});
W.bCh=W.rq.band(3,11,"#fff1c2");W.bMsg=W.rq.band(5,8,"#cfe5b4");W.bFin=W.rq.band(9,9,"#fde68a");W.bUse=W.rq.band(12,16,"#d9ecc6");W.bId=W.rq.band(1,2,"#bcd3ff");
W.n1=nt("A response is JSON too: the reply plus facts about the call.",420);
/* 2 choices and message */
W.p2=pill(svg,"choices[0].message.content",{fs:14,icon:"code",fill:"#fff1c2"});S(W.p2,{x:300,y:445});
W.a2=arrow(svg,300,466,300,490);W.o2=pill(svg,"The capital of France is Paris.",{fs:14,icon:"message-square",fill:"#cfe5b4",stroke:GOOD});S(W.o2,{x:300,y:512});
W.n2=nt("choices is a list because a provider can return",548);W.n2b=nt("several answers. Usually there is just one.",570);
/* 3 finish_reason */
W.fr=mk("g",{},svg);panel(W.fr,30,30,540,250,"finish_reason: why the model stopped","flag");
[["stop","the model finished its answer",GOOD,"circle-check"],["length","hit the length limit, answer cut off","#b4561c","scissors"],["tool_calls","the model asks your app to run a function","#1d4ed8","wrench"],["content_filter","the provider blocked the output","#b91c1c","shield-alert"]].forEach((r,i)=>{const y=96+i*44;const ic=iconEl(r[3],20);ic.setAttribute("x",50);ic.setAttribute("y",y-12);ic.style.color=r[2];ic.setAttribute("stroke",r[2]);W.fr.appendChild(ic);txt(W.fr,82,y+4,r[0],{fs:14,wt:700,fill:r[2]});txt(W.fr,235,y+4,r[1],{fs:12.5,fill:TXT})});
txt(W.fr,50,262,"Value names differ between providers.",{fs:12,fill:MUTE});
W.ex3=mk("g",{},svg);box(W.ex3,30,310,540,60,{fill:"#e6f1dc"});txt(W.ex3,50,346,"stop",{fs:14,wt:700,fill:GOOD});txt(W.ex3,150,346,"The capital of France is Paris.",{fs:14});
box(W.ex3,30,386,540,60,{fill:AM});txt(W.ex3,50,422,"length",{fs:14,wt:700,fill:"#b4561c"});txt(W.ex3,150,422,"The capital of France is",{fs:14});txt(W.ex3,420,422,"cut off",{fs:13,fill:BAD,wt:700});
W.n3=nt("Second row: the length limit was set to 5 tokens (example).",476);W.n3b=nt("Always check finish_reason before showing text as complete.",500);
/* 4 usage */
W.us=mk("g",{},svg);panel(W.us,40,50,520,300,"usage: tokens counted (example numbers)","calculator");
const UR=[["prompt_tokens","input: system rule + question",24,"#b45309"],["completion_tokens","output: the reply",8,"#3f7a22"],["total_tokens","input + output",32,"#4b4339"]];
W.ub=UR.map((r,i)=>{const y=118+i*76;txt(W.us,60,y,r[0],{fs:14,wt:700});txt(W.us,60,y+18,r[1],{fs:12,fill:MUTE});mk("rect",{x:60,y:y+28,width:380,height:16,rx:5,fill:"#e8dfd2"},W.us);const f=mk("rect",{x:60,y:y+28,width:0,height:16,rx:5,fill:r[3]},W.us);const t=txt(W.us,540,y+42,"0",{fs:20,wt:700,a:"end"});return{f,t,v:r[2],w:r[2]/32*380}});
W.n4=nt("Providers bill by these counts.",392);W.n4b=nt("Cost control is covered in Token cost control.",416);
/* 5 ids */
W.ids=mk("g",{},svg);panel(W.ids,30,40,540,270,"IDs and metadata","tag");
[["id","resp-123","a name for this call: quote it in logs and support tickets","hash"],["model","model-name","the model that really answered, may be a dated version of your name","brain"],["created","1700000000","when the reply was made, as a Unix timestamp (example)","clock"]].forEach((r,i)=>{const y=104+i*66;const ic=iconEl(r[3],20);ic.setAttribute("x",50);ic.setAttribute("y",y-14);W.ids.appendChild(ic);txt(W.ids,84,y,r[0],{fs:14,wt:700,fill:IB});txt(W.ids,170,y,r[1],{fs:14,wt:600});const t=txt(W.ids,84,y+22,r[2],{fs:12,fill:MUTE});t.style.whiteSpace="pre"});
W.n5=nt("Extra fields vary by provider. Read the reference for yours.",350);
/* 6 solved */
W.h6=pill(svg,"Response JSON arrives",{fs:15,icon:"file-json",fill:BL,stroke:EDGE});S(W.h6,{x:300,y:60});
W.a6=arrow(svg,300,86,300,118);
W.c6=[["reply: The capital of France is Paris.","message-square"],["finish_reason is stop: safe to show","flag"],["usage 24 in + 8 out: logged for cost","calculator"],["id resp-123: logged for debugging","hash"]].map((r,i)=>{const p=gp(r[0],{icon:r[1]});S(p,{x:300,y:160+i*62});return p});
W.n6=nt("The app now has the text, knows it is complete, and can track cost.",440);W.n6b=nt("Next: why a second call does not remember this one (Stateless calls).",464);
W.ALL=[W.m0,W.a0,W.r0,...W.b0,W.n0,W.rq,W.bCh,W.bMsg,W.bFin,W.bUse,W.bId,W.n1,W.p2,W.a2,W.o2,W.n2,W.n2b,W.fr,W.ex3,W.n3,W.n3b,W.us,W.n4,W.n4b,W.ids,W.n5,W.h6,W.a6,...W.c6,W.n6,W.n6b];
hid(W.ALL);
}
const keep=(...k)=>W.ALL.filter(e=>!k.flat().includes(e));
const BANDS=()=>[W.bCh,W.bMsg,W.bFin,W.bUse,W.bId];
const STEPS=[
tl=>{show(tl,W.m0,.3);show(tl,W.a0,.8);inn(tl,W.r0,1.3,{x:300,y0:170});W.b0.forEach((p,i)=>inn(tl,p,2.8+i*.9,{x:300,y0:[250,300,350][i]}));inn(tl,W.n0,6)},
tl=>{out(tl,keep(W.rq,W.n1),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.rq,.6);show(tl,W.bId,1.6);show(tl,W.bCh,2.8);show(tl,W.bUse,4);inn(tl,W.n1,5.4)},
tl=>{out(tl,keep(W.rq,W.bCh,W.bMsg,W.p2,W.a2,W.o2,W.n2,W.n2b),0);tl.set([W.bId,W.bFin,W.bUse],{autoAlpha:0},0);show(tl,W.rq,.1,.1);show(tl,W.bCh,.5);show(tl,W.bMsg,1.8);inn(tl,W.p2,3,{x:300,y0:445});show(tl,W.a2,4);inn(tl,W.o2,4.4,{x:300,y0:512});inn(tl,W.n2,5.6);inn(tl,W.n2b,6)},
tl=>{out(tl,keep(W.fr,W.ex3,W.n3,W.n3b),0);tl.set(BANDS(),{autoAlpha:0},0);show(tl,W.fr,.5);show(tl,W.ex3,3.5);inn(tl,W.n3,5.4);inn(tl,W.n3b,5.9)},
tl=>{out(tl,keep(W.us,W.n4,W.n4b),0);show(tl,W.us,.5);W.ub.forEach((b,i)=>{tl.to(b.f,{attr:{width:b.w},duration:1.2},1.2+i*1.3);count(tl,b.t,0,b.v,1.2+i*1.3,1.2,v=>Math.round(v))});inn(tl,W.n4,5.6);inn(tl,W.n4b,6)},
tl=>{out(tl,keep(W.ids,W.n5),0);show(tl,W.ids,.5);inn(tl,W.n5,4.6)},
tl=>{out(tl,keep(W.h6,W.a6,W.c6,W.n6,W.n6b),0);show(tl,W.h6,.4);show(tl,W.a6,1);W.c6.forEach((p,i)=>inn(tl,p,1.6+i*1,{x:300,y0:160+i*62}));inn(tl,W.n6,6);inn(tl,W.n6b,6.4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"The model answered. What did your app actually get back?",h:"The text is only part of the story",b:`<p>We asked <b>"What is the capital of France?"</b> and the model replied <b>"The capital of France is Paris."</b></p><p>The app also needs to know if the answer is complete, what it cost and which call it was.</p>`,k:"A reply is more than its text."},
{t:"JSON body",tag:"STEP 1",q:"So how does the answer arrive?",h:"A JSON body with the reply and facts",b:`<p>The response is <b>JSON</b>, named fields in plain text, like the request. It holds the <b>reply</b> in <b>choices</b>, a <b>usage</b> count and some <b>IDs</b>.</p>`,k:"Response = reply + stop reason + usage + IDs.",f:"Field names follow the Chat Completions format. Values are examples."},
{t:"choices",tag:"STEP 2",q:"Where is the text?",h:"choices and message",b:`<p><b>choices</b> is a list of answers. Each has a <b>message</b> with the role <b>assistant</b> and the <b>content</b>, which is the text.</p><p>Your app reads <b>choices[0].message.content</b>, the first answer's text.</p>`,k:"The reply text is inside the first choice."},
{t:"finish_reason",tag:"STEP 3",q:"Is the answer complete?",h:"finish_reason: why it stopped",b:`<p><b>finish_reason</b> says why the model stopped writing. <b>stop</b> means it finished by itself. <b>length</b> means it hit the length limit and the answer is <b>cut off</b>.</p><p>Other values say the model wants to call a function or the provider blocked the output.</p>`,k:"Check finish_reason before you trust the text.",f:"Value names and the full list differ between providers. Length limits are covered in Max tokens and stop sequences."},
{t:"usage",tag:"STEP 4",q:"How much did this call use?",h:"usage: input and output tokens",b:`<p>A <b>token</b> is a small piece of text (covered in Token). <b>usage</b> counts the tokens you sent (<b>input</b>) and the tokens the model wrote (<b>output</b>).</p><p>Providers bill by these counts.</p>`,k:"usage tells you what the call cost.",f:"Token counts here are example numbers."},
{t:"IDs",tag:"STEP 5",q:"How do you find this call later?",h:"IDs and metadata",b:`<p>The <b>id</b> names this one call, so you can find it in logs or quote it to support. <b>model</b> is the model that answered. <b>created</b> is when.</p>`,k:"Log the id with every call.",f:"Extra fields differ between providers."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what does our app do with the response?",h:"Text, status and cost in one reply",b:`<p>The app reads the text, sees <b>stop</b> so the answer is whole, and logs <b>usage</b> and the <b>id</b>.</p><p>Nothing is guessed: the response told us everything.</p>`,k:"Read the text, check finish_reason, log usage and id."}];
const LEARN=["Why text alone is not enough","The shape of a response","Where the reply text is","What finish_reason tells you","What usage counts","What the id is for"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["The reply hit the length limit and is cut off",1,"Right. Do not show it as a complete answer."],["The reply is finished and safe to show",0,"No. That is finish_reason stop."],["The provider blocked the reply",0,"No. That is a different value, often content_filter."]];
