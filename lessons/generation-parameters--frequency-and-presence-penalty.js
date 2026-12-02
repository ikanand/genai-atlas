/* Running example: a model stuck repeating "The coffee is great." Scores and settings are example numbers. */
const R=[],H=[];const G=()=>{const g=mk("g",{},svg);R.push(g);return g};const c=e=>(H.push(e),e);
const CAND=[["great",5.0],["strong",3.8],["rich",3.5],["bitter",3.0],["cold",2.5]];
const BCOL=["#b45309","#1d4ed8","#3f7a22","#7c3aed","#8b8378"];
function buildWorld(){resetWorld();
/* 0 problem */
W.g0=G();panel(W.g0,40,50,520,250,"Answer so far","message-square");
W.l0=[0,1,2].map(i=>c(txt(W.g0,64,110+i*42,"The coffee is great.",{fs:22,wt:600})));
W.l0b=c(txt(W.g0,64,236,"The coffee is great. The coffee is great. ...",{fs:15,wt:600,fill:MUTE}));
W.x0=c(pill(W.g0,"stuck in a loop",{fs:15,icon:"repeat",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.x0,{x:300,y:350});
W.n0=c(txt(W.g0,300,410,"The model keeps picking the token that was already",{fs:14,fill:MUTE,a:"middle"}));
W.n0b=c(txt(W.g0,300,432,"most likely, so the same words come back again and again.",{fs:14,fill:MUTE,a:"middle"}));
/* 1 idea: shrink a score */
W.g1=G();panel(W.g1,40,50,520,390,"Next-token scores (example)","bar-chart-3");
txt(W.g1,60,98,"after: ...The coffee is great. The coffee is",{fs:12,fill:MUTE});
W.b1=CAND.map((r,i)=>{const y=140+i*42;txt(W.g1,60,y+5,r[0],{fs:15,wt:700});mk("rect",{x:160,y:y-10,width:300,height:20,rx:5,fill:"#e8dfd2"},W.g1);const f=mk("rect",{x:160,y:y-10,width:300*r[1]/6,height:20,rx:5,fill:BCOL[i]},W.g1);const v=txt(W.g1,540,y+5,r[1].toFixed(1),{fs:15,wt:700,a:"end"});if(i===0)W.v1=v;return f});
W.pen1=c(pill(W.g1,"penalty -1.6",{fs:14,icon:"minus",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD}));S(W.pen1,{x:300,y:345});
W.new1=c(txt(W.g1,540,145,"3.4",{fs:15,wt:700,a:"end",fill:BAD}));
W.cap1=c(pill(W.g1,"now strong is the highest",{fs:14,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"}));S(W.cap1,{x:300,y:395});
W.t1=c(txt(W.g1,300,480,"A penalty is a number taken off the score of a token",{fs:14,fill:MUTE,a:"middle"}));
W.t1b=c(txt(W.g1,300,502,"that the model already wrote earlier in this answer.",{fs:14,fill:MUTE,a:"middle"}));
/* 2 frequency */
W.g2=G();panel(W.g2,40,50,520,300,"Frequency penalty = 0.8 (example)","hash");
const hd=[["token",64],["times used",200],["x 0.8",340],["penalty",470]];hd.forEach(h=>txt(W.g2,h[1],104,h[0],{fs:12.5,fill:MUTE,wt:600}));
const FR=[["great",2],["coffee",3],["strong",0],["rich",0]];
W.r2=FR.map((r,i)=>{const y=140+i*44;const g=mk("g",{},W.g2);mk("rect",{x:54,y:y-18,width:492,height:36,rx:6,fill:i<2?"#fde9d6":"#e6f1dc","fill-opacity":.7},g);txt(g,64,y+5,r[0],{fs:16,wt:700});txt(g,230,y+5,String(r[1]),{fs:16,wt:700,a:"middle"});txt(g,340,y+5,(r[1]*.8).toFixed(1),{fs:16,wt:700});txt(g,470,y+5,r[1]?"-"+(r[1]*.8).toFixed(1):"0",{fs:16,wt:700,fill:r[1]?BAD:GOOD});return g});
W.q2=c(pill(W.g2,"penalty = times used x setting",{fs:15,icon:"calculator",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.q2,{x:300,y:410});
W.t2=c(txt(W.g2,300,465,"The more often a token appeared, the bigger the penalty.",{fs:14,fill:MUTE,a:"middle"}));
W.t2b=c(txt(W.g2,300,487,"A token not used yet is not touched.",{fs:14,fill:MUTE,a:"middle"}));
/* 3 presence vs frequency */
W.g3=G();panel(W.g3,40,40,520,400,"Penalty by times used (setting 0.8)","bar-chart-3");
for(let k=0;k<5;k++){const x=100+k*92;txt(W.g3,x+36,424,String(k),{fs:14,wt:700,a:"middle"});}
txt(W.g3,300,462,"times the token was already used",{fs:12.5,fill:MUTE,a:"middle"});
mk("line",{x1:70,y1:400,x2:540,y2:400,stroke:EDGE,"stroke-width":1.6},W.g3);
W.fb=[0,1,2,3,4].map(k=>{const h=Math.max(.01,k*.8*60);return mk("rect",{x:100+k*92,y:400-h,width:34,height:h,fill:"#1d4ed8",stroke:EDGE,"stroke-width":1.2},W.g3)});
W.pb=[0,1,2,3,4].map(k=>{const h=k?.8*60:.01;return mk("rect",{x:138+k*92,y:400-h,width:34,height:h,fill:"#b45309",stroke:EDGE,"stroke-width":1.2},W.g3)});
W.lf=c(pill(W.g3,"frequency: grows with count",{fs:13,fill:"#dbe7ff",stroke:"#1d4ed8"}));S(W.lf,{x:170,y:490});
W.lp=c(pill(W.g3,"presence: yes or no",{fs:13,fill:"#fde9d6",stroke:"#b45309"}));S(W.lp,{x:430,y:490});
W.t3=c(txt(W.g3,300,540,"Presence asks only: has this token appeared at all?",{fs:14,fill:MUTE,a:"middle"}));
W.t3b=c(txt(W.g3,300,562,"It nudges the model toward new words and topics.",{fs:14,fill:MUTE,a:"middle"}));
/* 4 side effects */
W.g4=G();W.c4a=box(W.g4,40,60,250,230);txt(W.g4,56,92,"Needed repeats",{fs:15,wt:700,fill:BAD});
["Paris is the capital.","Paris has 2 million","people."].forEach((s,i)=>txt(W.g4,56,128+i*24,s,{fs:13.5}));
txt(W.g4,56,212,"A name or a JSON key must",{fs:12.5,fill:MUTE});txt(W.g4,56,232,"repeat. A penalty fights it.",{fs:12.5,fill:MUTE});
W.c4b=box(W.g4,310,60,250,230);txt(W.g4,326,92,"Too strong",{fs:15,wt:700,fill:BAD});
txt(W.g4,326,128,"great  ->  splendid",{fs:13.5});txt(W.g4,326,152,"is    ->  constitutes",{fs:13.5});
txt(W.g4,326,212,"The model dodges common",{fs:12.5,fill:MUTE});txt(W.g4,326,232,"words and sounds odd.",{fs:12.5,fill:MUTE});
W.s4=c(pill(W.g4,"start at 0, raise in small steps",{fs:14,icon:"sliders-horizontal",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.s4,{x:300,y:350});
W.t4=c(txt(W.g4,300,410,"On the OpenAI API both settings run from -2 to 2.",{fs:13.5,fill:MUTE,a:"middle"}));
W.t4b=c(txt(W.g4,300,432,"Negative values make repeats more likely.",{fs:13.5,fill:MUTE,a:"middle"}));
W.t4c=c(txt(W.g4,300,454,"Not every provider offers these settings.",{fs:13.5,fill:MUTE,a:"middle"}));
/* 5 solved */
W.g5=G();panel(W.g5,40,50,520,170,"Before: no penalty","x",{head:"#fde9d6"});txt(W.g5,64,120,"The coffee is great. The coffee is great.",{fs:14.5,wt:600});txt(W.g5,64,150,"The coffee is great. The coffee is great.",{fs:14.5,wt:600});
W.a5=c(pill(W.g5,"small penalty",{fs:14,icon:"arrow-down",fill:PAPER,stroke:EDGE}));S(W.a5,{x:300,y:255});
W.p5=G();panel(W.p5,40,290,520,170,"After: penalty on","check",{head:"#cfe5b4"});W.o5=c(txt(W.p5,64,360,"The coffee is great. It tastes rich and a",{fs:14.5,wt:600}));W.o5b=c(txt(W.p5,64,390,"little sweet. The roast is dark and smooth.",{fs:14.5,wt:600}));
W.r5=c(pill(W.p5,"repeats down, wording varied",{fs:15,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD}));S(W.r5,{x:300,y:520});
hid(...R,...H,...W.l0,...W.r2);
}
const STEPS=[
tl=>{inn(tl,W.g0,.3);W.l0.forEach((t,i)=>tl.to(t,{autoAlpha:1,duration:.4},1+i*.9));tl.to(W.l0b,{autoAlpha:1,duration:.4},3.8);tl.fromTo(W.x0,{autoAlpha:0,y:360},{autoAlpha:1,y:350,duration:.5},4.6);inn(tl,W.n0,5.6);inn(tl,W.n0b,6)},
tl=>{out(tl,[W.g0,...W.l0,W.l0b,W.x0,W.n0,W.n0b],0);tl.to(W.g1,{autoAlpha:1,duration:.5},.4);
tl.fromTo(W.b1[0],{attr:{width:300*5/6}},{attr:{width:300*5/6},duration:.1},.5);
tl.to(W.pen1,{autoAlpha:1,duration:.4},2);tl.to(W.b1[0],{attr:{width:300*3.4/6},duration:.9,ease:"power2.inOut"},2.6);tl.to(W.v1,{autoAlpha:0,duration:.2},3.2);tl.to(W.new1,{autoAlpha:1,duration:.4},3.2);
tl.to(W.cap1,{autoAlpha:1,duration:.5},4.2);tl.to([W.t1,W.t1b],{autoAlpha:1,duration:.5,stagger:.4},5)},
tl=>{out(tl,[W.g1,W.pen1,W.new1,W.cap1,W.t1,W.t1b],0);tl.to(W.g2,{autoAlpha:1,duration:.5},.4);W.r2.forEach((g,i)=>inn(tl,g,1+i*.7));tl.to(W.q2,{autoAlpha:1,duration:.5},4.2);tl.to([W.t2,W.t2b],{autoAlpha:1,duration:.5,stagger:.4},5)},
tl=>{out(tl,[W.g2,...W.r2,W.q2,W.t2,W.t2b],0);tl.to(W.g3,{autoAlpha:1,duration:.5},.4);
W.fb.forEach((b,k)=>{const h=Math.max(.01,k*.8*60);tl.fromTo(b,{attr:{height:.01,y:400}},{attr:{height:h,y:400-h},duration:.5},1+k*.2)});
W.pb.forEach((b,k)=>{const h=k?.8*60:.01;tl.fromTo(b,{attr:{height:.01,y:400}},{attr:{height:h,y:400-h},duration:.5},2.2+k*.2)});
tl.to(W.lf,{autoAlpha:1,duration:.4},3.6);tl.to(W.lp,{autoAlpha:1,duration:.4},4.2);tl.to([W.t3,W.t3b],{autoAlpha:1,duration:.5,stagger:.4},5)},
tl=>{out(tl,[W.g3,W.lf,W.lp,W.t3,W.t3b],0);tl.to(W.g4,{autoAlpha:1,duration:.5},.4);tl.to(W.s4,{autoAlpha:1,duration:.5},3);tl.to([W.t4,W.t4b,W.t4c],{autoAlpha:1,duration:.5,stagger:.4},4)},
tl=>{out(tl,[W.g4,W.s4,W.t4,W.t4b,W.t4c],0);tl.to(W.g5,{autoAlpha:1,duration:.5},.4);tl.to(W.a5,{autoAlpha:1,duration:.4},1.4);tl.to(W.p5,{autoAlpha:1,duration:.5},2);tl.to([W.o5,W.o5b],{autoAlpha:1,duration:.5,stagger:.5},2.6);tl.to(W.r5,{autoAlpha:1,duration:.5},4.2)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the answer keep repeating itself?",h:"The model gets stuck in a loop",b:`<p>We ask for a short review of a coffee. The model writes <b>"The coffee is great."</b> and then writes it again, and again.</p><p>Each time, the same words are still the most likely next tokens, so they win again.</p>`,k:"Repeating text is a loop where the likeliest tokens keep winning."},
{t:"Lower the score",tag:"STEP 1",q:"How can we break the loop?",h:"Take points off tokens already used",b:`<p>Before the model picks, every possible next token has a <b>score</b>. Here "great" has 5.0 and wins.</p><p>A <b>penalty</b> subtracts points from the score of tokens the model already wrote earlier in this answer. Now "strong" is highest.</p>`,k:"A penalty makes already-used tokens less likely to be picked again.",f:"Scores and the penalty are example numbers. Real models score about 100,000 tokens."},
{t:"Frequency",tag:"STEP 2",q:"How big is the penalty?",h:"Frequency penalty counts every use",b:`<p>The <b>frequency penalty</b> multiplies the setting by how many times the token was already used. With a setting of 0.8, "great" (used 2 times) loses 1.6.</p><p>A token never used loses nothing.</p>`,k:"Frequency penalty: the more it repeated, the bigger the penalty.",f:"Counts and the 0.8 setting are example numbers."},
{t:"Presence",tag:"STEP 3",q:"Is there a simpler version?",h:"Presence penalty is yes or no",b:`<p>The <b>presence penalty</b> takes off one fixed amount if the token appeared at least once, however many times.</p><p>So frequency keeps growing, while presence pushes the model toward new words and topics.</p>`,k:"Frequency counts uses. Presence only asks: has it appeared at all?",f:"Both are applied to the scores before the pick, as in OpenAI's documentation. Other providers may differ."},
{t:"Side effects",tag:"STEP 4",q:"Can a penalty hurt?",h:"It also punishes repeats you need",b:`<p>Some repeats are correct: a name, a code keyword, a JSON key. A penalty works against them.</p><p>Too high a value makes the model avoid common words and sound odd. Start at 0 and raise slowly.</p>`,k:"Use small values, and leave penalties off for code and structured output."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Did the loop go away?",h:"Same request, varied answer",b:`<p>With a small penalty on, the review no longer repeats one sentence. It moves on to "rich", "sweet" and "dark".</p><p>It needs one setting, no change to the prompt.</p>`,k:"Penalties trade a little precision for less repetition.",f:"The after text is an illustration of the effect, not a recorded model output."}];
const LEARN=["Why answers loop","What a penalty does to scores","Frequency penalty","Presence penalty","Side effects and safe values"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Frequency grows with each use; presence is one flat amount once a token has appeared",1,"Right. Frequency counts uses, presence is yes or no."],["Frequency applies to the prompt; presence applies to the answer",0,"No. Both count the tokens the model has already written in its answer."],["They are two names for temperature",0,"No. Temperature rescales randomness; penalties lower the score of used tokens."]];
