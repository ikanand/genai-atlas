/* Running example: "3 pens cost $2. How much do 12 pens cost" (right answer $8). The five runs are example outputs. */
const PATHS=[["12 pens = 4 groups of 3, 4 × $2","$8",1],["3 pens $2, so 12 pens 4 × $2","$8",1],["12 pens × $2 each","$24",0],["12 ÷ 3 = 4, then 4 × 2 = 8","$8",1],["12 ÷ 3 = 4, then 4 + 2 = 6","$6",0]];
const LY=i=>110+i*70;
function buildWorld(){resetWorld();
W.q=mk("g",{},svg);box(W.q,40,22,520,70);txt(W.q,56,44,"Question (example)",{fs:12,fill:MUTE,wt:600});txt(W.q,56,74,"3 pens cost $2. How much do 12 pens cost",{fs:16,wt:700});
/* step 0 */
W.one=mk("g",{},svg);box(W.one,40,130,520,100);txt(W.one,56,156,"one run, thinking step by step",{fs:12,fill:MUTE,wt:600});txt(W.one,56,204,"12 pens × $2 each",{fs:18,wt:700});
W.o1=pill(W.one,"$24",{fs:18,fill:AMBER,stroke:BAD,tc:BAD});S(W.o1,{x:490,y:198});
W.x0=pill(svg,"wrong: it read $2 as the price of one pen",{fs:13,icon:"x",fill:AMBER,stroke:BAD,tc:BAD,ic:BAD});S(W.x0,{x:300,y:290});
W.n0a=txt(svg,300,350,"Chain-of-thought gives one path.",{fs:14,fill:MUTE,a:"middle"});
W.n0b=txt(svg,300,376,"If that path slips, the answer is wrong and nothing warns us.",{fs:14,fill:MUTE,a:"middle"});
/* step 1-2 lanes */
W.lanes=PATHS.map((p,i)=>{const g=mk("g",{},svg);box(g,40,LY(i),520,58,{flat:1});txt(g,56,LY(i)+22,"run "+(i+1),{fs:12,fill:MUTE,wt:600});txt(g,56,LY(i)+44,p[0],{fs:15,wt:600});return g});
W.n1a=txt(svg,300,486,"Same question, 5 separate runs.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n1b=txt(svg,300,510,"A temperature above 0 makes each path differ (see Temperature).",{fs:13,fill:MUTE,a:"middle"});
W.ans=PATHS.map((p,i)=>{const g=pill(svg,p[1],{fs:16,fill:PAPER,stroke:EDGE});S(g,{x:500,y:LY(i)+29});return g});
W.n2a=txt(svg,300,486,"The paths differ, but several reach the same answer.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n2b=txt(svg,300,510,"We keep only the final answer of each run.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 tally */
W.tal=panel(svg,40,120,520,250,"Vote on the final answers","bar-chart-3");
const TV=[["$8",3,GOOD],["$24",1,BAD],["$6",1,BAD]];
W.tv=TV.map((r,i)=>{const y=206+i*56;txt(W.tal,60,y+6,r[0],{fs:18,wt:700});mk("rect",{x:140,y:y-12,width:290,height:24,rx:6,fill:"#e8dfd2"},W.tal);const f=mk("rect",{x:140,y:y-12,width:0,height:24,rx:6,fill:r[2]},W.tal);const t=txt(W.tal,540,y+6,"0 votes",{fs:15,wt:700,a:"end"});return{f,t,n:r[1]}});
W.win=pill(svg,"most common answer: $8",{fs:16,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.win,{x:300,y:416});
W.n3a=txt(svg,300,466,"Only the final answers are counted, not the reasoning.",{fs:13.5,fill:MUTE,a:"middle"});
W.n3b=txt(svg,300,490,"Right paths tend to agree. Wrong paths tend to scatter.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 4 cost */
W.cost=panel(svg,40,120,520,200,"Cost of the vote","coins");
txt(W.cost,60,206,"1 run",{fs:16,wt:700});mk("rect",{x:150,y:190,width:290,height:24,rx:6,fill:"#e8dfd2"},W.cost);W.cf1=mk("rect",{x:150,y:190,width:0,height:24,rx:6,fill:"#1d4ed8"},W.cost);W.ct1=txt(W.cost,540,208,"0×",{fs:18,wt:700,a:"end"});
txt(W.cost,60,266,"5 runs",{fs:16,wt:700});mk("rect",{x:150,y:250,width:290,height:24,rx:6,fill:"#e8dfd2"},W.cost);W.cf2=mk("rect",{x:150,y:250,width:0,height:24,rx:6,fill:"#b45309"},W.cost);W.ct2=txt(W.cost,540,268,"0×",{fs:18,wt:700,a:"end"});
W.n4a=txt(svg,300,366,"About 5 times the output tokens and cost (example).",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n4b=txt(svg,300,396,"Runs can go out in parallel, so waiting grows less than cost.",{fs:13.5,fill:MUTE,a:"middle"});
W.n4c=txt(svg,300,422,"It needs answers you can compare: a number, a label, a choice.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 5 recap */
W.rc=PATHS.map((p,i)=>{const g=pill(svg,p[1],{fs:16,fill:p[2]?"#cfe5b4":AMBER,stroke:p[2]?GOOD:BAD,tc:p[2]?"#2c4a17":BAD});S(g,{x:100+i*100,y:160});return g});
W.ra=PATHS.map((p,i)=>arrow(svg,100+i*100,182,300+(i-2)*34,246));
W.vote=pill(svg,"majority vote",{fs:16,icon:"check",fill:PAPER,stroke:EDGE});S(W.vote,{x:300,y:270});
W.ra2=arrow(svg,300,294,300,340);
W.fin=pill(svg,"$8",{fs:30,fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17"});S(W.fin,{x:300,y:376});
W.rcap=pill(svg,"five paths, one vote, one answer",{fs:14,icon:"sparkles",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rcap,{x:300,y:470});
hid(W.q,W.one,W.x0,W.n0a,W.n0b,...W.lanes,W.n1a,W.n1b,...W.ans,W.n2a,W.n2b,W.tal,W.win,W.n3a,W.n3b,W.cost,W.n4a,W.n4b,W.n4c,...W.rc,...W.ra,W.vote,W.ra2,W.fin,W.rcap);
}
const STEPS=[
tl=>{inn(tl,W.q,.3);inn(tl,W.one,1.2);inn(tl,W.x0,3.0,{x:300,y0:290});inn(tl,W.n0a,4.4);inn(tl,W.n0b,5.0)},
tl=>{out(tl,[W.one,W.x0,W.n0a,W.n0b],0,.4);W.lanes.forEach((g,i)=>inn(tl,g,.6+i*.7));inn(tl,W.n1a,4.3);inn(tl,W.n1b,4.9)},
tl=>{out(tl,[W.n1a,W.n1b],0,.4);W.ans.forEach((g,i)=>inn(tl,g,.6+i*.6,{x:500,y0:LY(i)+29}));inn(tl,W.n2a,4.2);inn(tl,W.n2b,4.8)},
tl=>{out(tl,[...W.lanes,...W.ans,W.n2a,W.n2b],0,.4);tl.to(W.tal,{autoAlpha:1,duration:.5},.6);
W.tv.forEach((r,i)=>{const at=1.2+i*.9;tl.to(r.f,{attr:{width:r.n*96.6},duration:.7,ease:"power2.out"},at);count(tl,r.t,0,r.n,at,.7,v=>{const k=Math.round(v);return k+(k===1?" vote":" votes")})});
inn(tl,W.win,4.4,{x:300,y0:416});inn(tl,W.n3a,5.2);inn(tl,W.n3b,5.8)},
tl=>{out(tl,[W.tal,W.win,W.n3a,W.n3b],0,.4);tl.to(W.cost,{autoAlpha:1,duration:.5},.5);
tl.to(W.cf1,{attr:{width:58},duration:.7},1.2);count(tl,W.ct1,0,1,1.2,.7,v=>Math.round(v)+"×");
tl.to(W.cf2,{attr:{width:290},duration:.9},2.2);count(tl,W.ct2,0,5,2.2,.9,v=>Math.round(v)+"×");
inn(tl,W.n4a,3.6);inn(tl,W.n4b,4.6);inn(tl,W.n4c,5.6)},
tl=>{out(tl,[W.cost,W.n4a,W.n4b,W.n4c],0,.4);W.rc.forEach((g,i)=>inn(tl,g,.6+i*.15,{x:100+i*100,y0:160}));W.ra.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},1.6+i*.1));
inn(tl,W.vote,2.4,{x:300,y0:270});tl.to(W.ra2,{autoAlpha:1,duration:.4},3.2);inn(tl,W.fin,3.6,{x:300,y0:376});inn(tl,W.rcap,4.6,{x:300,y0:470})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"What if a single reasoning run goes wrong?",h:"One path can slip",b:`<p>We ask: <b>3 pens cost $2, how much do 12 pens cost</b>. The model thinks step by step, a method called chain-of-thought.</p><p>This run reads $2 as the price of one pen and answers $24. That is wrong, and nothing in the answer tells us.</p>`,k:"A single reasoning path can be wrong without any warning."},
{t:"Many runs",tag:"STEP 1",q:"Can we avoid trusting one path?",h:"Ask the same question several times",b:`<p>Run the same prompt 5 times. With a temperature above 0 the model picks slightly different words each time, so the reasoning takes different paths.</p><p>These runs are called <b>samples</b>.</p>`,k:"Several samples give several independent attempts.",f:"If the temperature is 0 the runs are nearly identical, and repeating them gains nothing."},
{t:"Final answers",tag:"STEP 2",q:"How do we compare the paths?",h:"Keep only the final answer",b:`<p>The paths use different words, so we do not compare them directly. We take the last answer of each run.</p><p>Here three runs say $8, one says $24 and one says $6.</p>`,k:"Compare final answers, not the reasoning text.",f:"The five runs are example outputs, not measured results."},
{t:"Vote",tag:"STEP 3",q:"Which answer do we trust?",h:"Take the most common answer",b:`<p>Count how often each answer appears. $8 appears 3 times, the others once each.</p><p>The most common answer wins, so we return <b>$8</b>.</p>`,k:"Right paths tend to agree, wrong paths tend to scatter.",f:"This is not a guarantee. A wrong answer can still be the most common one."},
{t:"Cost",tag:"STEP 4",q:"What does this cost?",h:"Five runs cost about five times as much",b:`<p>Each run uses its own tokens, so 5 runs cost about 5 times one run. You can send them in parallel, so the wait grows less than the bill.</p><p>It also needs answers that can be counted, like a number or a label.</p>`,k:"Pay more tokens for a more reliable answer.",f:"The factor is an example. It depends on how many runs you choose."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So what happened to our wrong $24?",h:"The vote outvoted the slip",b:`<p>The run that said $24 was still wrong, but it was alone. Three runs said $8, so the final answer is $8.</p><p>Use it where one wrong answer is costly and the answer is short.</p>`,k:"Sample several paths, vote on the final answer."}];
const LEARN=["Why one path can be wrong","How to sample several paths","Why we compare final answers","How the vote picks","What it costs"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Different runs must take different paths, or there is nothing to vote on",1,"Right. At temperature 0 the runs would repeat, so the vote adds nothing."],["Because a higher temperature makes answers always correct",0,"No. It only makes the paths differ. The vote is what improves reliability."],["Because the vote needs fewer tokens",0,"No. It uses several times more tokens, not fewer."]];
