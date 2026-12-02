/* Running example: "My favorite fruit is" -> one of 8 tokens. Scores (logits) are example numbers; every percentage on screen is computed from them. */
const TOK=["apple","banana","orange","mango","grape","kiwi","cloud","seven"];
const LG=[4,3.2,2.9,2.1,1.5,.8,-.6,-1.2];
const COL=["#3f7a22","#1d4ed8","#b45309","#7c3aed","#be185d","#0e7490","#6f6961","#6f6961"];
const sm=T=>{if(T<.02){return LG.map((v,i)=>i===0?1:0)}const m=Math.max(...LG);const e=LG.map(v=>Math.exp((v-m)/T));const s=e.reduce((a,b)=>a+b);return e.map(v=>v/s)};
const rng=s=>()=>(s=(s*1664525+1013904223)%4294967296)/4294967296;
const draws=(p,n,seed)=>{const r=rng(seed);return Array.from({length:n},()=>{let u=r(),c=0;for(let i=0;i<p.length;i++){c+=p[i];if(u<c)return i}return p.length-1})};
const pc=(x,d=1)=>(x*100).toFixed(d)+"%";
const SEED=3;
const DR={};[.2,1,2].forEach(T=>{DR[T]=draws(sm(T),10,SEED)});
const dist=a=>new Set(a).size;
const P1=sm(1),P02=sm(.2),P2=sm(2);
const EXP=LG.map(Math.exp),ESUM=EXP.reduce((a,b)=>a+b);
let setT,setDraws;
function buildWorld(){resetWorld();
W.prompt=pill(svg,"My favorite fruit is",{fs:15,icon:"message-square",fill:AMBER,stroke:"#b4561c"});S(W.prompt,{x:300,y:40});
/* picks row (chips) */
W.dg=mk("g",{},svg);W.dgL=txt(W.dg,300,0,"ten runs of the same prompt",{fs:12.5,fill:MUTE,a:"middle",wt:600});
W.ch=[];for(let i=0;i<10;i++){const g=pill(W.dg,"banana",{fs:12.5,w:60});S(g,{x:100+(i%5)*100,y:27+Math.floor(i/5)*36});W.ch.push(g)}
setDraws=(arr)=>{W.ch.forEach((g,i)=>{const k=arr[i];g.firstChild.setAttribute("stroke",COL[k]);g.lastChild.setAttribute("fill",COL[k]);g.lastChild.textContent=TOK[k]})};
setDraws(DR[1]);
W.ar0=arrow(svg,300,62,300,86);
/* step 0 cards */
const card=(x,ic,title,l1,l2,col)=>{const g=mk("g",{},svg);box(g,x,260,260,140);const i=iconEl(ic,26);i.setAttribute("x",x+16);i.setAttribute("y",276);i.setAttribute("color",col);g.appendChild(i);txt(g,x+54,296,title,{fs:16,wt:700});txt(g,x+16,336,l1,{fs:14,fill:MUTE});txt(g,x+16,360,l2,{fs:14,fill:MUTE});return g};
W.cA=card(30,"life-buoy","Support bot","same question, same answer","every time",GOOD);
W.cB=card(310,"lightbulb","Name brainstorm","many different ideas","not the same one ten times","#b45309");
/* step 1 table */
W.tab=panel(svg,30,80,540,330,"From scores to chances","table-2");
txt(W.tab,48,134,"token",{fs:12.5,fill:MUTE,wt:600});txt(W.tab,222,134,"score",{fs:12.5,fill:MUTE,wt:600,a:"end"});txt(W.tab,362,134,"e^score",{fs:12.5,fill:MUTE,wt:600,a:"end"});txt(W.tab,552,134,"chance",{fs:12.5,fill:MUTE,wt:600,a:"end"});
mk("line",{x1:44,y1:144,x2:556,y2:144,stroke:EDGE,"stroke-width":1},W.tab);
W.tr=TOK.map((t,i)=>{const y=168+i*27;const g=mk("g",{},W.tab);txt(g,48,y,t,{fs:14,wt:700,fill:COL[i]});txt(g,222,y,LG[i].toFixed(1),{fs:14,a:"end"});txt(g,362,y,EXP[i].toFixed(2),{fs:14,a:"end"});const c=txt(g,552,y,"0.0%",{fs:14,wt:700,a:"end"});return{g,c,p:P1[i]}});
mk("line",{x1:44,y1:384,x2:556,y2:384,stroke:EDGE,"stroke-width":1},W.tab);
W.trT=mk("g",{},W.tab);txt(W.trT,48,402,"total",{fs:14,wt:700});txt(W.trT,362,402,ESUM.toFixed(2),{fs:14,wt:700,a:"end"});txt(W.trT,552,402,"100%",{fs:14,wt:700,a:"end"});
W.tabN=mk("g",{},svg);txt(W.tabN,300,440,"e is 2.718, so e^score is always above zero.",{fs:12.5,fill:MUTE,a:"middle"});txt(W.tabN,300,460,"chance = its e^score divided by the total",{fs:12.5,fill:MUTE,a:"middle"});
W.tabX=txt(svg,300,486,"example scores; a real vocabulary has about 100,000 rows",{fs:12.5,fill:MUTE,a:"middle"});
/* bars */
W.pan=panel(svg,30,70,540,320,"Chance of each next token","bar-chart-3");
W.rows=TOK.map((t,i)=>{const y=130+i*30;const g=mk("g",{},W.pan);txt(g,48,y+5,t,{fs:14,wt:700,fill:COL[i]});mk("rect",{x:130,y:y-8,width:330,height:16,rx:5,fill:"#e8dfd2"},g);const f=mk("rect",{x:130,y:y-8,width:0,height:16,rx:5,fill:COL[i]},g);const tx=txt(g,552,y+5,"0.0%",{fs:14,wt:700,a:"end"});return{g,f,tx}});
W.form=txt(W.pan,300,376,"chance = e^(score / T), then divide by the total",{fs:13,fill:MUTE,a:"middle"});
/* slider */
W.sl=mk("g",{},svg);txt(W.sl,40,433,"temperature",{fs:13,wt:600});mk("line",{x1:150,y1:428,x2:470,y2:428,stroke:EDGE,"stroke-width":3,"stroke-linecap":"round"},W.sl);
[0,1,2].forEach(v=>{mk("line",{x1:150+v*160,y1:421,x2:150+v*160,y2:435,stroke:EDGE,"stroke-width":1.5},W.sl);txt(W.sl,150+v*160,454,String(v),{fs:12,fill:MUTE,a:"middle"})});
W.knob=mk("circle",{r:10,cx:0,cy:428,fill:DARK,stroke:"#fff","stroke-width":3},W.sl);
W.val=pill(W.sl,"T = 1.0",{fs:14,w:58,fill:BLUE});S(W.val,{x:526,y:428});
setT=(T)=>{S(W.knob,{x:150+T*160});W.val.lastChild.textContent="T = "+T.toFixed(1);const p=sm(T);W.rows.forEach((r,i)=>{r.f.setAttribute("width",330*p[i]);r.tx.textContent=pc(p[i])})};
setT(1);
/* step 5: temperature 0 */
W.z1=panel(svg,30,90,540,170,"Temperature 0 means greedy","target");
txt(W.z1,48,148,"T = 0 would divide every score by zero, which is",{fs:14});txt(W.z1,48,172,"not possible. So APIs treat 0 as: always take the",{fs:14});txt(W.z1,48,196,"highest score.",{fs:14});
W.z1p=pill(W.z1,"apple 100%",{fs:14,fill:"#cfe5b4",stroke:GOOD});S(W.z1p,{x:480,y:228});
W.z2=panel(svg,30,290,540,210,"Still, two runs can differ a little","dices",{head:AMBER});
const run=(y,lab,a,b,win,col)=>{const g=mk("g",{},W.z2);txt(g,48,y,lab,{fs:14,wt:700});txt(g,128,y,"apple "+a+"  banana "+b,{fs:14});const p=pill(g,win,{fs:13,fill:col,stroke:EDGE,w:48});S(p,{x:500,y:y-5});return g};
W.z2a=run(352,"run 1","4.0001","4.0000","apple","#cfe5b4");W.z2b=run(392,"run 2","3.9999","4.0000","banana","#fde9d6");
txt(W.z2,48,438,"Tiny rounding differences in the maths can flip",{fs:13,fill:MUTE});txt(W.z2,48,458,"a near tie. (example scores, not real output)",{fs:13,fill:MUTE});
/* step 6: three mini charts */
W.rc=[[.2,P02,"steady"],[1,P1,"balanced"],[2,P2,"adventurous"]].map(([T,p,role],k)=>{const x=20+k*190;const g=mk("g",{},svg);box(g,x,100,180,330);
txt(g,x+90,132,"T = "+T.toFixed(1),{fs:18,wt:700,a:"middle"});txt(g,x+90,156,"apple "+pc(p[0]),{fs:13,fill:MUTE,a:"middle"});
p.forEach((v,i)=>{const h=Math.max(1.5,v*130);mk("rect",{x:x+14+i*19,y:310-h,width:15,height:h,fill:COL[i],stroke:EDGE,"stroke-width":1},g)});
mk("line",{x1:x+10,y1:311,x2:x+170,y2:311,stroke:EDGE,"stroke-width":1.5},g);
txt(g,x+90,340,"10 picks, "+dist(DR[T])+(dist(DR[T])===1?" kind":" kinds"),{fs:12.5,a:"middle"});
const r=pill(g,role,{fs:13,fill:T===1?BLUE:T<1?GREENBG:AMBER});S(r,{x:x+90,y:392});return g});
W.rcL=txt(svg,300,458,"bars left to right: apple banana orange mango grape kiwi cloud seven",{fs:12,fill:MUTE,a:"middle"});
W.rcP=pill(svg,"same prompt, same scores: only the dial changed",{fs:13.5,fill:PAPER});S(W.rcP,{x:300,y:510});
hid(W.prompt,W.dg,W.ar0,W.cA,W.cB,W.tab,W.tabN,W.tabX,W.pan,W.sl,W.z1,W.z2,...W.rc,W.rcL,W.rcP);
}
const tweenT=(tl,a,b,at,d)=>{const o={v:a};tl.fromTo(o,{v:a},{v:b,duration:d,ease:"power1.inOut",onUpdate:()=>setT(o.v)},at)};
const STEPS=[
tl=>{inn(tl,W.prompt,.3,{x:300,y0:40});tl.to(W.ar0,{autoAlpha:1,duration:.4},.9);tl.set(W.dg,{y:104},.9);tl.call(()=>setDraws(DR[1]),null,.9);
tl.fromTo(W.dg,{autoAlpha:0},{autoAlpha:1,duration:.4},1.2);W.ch.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.25},1.5+i*.2));
inn(tl,W.cA,4.2);inn(tl,W.cB,5.2)},
tl=>{out(tl,[W.cA,W.cB,W.ar0,W.dg],0,.4);inn(tl,W.prompt,0,{x:300,y0:40});tl.to(W.tab,{autoAlpha:1,duration:.5},.5);
W.tr.forEach((r,i)=>{const o={v:0};tl.fromTo(r.g,{autoAlpha:0},{autoAlpha:1,duration:.3},1+i*.35);count(tl,r.c,0,r.p*100,1.6+i*.35,.6,v=>v.toFixed(1)+"%")});
tl.to(W.trT,{autoAlpha:1,duration:.4},4.2);inn(tl,W.tabN,4.8,{y0:0});inn(tl,W.tabX,5.4)},
tl=>{out(tl,[W.tab,W.tabN,W.tabX],0,.4);tl.to(W.pan,{autoAlpha:1,duration:.5},.5);
W.rows.forEach((r,i)=>tl.fromTo(r.f,{attr:{width:0}},{attr:{width:330*P1[i]},duration:.7,ease:"power2.out"},.9+i*.15));
W.rows.forEach((r,i)=>count(tl,r.tx,0,P1[i]*100,.9+i*.15,.7,v=>v.toFixed(1)+"%"));
tl.call(()=>setT(1),null,2.4);tl.to(W.sl,{autoAlpha:1,duration:.5},3.4);
tl.fromTo(W.knob,{scale:1,svgOrigin:"310 428"},{scale:1.35,duration:.3,yoyo:true,repeat:3,svgOrigin:"310 428"},4.2)},
tl=>{tweenT(tl,1,.2,.6,3);tl.call(()=>setDraws(DR[.2]),null,3.8);tl.fromTo(W.dg,{autoAlpha:0,y:478},{autoAlpha:1,y:478,duration:.4},3.8);W.ch.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.2},4.1+i*.15))},
tl=>{tl.to(W.dg,{autoAlpha:0,duration:.25},.2);tweenT(tl,.2,2,.6,3.4);tl.call(()=>setDraws(DR[2]),null,4.2);tl.to(W.dg,{autoAlpha:1,duration:.4},4.2);W.ch.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.2},4.4+i*.15))},
tl=>{out(tl,[W.pan,W.sl,W.dg],0,.4);tl.to(W.z1,{autoAlpha:1,duration:.5},.6);inn(tl,W.z1p,1.4,{x:480,y0:228});tl.to(W.z2,{autoAlpha:1,duration:.5},3);tl.to(W.z2a,{autoAlpha:1,duration:.3},3.6);tl.to(W.z2b,{autoAlpha:1,duration:.3},4.8)},
tl=>{out(tl,[W.z1,W.z2,W.prompt],0,.4);W.rc.forEach((g,i)=>inn(tl,g,.6+i*.7));inn(tl,W.rcL,3.2);inn(tl,W.rcP,4.2,{x:300,y0:510})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why does the same prompt give different answers?",h:"Same prompt, different fruit",b:`<p>Run "My favorite fruit is" ten times and the model does not always say the same fruit. Sometimes that is good, sometimes it is not.</p><p>A support bot should repeat itself. A name brainstorm should not. What lets us choose?</p>`,k:"Different jobs need different amounts of variety.",f:"The ten picks are an example run, drawn at random from the odds shown in the next steps."},
{t:"Scores to chances",tag:"STEP 1",q:"Where do the chances come from?",h:"Scores become chances",b:`<p>For each token the model first outputs a raw <b>score</b> (the technical name is <b>logit</b>). It can be any number, even negative.</p><p>To get chances, make each score positive with e^score, then divide by the total. Apple ends up at ${pc(P1[0])}.</p>`,k:"Chance = e^score divided by the sum of all e^scores.",f:"Example scores for 8 tokens. Real models score about 100,000 tokens."},
{t:"The dial",tag:"STEP 2",q:"What can we change here?",h:"Temperature divides the scores",b:`<p><b>Temperature</b>, written T, is a number each score is divided by before the step you just saw.</p><p>At T = 1 nothing changes: these are the same chances as before. Now we turn the dial.</p>`,k:"Temperature reshapes the chances without changing the scores.",f:"Many APIs let you set T from 0 up to 1 or 2; check your provider."},
{t:"Low",tag:"STEP 3",q:"What happens when T goes down?",h:"Near 0: one clear winner",b:`<p>Dividing by a small T makes score gaps bigger. At T = 0.2 apple has ${pc(P02[0])} and the rest are close to zero.</p><p>In ten picks, ${DR[.2].filter(i=>i===0).length} are apple. The answer is steady.</p>`,k:"Low temperature sharpens the chances, so the answer repeats.",f:"The ten picks are drawn from the chances on screen."},
{t:"High",tag:"STEP 4",q:"And when T goes up?",h:"Near 2: a flatter spread",b:`<p>Dividing by a large T shrinks score gaps. At T = 2 apple drops to ${pc(P2[0])}, and even "cloud" gets ${pc(P2[6])}.</p><p>The ten picks now use ${dist(DR[2])} different tokens, so the answers vary, and odd ones can slip in.</p>`,k:"High temperature flattens the chances: more variety, more risk.",f:"A flatter spread never changes which token has the top score."},
{t:"Zero",tag:"STEP 5",q:"What is T = 0 then?",h:"Zero means greedy, mostly",b:`<p>Dividing by zero is impossible, so APIs treat T = 0 as <b>greedy</b>: always take the highest score.</p><p>Even so, outputs can differ slightly between runs: tiny rounding differences can flip a near tie.</p>`,k:"Temperature 0 is almost, but not fully, repeatable.",f:"Why runs differ depends on the hardware and server, so providers rarely promise identical output."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So which setting fits which job?",h:"One dial, three behaviours",b:`<p>Same prompt, same scores, three values of T. Low T gives ${dist(DR[.2])} fruit in ten picks, T = 1 gives ${dist(DR[1])}, and T = 2 gives ${dist(DR[2])}.</p><p>Support bot: keep T low. Name brainstorm: turn it up. Picking a value per task is covered in Choosing settings by task.</p>`,k:"Lower T for steady answers, higher T for variety."}];
const LEARN=["Scores become chances","What temperature does","Low and high temperature","Temperature 0","Matching T to the job"];
const LMAP=[0,1,2,3,3,4,5];
const MQ=[["Temperature changes the scores the model has learned",0,"No. The learned scores stay the same; temperature only reshapes the chances."],["Lower temperature makes the top token more likely to be picked",1,"Right. Dividing by a small T widens the gaps, so the top token takes most of the chance."],["Temperature 0 guarantees the exact same text every time",0,"Not quite. It is greedy, but tiny rounding differences can still change a near tie."]];
