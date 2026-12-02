/* Running example: label two reviews as Positive, Negative or Neutral. All probabilities are example numbers. */
const R=[],H=[];const G=()=>{const g=mk("g",{},svg);R.push(g);return g};const c=e=>(H.push(e),e);
const NT={};const note=(k,g,y,a,b)=>{NT[k]=[c(txt(g,300,y,a,{fs:14,fill:MUTE,a:"middle"}))];if(b)NT[k].push(c(txt(g,300,y+22,b,{fs:14,fill:MUTE,a:"middle"})))};
const COL={Negative:"#b3261e",Neutral:"#8b8378",Positive:"#3f7a22"};
const EASY=[["Negative",-.03],["Neutral",-3.9],["Positive",-5.3]];
const HARD=[["Negative",-.73],["Neutral",-.89],["Positive",-2.3]];
const EA="Terrible coffee, never again.",HA="Fast delivery, lukewarm coffee.";
function card(g,x,y,title,body){box(g,x,y,250,110);txt(g,x+14,y+28,title,{fs:12,fill:MUTE,wt:600});txt(g,x+14,y+62,body.a,{fs:13.5,wt:600});txt(g,x+14,y+82,body.b,{fs:13.5,wt:600})}
function buildWorld(){resetWorld();
/* 0 problem */
W.g0=G();card(W.g0,40,60,"Review 1",{a:"Terrible coffee,",b:"never again."});card(W.g0,310,60,"Review 2",{a:"Fast delivery,",b:"lukewarm coffee."});
W.a0=[0,1].map(i=>c(arrow(W.g0,165+i*270,172,165+i*270,222)));
W.o0=[0,1].map(i=>{const p=c(pill(W.g0,"Negative",{fs:18,fill:"#fde9d6",stroke:"#b4561c"}));S(p,{x:165+i*270,y:250});return p});
W.x0=c(pill(W.g0,"same label, but is it equally sure?",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.x0,{x:300,y:340});
note(0,W.g0,395,"The model answers Negative both times.","Review 2 is a mix, so we should trust it less.");
/* 1 logprob table */
W.g1=G();panel(W.g1,40,50,520,260,"Review 1: scores for the label","bar-chart-3");
["token","logprob","probability"].forEach((h,i)=>txt(W.g1,[64,200,320][i],104,h,{fs:12.5,fill:MUTE,wt:600}));
W.t1=EASY.map((r,i)=>{const g=c(mk("g",{},W.g1));const y=145+i*52;txt(g,64,y+5,r[0],{fs:16,wt:700});txt(g,200,y+5,r[1].toFixed(2),{fs:16,wt:700});mk("rect",{x:320,y:y-10,width:150,height:20,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:320,y:y-10,width:0,height:20,rx:5,fill:COL[r[0]]},g);const t=txt(g,540,y+5,"0%",{fs:15,wt:700,a:"end"});g.f=f;g.t=t;g.p=Math.exp(r[1]);return g});
W.q1=c(pill(W.g1,"probability = e to the power logprob",{fs:14,icon:"calculator",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.q1,{x:300,y:360});
note(1,W.g1,410,"A logprob is the logarithm of a probability. It is 0 or","negative; closer to 0 means more likely. e is about 2.718.");
/* 2 compare */
W.g2=G();
function stack(y,title,data){txt(W.g2,40,y-14,title,{fs:13,wt:700});let x=40;const items=[];data.forEach(r=>{const p=Math.exp(r[1]);const w=p*520;const g=mk("g",{},W.g2);mk("rect",{x,y,width:w,height:56,fill:COL[r[0]],stroke:EDGE,"stroke-width":1.5},g);if(w>70){txt(g,x+w/2,y+26,r[0],{fs:13,wt:700,fill:"#fff",a:"middle"});txt(g,x+w/2,y+44,Math.round(p*100)+"%",{fs:13,wt:700,fill:"#fff",a:"middle"})}x+=w;items.push(g)});return items}
W.s2a=stack(100,"Review 1: "+EA,EASY).map(c);W.s2b=stack(240,"Review 2: "+HA,HARD).map(c);
W.k2=c(pill(W.g2,"the top token's probability is the confidence",{fs:14,icon:"gauge",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.k2,{x:300,y:360});
note(2,W.g2,410,"Ask the API for the top few alternatives at a position.","OpenAI's API calls this top_logprobs (up to 20).");
/* 3 flow */
W.g3=G();
const FL=[["message-square","Prompt","Answer with one word: Positive, Negative or Neutral.","#fde9d6"],["brain","Model","picks one label token","#4b4339"],["table-2","Response","label + its logprob and top alternatives","#dbe7ff"]];
W.fl=FL.map((f,i)=>{const g=c(mk("g",{},W.g3));const y=50+i*110;box(g,60,y,480,80,{fill:f[3]});const e=iconEl(f[0],26);e.setAttribute("x",80);e.setAttribute("y",y+26);e.setAttribute("color",f[0]==="brain"?"#fffaf3":TXT);g.appendChild(e);txt(g,126,y+34,f[1],{fs:17,wt:700,fill:f[0]==="brain"?"#fffaf3":TXT});txt(g,126,y+60,f[2],{fs:f[2].length>40?12.5:13.5,fill:f[0]==="brain"?"#e8dfd2":MUTE});if(i<2)arrow(g,300,y+82,300,y+108,{sw:2});return g});
note(3,W.g3,400,"Make the label the first token of the answer, so its","probability is the confidence in the whole answer.");
/* 4 decision */
W.g4=G();
W.in4=c(pill(W.g4,"label + confidence",{fs:15,icon:"gauge",fill:"#dbe7ff",stroke:"#1d4ed8"}));S(W.in4,{x:300,y:70});
W.th4=c(pill(W.g4,"at least 80 percent?",{fs:15,icon:"git-fork",fill:PAPER,stroke:EDGE}));S(W.th4,{x:300,y:150});
W.ar4=c(arrow(W.g4,300,92,300,124));
W.yes=c(mk("g",{},W.g4));arrow(W.yes,230,172,150,230);txt(W.yes,160,200,"yes",{fs:13,wt:700,fill:GOOD,a:"end"});box(W.yes,40,240,220,100,{fill:"#e6f1dc"});txt(W.yes,56,272,"Accept",{fs:17,wt:700,fill:GOOD});txt(W.yes,56,298,"Review 1: 97%",{fs:14,wt:600});txt(W.yes,56,320,"goes through",{fs:13,fill:MUTE});
W.no=c(mk("g",{},W.g4));arrow(W.no,370,172,450,230);txt(W.no,440,200,"no",{fs:13,wt:700,fill:"#b4561c"});box(W.no,340,240,220,100,{fill:"#fde9d6"});txt(W.no,356,272,"Send to a person",{fs:17,wt:700,fill:"#b4561c"});txt(W.no,356,298,"Review 2: 48%",{fs:14,wt:600});txt(W.no,356,320,"checked by hand",{fs:13,fill:MUTE});
note(4,W.g4,385,"The 80 percent line is an example; pick it with real data.","A model can be confidently wrong, so test on labelled examples.");
/* 5 solved */
W.g5=G();card(W.g5,40,60,"Review 1",{a:"Terrible coffee,",b:"never again."});card(W.g5,310,60,"Review 2",{a:"Fast delivery,",b:"lukewarm coffee."});
W.o5=[["Negative 97%","#cfe5b4",GOOD],["Negative 48%","#fde9d6","#b4561c"]].map((r,i)=>{const p=c(pill(W.g5,r[0],{fs:17,fill:r[1],stroke:r[2]}));S(p,{x:165+i*270,y:230});return p});
W.v5=[["accepted","check",GOOD],["to review","user",  "#b4561c"]].map((r,i)=>{const p=c(pill(W.g5,r[0],{fs:14,icon:r[1],fill:PAPER,stroke:r[2],tc:r[2],ic:r[2]}));S(p,{x:165+i*270,y:290});return p});
note(5,W.g5,370,"Same two labels, now with a confidence behind each one.","logprobs measure confidence; they do not change randomness.");
hid(...R,...H);
}
const rv=(tl,els,at,st=.4)=>tl.to(els,{autoAlpha:1,duration:.5,stagger:st},at);
const STEPS=[
tl=>{tl.to(W.g0,{autoAlpha:1,duration:.4},.2);rv(tl,W.a0,1);rv(tl,W.o0,1.8);rv(tl,W.x0,3.4);rv(tl,NT[0],4.4)},
tl=>{out(tl,[W.g0,...W.a0,...W.o0,W.x0,...NT[0]],0);tl.to(W.g1,{autoAlpha:1,duration:.5},.4);W.t1.forEach((g,i)=>{const at=1+i*1;tl.to(g,{autoAlpha:1,duration:.4},at);tl.to(g.f,{attr:{width:150*g.p},duration:.7},at+.3);count(tl,g.t,0,g.p*100,at+.3,.7,v=>v<1?v.toFixed(1)+"%":Math.round(v)+"%")});rv(tl,W.q1,4.2);rv(tl,NT[1],5)},
tl=>{out(tl,[W.g1,...W.t1,W.q1,...NT[1]],0);tl.to(W.g2,{autoAlpha:1,duration:.5},.4);rv(tl,W.s2a,1,.3);rv(tl,W.s2b,2.4,.3);rv(tl,W.k2,4.2);rv(tl,NT[2],5)},
tl=>{out(tl,[W.g2,...W.s2a,...W.s2b,W.k2,...NT[2]],0);tl.to(W.g3,{autoAlpha:1,duration:.5},.4);rv(tl,W.fl,1,1.2);rv(tl,NT[3],4.8)},
tl=>{out(tl,[W.g3,...W.fl,...NT[3]],0);tl.to(W.g4,{autoAlpha:1,duration:.5},.4);rv(tl,[W.in4,W.ar4,W.th4],.8,.5);rv(tl,W.yes,3,1.2);rv(tl,W.no,4.2);rv(tl,NT[4],5.4)},
tl=>{out(tl,[W.g4,W.in4,W.ar4,W.th4,W.yes,W.no,...NT[4]],0);tl.to(W.g5,{autoAlpha:1,duration:.5},.4);rv(tl,W.o5,1.2,.6);rv(tl,W.v5,2.6,.6);rv(tl,NT[5],4)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How sure was the model?",h:"A label tells us nothing about doubt",b:`<p>We ask a model to label reviews as Positive, Negative or Neutral. It says <b>Negative</b> for "Terrible coffee, never again" and also for "Fast delivery, lukewarm coffee".</p><p>The second review is a mix, but both answers look the same.</p>`,k:"A bare answer hides how sure the model was."},
{t:"Logprob",tag:"STEP 1",q:"Where can we see the doubt?",h:"Every token has a probability",b:`<p>Inside, the model gave each possible label a probability. Many APIs can return it as a <b>logprob</b>, the logarithm of that probability.</p><p>A logprob is 0 or negative. Closer to 0 means more likely, and e to the power logprob gives the probability back.</p>`,k:"logprob = log of the probability; e to the logprob gives the probability.",f:"All numbers are examples. The bars show e to the power of each logprob."},
{t:"Compare",tag:"STEP 2",q:"What does that show for our two reviews?",h:"Confidence is the top token's probability",b:`<p>Review 1: Negative has about 97%. Review 2: Negative has about 48% and Neutral about 41%.</p><p>You can also ask for the top few alternatives at a position, not only the one picked.</p>`,k:"A high top probability means confident; two close options means unsure.",f:"Example numbers. Not every provider returns logprobs."},
{t:"Classify",tag:"STEP 3",q:"How do we set this up for a classifier?",h:"Make the label the first token",b:`<p>Tell the model to answer with one word. Then the label is a single token, and its probability is the confidence in the answer.</p><p>Read it from the response next to the label.</p>`,k:"One-token labels turn logprobs into a confidence score."},
{t:"Flag",tag:"STEP 4",q:"What do we do with the score?",h:"Send low-confidence answers to a person",b:`<p>Choose a threshold, here 80 percent. Above it, accept the label. Below it, send the item to a person.</p><p>Probabilities are the model's own score, so check the threshold on examples you have labelled yourself.</p>`,k:"Use the score to decide what to trust, not as proof of truth.",f:"The 80 percent line is an example. Studies of calibration show a model's stated confidence can be off."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Did the two reviews separate?",h:"Same label, different trust",b:`<p>Review 1 is Negative at 97% and goes through. Review 2 is Negative at 48% and goes to a person.</p><p>logprobs measure confidence. They are not a randomness setting like temperature.</p>`,k:"logprobs tell you how sure the model was; they do not change the output."}];
const LEARN=["What a logprob is","How to read confidence","Setting up a classifier","Flagging uncertain answers"];
const LMAP=[0,1,2,3,4,4];
const MQ=[["It shows how probable each returned token was, so you can measure confidence",1,"Right. It reports probabilities; it does not change what the model picks."],["It makes the model more creative",0,"No. That is temperature. logprobs only report probabilities."],["It guarantees the answer is correct",0,"No. A model can be confident and wrong, so check on labelled data."]];
