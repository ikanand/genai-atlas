/* Running example: "The capital of France is" -> " Paris" -> "." -> end. Probabilities are example numbers. */
const PR=[["Paris",.90],["Lyon",.03],["the",.02],["a",.01],["Marseille",.01],["all other tokens",.03]];
const COLS6=["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#8b8378"];
let NODE;
function buildWorld(){resetWorld();
W.inp=mk("g",{},svg);box(W.inp,100,50,400,56);const mi=iconEl("message-square",18);mi.setAttribute("x",116);mi.setAttribute("y",69);mi.setAttribute("color",TXT);W.inp.appendChild(mi);txt(W.inp,146,85,"The capital of France is",{fs:16,wt:600});txt(W.inp,300,40,"text so far",{fs:12.5,fill:MUTE,a:"middle"});
W.mdl=pill(svg,"LLM",{fs:20,w:60,icon:"brain",fill:"#4b4339",stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.mdl,{x:300,y:215});
W.a1=arrow(svg,300,108,300,184);W.a2=arrow(svg,300,246,300,330);
/* step 1: answer streams in */
W.ans=mk("g",{},svg);box(W.ans,60,350,480,110);txt(W.ans,76,376,"answer",{fs:12,fill:MUTE,wt:600});
const words=["Paris",",","the","city","on","the","Seine","."];let x=76;W.aw=words.map((w,i)=>{const t=txt(W.ans,x,420,w,{fs:19,wt:600});const nx=words[i+1];x+=w.length*11.4+(nx===","||nx==="."?1:11);return t});
W.cap1=pill(svg,"the answer appears piece by piece",{fs:14,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.cap1,{x:300,y:510});
/* step 2: one next token */
W.nt=pill(svg,"Paris",{fs:24,fill:"#cfe5b4",stroke:GOOD});S(W.nt,{x:300,y:380});
W.ntL=txt(svg,300,440,"the next token",{fs:14,fill:MUTE,a:"middle",wt:600});
W.tokNote=txt(svg,300,480,"a token is a small piece of text: a word or part of one",{fs:13,fill:MUTE,a:"middle"});
/* step 3: probabilities */
W.pan=panel(svg,40,250,520,296,"Score for every possible next token","bar-chart-3");
W.bars=PR.map((r,i)=>{const y=312+i*38;const g=mk("g",{},W.pan);txt(g,58,y+5,r[0],{fs:14,wt:700});mk("rect",{x:200,y:y-9,width:270,height:18,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:200,y:y-9,width:0,height:18,rx:5,fill:COLS6[i]},g);const t=txt(g,540,y+5,"0%",{fs:14,wt:700,a:"end"});return{g,f,t,p:r[1],y}});
W.sum=pill(svg,"all scores add up to 100%",{fs:13,fill:GREENBG,stroke:GOOD,tc:"#2c4a17"});S(W.sum,{x:300,y:584});
W.ex3=txt(svg,300,563,"example scores; a real vocabulary has about 100,000 tokens",{fs:12.5,fill:MUTE,a:"middle"});
/* step 4: picking */
W.seg=[];let sx=60;W.segs=mk("g",{},svg);PR.forEach((r,i)=>{const w=r[1]*480;mk("rect",{x:sx,y:300,width:w,height:44,fill:COLS6[i],stroke:EDGE,"stroke-width":1.5},W.segs);if(r[1]>=.5)txt(W.segs,sx+w/2,329,"Paris 90%",{fs:16,wt:700,fill:"#fff",a:"middle"});sx+=w});
W.segLab=txt(svg,300,284,"one bar, split by score",{fs:13,fill:MUTE,a:"middle",wt:600});
W.ptr=mk("g",{},svg);mk("path",{d:"M0 0 L-9 -16 L9 -16z",fill:EDGE},W.ptr);mk("rect",{x:-1.5,y:-40,width:3,height:26,fill:EDGE},W.ptr);S(W.ptr,{x:300,y:300});
W.gr=mk("g",{},svg);box(W.gr,40,400,250,120,{flat:1});txt(W.gr,56,430,"Greedy",{fs:16,wt:700});txt(W.gr,56,456,"always take the highest",{fs:12.5,fill:MUTE});W.grP=pill(W.gr,"Paris",{fs:16,fill:"#cfe5b4",stroke:GOOD});S(W.grP,{x:165,y:494});
W.sm=mk("g",{},svg);box(W.sm,310,400,250,120,{flat:1});txt(W.sm,326,430,"Sampling",{fs:16,wt:700});txt(W.sm,326,456,"pick at random, by score",{fs:12.5,fill:MUTE});W.smP=pill(W.sm,"Paris",{fs:16,fill:"#cfe5b4",stroke:GOOD});S(W.smP,{x:435,y:494});
W.pickN=txt(svg,300,566,"Settings such as temperature change how this pick is made (Inputs chapter).",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: one at a time, three rounds */
const RD=[["The capital of France is","Paris","90%"],["The capital of France is Paris",".","70%"],["The capital of France is Paris.","[end]","60%"]];
W.rd=RD.map((r,i)=>{const y=100+i*140;const g=mk("g",{},svg);txt(g,40,y-18,"round "+(i+1),{fs:12,fill:MUTE,wt:600});box(g,40,y-6,330,48,{flat:1});txt(g,52,y+24,r[0],{fs:12.5,wt:600});
const ic=iconEl("brain",20);ic.setAttribute("x",386);ic.setAttribute("y",y+8);ic.setAttribute("color",TXT);g.appendChild(ic);arrow(g,372,y+18,384,y+18,{sw:1.6});arrow(g,412,y+18,436,y+18,{sw:1.6});
const c=pill(g,r[1],{fs:16,fill:i===2?"#fde9d6":"#cfe5b4",stroke:i===2?"#b4561c":GOOD});S(c,{x:490,y:y+18});txt(g,490,y+54,r[2]+" (example)",{fs:11.5,fill:MUTE,a:"middle"});return g});
W.cap5=pill(svg,"each new token needs one more pass through the model",{fs:13,fill:AMBER,stroke:"#b4561c",tc:"#7a3410"});S(W.cap5,{x:300,y:540});
/* step 6: when it stops */
W.st1=mk("g",{},svg);box(W.st1,40,110,520,130,{fill:"#fde9d6"});const e1=iconEl("flag",28);e1.setAttribute("x",60);e1.setAttribute("y",142);e1.setAttribute("color","#b4561c");W.st1.appendChild(e1);txt(W.st1,108,146,"The model picks a special end token",{fs:17,wt:700});txt(W.st1,108,176,"It learned in training when an answer is complete.",{fs:13.5,fill:MUTE});W.endP=pill(W.st1,"[end]",{fs:16,fill:"#fde9d6",stroke:"#b4561c"});S(W.endP,{x:150,y:214});txt(W.st1,200,219,"you see this as finish_reason: stop",{fs:12.5,fill:MUTE});
W.st2=mk("g",{},svg);box(W.st2,40,280,520,170,{fill:"#dbe7ff"});const e2=iconEl("ruler",28);e2.setAttribute("x",60);e2.setAttribute("y",312);e2.setAttribute("color","#1d4ed8");W.st2.appendChild(e2);txt(W.st2,108,316,"Or the length limit is reached",{fs:17,wt:700});txt(W.st2,108,346,"You can set a maximum number of tokens to generate.",{fs:13.5,fill:MUTE});
W.lim=mk("rect",{x:60,y:384,width:480,height:20,rx:6,fill:"#fffaf3",stroke:EDGE,"stroke-width":1.5},W.st2);W.limF=mk("rect",{x:60,y:384,width:0,height:20,rx:6,fill:"#1d4ed8"},W.st2);txt(W.st2,60,432,"cut off here, mid-sentence if needed: finish_reason: length",{fs:12.5,fill:MUTE});
/* step 7: loop recap */
NODE=[["text so far","message-square",300,100],["LLM scores every token","brain",500,300],["pick one token","target",300,500],["add it to the text","plus",100,300]];
W.nodes=NODE.map(nd=>{const g=pill(svg,nd[0],{fs:13.5,icon:nd[1],fill:PAPER,stroke:EDGE});S(g,{x:nd[2],y:nd[3]});return g});
W.loopA=[mk("path",{d:"M380 100 Q500 100 500 276",fill:"none",stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},svg),mk("path",{d:"M500 326 Q500 500 380 500",fill:"none",stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},svg),mk("path",{d:"M220 500 Q100 500 100 326",fill:"none",stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},svg),mk("path",{d:"M100 276 Q100 100 220 100",fill:"none",stroke:"#5c5248","stroke-width":2.2,"marker-end":"url(#ar)"},svg)];
W.final=pill(svg,"The capital of France is Paris.",{fs:16,fill:"#cfe5b4",stroke:GOOD});S(W.final,{x:300,y:300});W.finalL=txt(svg,300,336,"built one token at a time, then stopped",{fs:12.5,fill:MUTE,a:"middle"});
W.pk=dot(svg);
hid(W.grP,W.smP,W.inp,W.mdl,W.a1,W.a2,W.ans,...W.aw,W.cap1,W.nt,W.ntL,W.tokNote,W.pan,W.sum,W.ex3,W.segs,W.segLab,W.ptr,W.gr,W.sm,W.pickN,...W.rd,W.cap5,W.st1,W.st2,...W.nodes,...W.loopA,W.final,W.finalL,W.pk);
}
const STEPS=[
tl=>{inn(tl,W.inp,.3);tl.to(W.a1,{autoAlpha:1,duration:.4},.9);inn(tl,W.mdl,1.0,{y0:215});tl.to(W.a2,{autoAlpha:1,duration:.4},1.6);tl.to(W.ans,{autoAlpha:1,duration:.4},1.9);
W.aw.forEach((t,i)=>{tl.fromTo(t,{autoAlpha:0,y:8},{autoAlpha:1,y:0,duration:.3},2.4+i*.55);tl.fromTo(W.mdl,{scale:1},{scale:1.1,svgOrigin:"300 215",duration:.15,yoyo:true,repeat:1},2.3+i*.55)});
inn(tl,W.cap1,7.2,{y0:510})},
tl=>{out(tl,[W.ans,...W.aw,W.cap1],0,.4);
travel(tl,W.pk,300,248,300,340,.8,.8);inn(tl,W.nt,1.6,{y0:380});inn(tl,W.ntL,2.0);inn(tl,W.tokNote,3.2)},
tl=>{out(tl,[W.nt,W.ntL,W.tokNote,W.a2],0,.4);tl.to(W.pan,{autoAlpha:1,duration:.5},.5);inn(tl,W.ex3,.9);
W.bars.forEach((b,i)=>{const at=1.4+i*.55;tl.to(b.f,{attr:{width:270*b.p},duration:.7,ease:"power2.out"},at);count(tl,b.t,0,b.p*100,at,.7,v=>Math.round(v)+"%")});
inn(tl,W.sum,5.4,{y0:584})},
tl=>{out(tl,[W.pan,W.ex3,W.sum,W.a2],0,.4);tl.to([W.segs,W.segLab],{autoAlpha:1,duration:.5},.5);
tl.to(W.gr,{autoAlpha:1,duration:.4},1.3);tl.to(W.sm,{autoAlpha:1,duration:.4},1.6);
tl.set(W.ptr,{autoAlpha:1,x:330,y:300},2.2);tl.to(W.ptr,{x:80,duration:.5},2.4);tl.to(W.ptr,{x:410,duration:.5},3.0);tl.to(W.ptr,{x:200,duration:.5},3.5);tl.to(W.ptr,{x:500,duration:.6},4.0);tl.to(W.ptr,{x:230,duration:.7,ease:"power2.out"},4.7);
tl.fromTo([W.grP,W.smP],{autoAlpha:0},{autoAlpha:1,duration:.4,stagger:.4},5.4);inn(tl,W.pickN,6.2)},
tl=>{out(tl,[W.segs,W.segLab,W.ptr,W.gr,W.sm,W.pickN,W.inp,W.mdl,W.a1],0,.4);
W.rd.forEach((g,i)=>inn(tl,g,.6+i*1.9));inn(tl,W.cap5,6.6,{y0:540})},
tl=>{out(tl,[...W.rd,W.cap5],0,.4);inn(tl,W.st1,.6);tl.fromTo(W.endP,{scale:.6,svgOrigin:"150 214"},{scale:1,duration:.4,ease:"back.out(2)"},1.4);inn(tl,W.st2,2.6);tl.to(W.limF,{attr:{width:480},duration:2.2,ease:"none"},3.2)},
tl=>{out(tl,[W.st1,W.st2],0,.4);W.nodes.forEach((g,i)=>{inn(tl,g,.6+i*.5,{x:NODE[i][2],y0:NODE[i][3]})});W.loopA.forEach((p,i)=>draw(tl,p,.9+i*.5,.5));
tl.set(W.pk,{x:300,y:100,autoAlpha:1},3.0);tl.to(W.pk,{x:500,y:300,duration:.8,ease:"power1.inOut"},3.0);tl.to(W.pk,{x:300,y:500,duration:.8,ease:"power1.inOut"},3.9);tl.to(W.pk,{x:100,y:300,duration:.8,ease:"power1.inOut"},4.8);tl.to(W.pk,{x:300,y:100,duration:.8,ease:"power1.inOut"},5.7);tl.to(W.pk,{autoAlpha:0,duration:.2},6.5);
inn(tl,W.final,6.6,{x:300,y0:300});inn(tl,W.finalL,7.0)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How does the model decide what to write?",h:"The answer appears piece by piece",b:`<p>Ask a chatbot "The capital of France is" and the answer streams in a few words at a time: <b>Paris, the city on the Seine.</b></p><p>The model does not write the whole answer at once. How does it choose each piece?</p>`,k:"The answer is built in small pieces, one after another."},
{t:"Next token",tag:"STEP 1",q:"What is the model's one job?",h:"Predict what comes next",b:`<p>Given the text so far, the model works out the next piece of text. A small piece of text is called a <b>token</b>: a word or part of a word.</p><p>For "The capital of France is", the next token is " Paris".</p>`,k:"An LLM only ever does one thing: predict the next token.",f:"Tokens get their own lesson next."},
{t:"Scores",tag:"STEP 2",q:"Does it know the one right word?",h:"It scores every possible token",b:`<p>No. The model gives a <b>score for every token</b> in its vocabulary, about 100,000 of them. The scores are probabilities and add up to 100%.</p><p>Here "Paris" gets 90%, "Lyon" 3%, and a thin slice goes to everything else.</p>`,k:"The model outputs probabilities, not one answer.",f:"Scores here are example numbers; real ones depend on the model."},
{t:"Picking",tag:"STEP 3",q:"How is one token chosen from the scores?",h:"Greedy or sampling",b:`<p><b>Greedy</b> always takes the highest score. <b>Sampling</b> picks at random, weighted by the score: Paris about nine times in ten, Lyon now and then.</p><p>That is why the same question can give different answers.</p>`,k:"Picking can be fixed (greedy) or random (sampling).",f:"Settings like temperature and top_p control this. They have their own chapter."},
{t:"One at a time",tag:"STEP 4",q:"How do we get a whole answer, not one token?",h:"Add the token and go again",b:`<p>The chosen token is added to the text, and the model runs again on the longer text.</p><p>Round 1 gives " Paris". Round 2 sees "The capital of France is Paris" and gives ".". Each token needs one more pass through the model.</p>`,k:"The answer is built one token at a time, each token using all the text so far.",f:"Percentages are examples."},
{t:"Stopping",tag:"STEP 5",q:"When does it stop?",h:"An end token or a length limit",b:`<p>In round 3 the most likely token is a special <b>end token</b>, which means "the answer is complete". The model learned this in training.</p><p>You can also set a maximum number of tokens. If it is reached, the answer is cut off, even mid-sentence.</p>`,k:"It stops at the end token, or when the length limit is hit."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how did it write that answer?",h:"A loop of score, pick, add",b:`<p>Text so far goes in. The model scores every token. One is picked and added to the text. Then the loop repeats.</p><p>That is how "The capital of France is" became <b>"Paris."</b>, one token at a time.</p>`,k:"Score every token → pick one → add it → repeat until the end."}];
const LEARN=["The model's one job","How tokens get scores","How one token is picked","How a whole answer is built","When it stops"];
const LMAP=[0,1,2,3,4,5,5];
const MQ=[["The model deliberately varies its answers to be creative",0,"Not quite. Variation comes from how the next token is picked."],["Picking the next token can be random, weighted by the scores",1,"Right. With sampling, a token with a lower score can still be picked."],["The model is retrained between calls",0,"No. The model is frozen; only the picking differs."]];
