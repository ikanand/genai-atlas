/* Running example: two versions of the bot's answer to "return after 40 days?". Scores and counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const AT=["No. Returns are accepted within 30 days of delivery.","Thanks for asking! Returns are accepted within 30 days of delivery, so day 40 is outside the window."];
function buildWorld(){resetWorld();
/* step 0: unstable scores */
W.sc=panel(svg,60,90,480,230,"Judge scores out of 10, same two answers","table-2");
txt(W.sc,100,160,"",{fs:12});txt(W.sc,230,158,"answer A",{fs:13,wt:700,a:"middle"});txt(W.sc,370,158,"answer B",{fs:13,wt:700,a:"middle"});
const RS=[[8,7],[7,9],[9,8]];W.rs=RS.map((r,i)=>{const g=mk("g",{},svg),y=176+i*46;mk("rect",{x:72,y,width:456,height:38,rx:6,fill:i%2?"#f3ebdd":"#fbf5ea"},g);txt(g,86,y+25,"run "+(i+1),{fs:13,fill:MUTE,wt:600});txt(g,230,y+26,String(r[0]),{fs:20,wt:700,a:"middle",fill:r[0]>r[1]?GOOD:TXT});txt(g,370,y+26,String(r[1]),{fs:20,wt:700,a:"middle",fill:r[1]>r[0]?GOOD:TXT});return g});
W.p0=txt(svg,300,370,"Which answer is better? It changes with every run.",{fs:14,wt:700,a:"middle"});W.p0b=txt(svg,300,398,"An absolute number from 1 to 10 is a hard call for a model.",{fs:13,fill:MUTE,a:"middle"});
/* step 1: pairwise */
W.qq=pill(svg,"return after 40 days?",{fs:14,icon:"message-square"});S(W.qq,{x:300,y:60});
W.ca=mk("g",{},svg);box(W.ca,40,100,250,130);txt(W.ca,56,126,"Answer A",{fs:12,fill:MUTE,wt:600});["No. Returns are accepted","within 30 days of","delivery."].forEach((s,i)=>txt(W.ca,56,152+i*22,s,{fs:13.5,wt:600}));
W.cb2=mk("g",{},svg);box(W.cb2,310,100,250,130);txt(W.cb2,326,126,"Answer B",{fs:12,fill:MUTE,wt:600});["Thanks for asking! Returns","are accepted within 30","days, so day 40 is outside."].forEach((s,i)=>txt(W.cb2,326,152+i*22,s,{fs:13,wt:600}));
W.jp=pill(svg,"Judge LLM",{fs:16,icon:"scale",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.jp,{x:300,y:295});
W.pa1=arrow(svg,165,232,270,276);W.pa2=arrow(svg,435,232,330,276);
W.vp=pill(svg,"A is better: states the policy directly",{fs:14,icon:"check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.vp,{x:300,y:370});W.pa3=arrow(svg,300,318,300,346);
W.pn=txt(svg,300,430,"Choosing the better of two is an easier call than picking a number.",{fs:13,fill:MUTE,a:"middle"});
/* step 2: position bias */
W.pb=panel(svg,30,90,540,330,"Swap the order and ask twice","arrow-up-down");
W.pr=[["Pair 1","A first","first","B first","second","A wins","check",GOOD],["Pair 2","A first","first","B first","first","tie","minus","#b45309"]].map((r,i)=>{const g=mk("g",{},svg),y=150+i*120;box(g,44,y,512,104,{flat:1,fill:"#fbf5ea"});txt(g,60,y+26,r[0],{fs:14,wt:700});
txt(g,60,y+52,"order: A then B",{fs:12.5,fill:MUTE});txt(g,60,y+76,"judge: "+r[2]+" is better",{fs:13,wt:600});
txt(g,260,y+52,"order: B then A",{fs:12.5,fill:MUTE});txt(g,260,y+76,"judge: "+r[4]+" is better",{fs:13,wt:600});
const p=pill(g,r[5],{fs:14,icon:r[6],fill:i?"#fde68a":"#cfe5b4",stroke:r[7],tc:i?"#7a3410":"#2c4a17",ic:r[7]});S(p,{x:490,y:y+52});return g});
W.pbn=txt(svg,300,450,"Pair 2: the verdict follows the position, not the answer.",{fs:13.5,wt:700,a:"middle"});W.pbn2=txt(svg,300,476,"Count a win only when both orders agree. Otherwise call it a tie.",{fs:13,fill:MUTE,a:"middle"});
/* step 3: win rate */
W.wr=mk("g",{},svg);box(W.wr,40,100,520,230);txt(W.wr,60,130,"50 pairs, both orders checked (example)",{fs:12,fill:MUTE,wt:600});
W.w1=mk("rect",{x:60,y:170,width:0,height:36,rx:0,fill:GOOD},W.wr);W.w2=mk("rect",{x:60,y:170,width:0,height:36,fill:"#c8bfae"},W.wr);W.w3=mk("rect",{x:60,y:170,width:0,height:36,fill:"#e0b052"},W.wr);
W.wl=mk("g",{},W.wr);txt(W.wl,60,236,"A wins 32",{fs:14,wt:700,fill:GOOD});txt(W.wl,300,236,"ties 4",{fs:14,wt:700,a:"middle",fill:MUTE});txt(W.wl,540,236,"B wins 14",{fs:14,wt:700,a:"end",fill:"#7a5410"});
txt(W.wr,60,290,"A win rate",{fs:15,wt:700});W.wv=txt(W.wr,540,292,"0%",{fs:26,wt:700,a:"end",fill:GOOD});
W.wn=txt(svg,300,380,"32 of 50 is 64% for A. The 4 ties are not counted as wins.",{fs:13,fill:MUTE,a:"middle"});W.wn2=txt(svg,300,404,"A win rate says which version people would likely prefer.",{fs:13,fill:MUTE,a:"middle"});
/* step 4: rubric */
W.rbt=panel(svg,30,90,540,300,"Rubric for answer A (scores 0 to 2)","clipboard-list");
const RB=[["Correct policy","2 states 30 days, 1 vague, 0 wrong",2],["Answers the question","2 says yes or no, 1 partly, 0 not",2],["Polite tone","2 friendly, 1 neutral, 0 rude",1]];
W.rbr=RB.map((r,i)=>{const g=mk("g",{},svg),y=148+i*66;mk("rect",{x:42,y,width:516,height:56,rx:8,fill:i%2?"#f3ebdd":"#fbf5ea"},g);txt(g,56,y+24,r[0],{fs:14.5,wt:700});txt(g,56,y+44,r[1],{fs:12,fill:MUTE});const s=txt(g,540,y+36,"0 / 2",{fs:20,wt:700,a:"end"});g.s=s;g.v=r[2];return g});
W.rbt2=txt(svg,60,372,"Total",{fs:15,wt:700});W.rbv=txt(svg,540,374,"0 / 6",{fs:24,wt:700,a:"end",fill:GOOD});
W.rbn=txt(svg,300,425,"Describing each score level in words keeps the judge steady.",{fs:13,fill:MUTE,a:"middle"});W.rbn2=txt(svg,300,449,"Scores per criterion show what is weak, not just that it is.",{fs:13,fill:MUTE,a:"middle"});
/* step 5: calibrate */
W.cl=mk("g",{},svg);box(W.cl,40,100,520,250);txt(W.cl,60,130,"30 pairs a person also judged (example)",{fs:12,fill:MUTE,wt:600});
W.cd=[];for(let i=0;i<30;i++){const r=Math.floor(i/10),c=i%10,ok=![4,13,17,21,26,28].includes(i);const g=mk("g",{},W.cl);mk("rect",{x:70+c*46,y:150+r*44,width:38,height:34,rx:6,fill:ok?"#cfe5b4":"#f6c9c4",stroke:ok?GOOD:BAD,"stroke-width":1.5},g);W.cd.push(g)}
W.cs=txt(W.cl,60,310,"Judge agrees with the person on 24 of 30 = 80%",{fs:14.5,wt:700});
W.cn=txt(svg,300,400,"Read the 6 disagreements, rewrite the unclear criterion, measure again.",{fs:13,fill:MUTE,a:"middle"});W.cn2=txt(svg,300,424,"Use the same process as in LLM-as-judge.",{fs:13,fill:MUTE,a:"middle"});
/* step 6: recap */
W.rc=mk("g",{},svg);box(W.rc,40,100,520,270);const RC=[["columns-2","Pairwise: which of two is better"],["arrow-up-down","Run both orders, count agreeing wins"],["clipboard-list","Rubric: score one answer per criterion"],["users","Calibrate both against people"]];RC.forEach((r,i)=>{ic(W.rc,r[0],76,150+i*56,22,"#2b2621");txt(W.rc,104,155+i*56,r[1],{fs:14.5,wt:600})});
W.fin=pill(svg,"A wins 64% of pairs and scores 5 of 6",{fs:13.5,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fin,{x:300,y:420});
hid(W.sc,...W.rs,W.p0,W.p0b,W.qq,W.ca,W.cb2,W.jp,W.pa1,W.pa2,W.vp,W.pa3,W.pn,W.pb,...W.pr,W.pbn,W.pbn2,W.wr,W.wn,W.wn2,W.rbt,...W.rbr,W.rbt2,W.rbv,W.rbn,W.rbn2,W.cl,W.cn,W.cn2,W.rc,W.fin);
}
const STEPS=[
tl=>{tl.to(W.sc,{autoAlpha:1,duration:.5},.3);W.rs.forEach((g,i)=>inn(tl,g,1.0+i*.9));inn(tl,W.p0,4.2);inn(tl,W.p0b,4.8)},
tl=>{out(tl,[W.sc,...W.rs,W.p0,W.p0b],0,.4);inn(tl,W.qq,.5,{x:300,y0:60});inn(tl,W.ca,1.0);inn(tl,W.cb2,1.6);tl.to([W.pa1,W.pa2],{autoAlpha:1,duration:.4},2.4);inn(tl,W.jp,2.8,{x:300,y0:295});tl.to(W.pa3,{autoAlpha:1,duration:.4},3.6);inn(tl,W.vp,4.0,{x:300,y0:370});inn(tl,W.pn,5.0)},
tl=>{out(tl,[W.qq,W.ca,W.cb2,W.jp,W.pa1,W.pa2,W.vp,W.pa3,W.pn],0,.4);tl.to(W.pb,{autoAlpha:1,duration:.5},.6);W.pr.forEach((g,i)=>inn(tl,g,1.2+i*1.6));inn(tl,W.pbn,4.8);inn(tl,W.pbn2,5.4)},
tl=>{out(tl,[W.pb,...W.pr,W.pbn,W.pbn2],0,.4);tl.to(W.wr,{autoAlpha:1,duration:.5},.6);
tl.to(W.w1,{attr:{width:480*32/50},duration:.8},1.2);tl.set(W.w2,{attr:{x:60+480*32/50}},1.2);tl.to(W.w2,{attr:{width:480*4/50},duration:.5},2.0);tl.set(W.w3,{attr:{x:60+480*36/50}},1.2);tl.to(W.w3,{attr:{width:480*14/50},duration:.6},2.4);
count(tl,W.wv,0,64,2.6,.8,v=>Math.round(v)+"%");inn(tl,W.wn,4.2);inn(tl,W.wn2,4.8)},
tl=>{out(tl,[W.wr,W.wn,W.wn2],0,.4);tl.to(W.rbt,{autoAlpha:1,duration:.5},.6);W.rbr.forEach((g,i)=>{inn(tl,g,1.0+i*.9);count(tl,g.s,0,g.v,1.6+i*.9,.5,v=>Math.round(v)+" / 2")});inn(tl,W.rbt2,4.0);tl.to(W.rbv,{autoAlpha:1,duration:.3},4.0);count(tl,W.rbv,0,5,4.0,.6,v=>Math.round(v)+" / 6");inn(tl,W.rbn,5.0);inn(tl,W.rbn2,5.6)},
tl=>{out(tl,[W.rbt,...W.rbr,W.rbt2,W.rbv,W.rbn,W.rbn2],0,.4);tl.to(W.cl,{autoAlpha:1,duration:.5},.6);W.cd.forEach((g,i)=>tl.fromTo(g,{autoAlpha:0},{autoAlpha:1,duration:.25},1.0+i*.06));inn(tl,W.cn,4.0);inn(tl,W.cn2,4.6)},
tl=>{out(tl,[W.cl,W.cn,W.cn2],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);inn(tl,W.fin,2.4,{x:300,y0:420})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why not just ask the judge for a score from 1 to 10?",h:"Absolute scores are unstable",b:`<p>We ask a judge to score two answers to "return after 40 days?" out of 10. Across three runs, A gets 8, 7, 9 and B gets 7, 9, 8.</p><p>Which one is better changes with each run, so the numbers tell us little.</p>`,k:"Models can be unsteady at picking a number on a long scale.",f:"Scores are made-up examples of the effect."},
{t:"Pairwise",tag:"STEP 1",q:"What is an easier question for a judge?",h:"Ask which of two is better",b:`<p>In <b>pairwise comparison</b>, the judge sees both answers to the same question and picks the better one, with a reason.</p><p>Here it picks A: it states the policy directly.</p>`,k:"Comparing two answers is often easier for a judge than scoring one.",f:"Pairwise judging is one of the setups used in the MT-Bench study."},
{t:"Order",tag:"STEP 2",q:"Does the order of the answers matter?",h:"Swap the order to catch position bias",b:`<p>Judges often lean toward the answer shown first. This is <b>position bias</b>.</p><p>So run every pair twice, A first then B first. Count a win only if both orders agree; if the verdict follows the position, call it a tie.</p>`,k:"A verdict that flips with the order is not a verdict.",f:"The two pairs are examples."},
{t:"Win rate",tag:"STEP 3",q:"How do many comparisons become one number?",h:"Count wins across many pairs",b:`<p>Compare the two versions on 50 test questions. A wins 32, B wins 14 and 4 are ties.</p><p>A's <b>win rate</b> is 32 of 50, which is 64%.</p>`,k:"A win rate tells you which version is likely preferred.",f:"Counts are examples. A small number of pairs can swing by luck, as in Why evaluate."},
{t:"Rubric",tag:"STEP 4",q:"What if we need a score for one answer?",h:"Score one answer on a rubric",b:`<p>A <b>rubric</b> lists criteria and says what each score means: for correct policy, 2 is "states 30 days", 1 is "vague", 0 is "wrong".</p><p>Answer A scores 2, 2 and 1, so 5 of 6, and the weak spot is tone.</p>`,k:"Defined score levels per criterion make scores steadier and more useful.",f:"Criteria and scores are examples."},
{t:"Calibrate",tag:"STEP 5",q:"Do we trust the judge's choices?",h:"Calibrate with people",b:`<p>On 30 pairs that a person also judged, the judge agrees on 24, which is 80%.</p><p>Read the 6 disagreements, rewrite the unclear criterion and measure again.</p>`,k:"Check both setups against human judgment before relying on them.",f:"Counts are examples."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"Which answer is better, and how good is it?",h:"A is preferred, and scores 5 of 6",b:`<p>Pairwise with both orders tells us which version people would likely prefer. The rubric tells us how good one answer is, per criterion.</p><p>Use pairwise to choose between versions and rubrics to track quality over time.</p>`,k:"Pairwise to compare, rubric to measure.",f:"Numbers are examples."}];
const LEARN=["Why 1 to 10 scores are unstable","How pairwise comparison works","What position bias is and the swap fix","How a win rate is computed","How a rubric scores one answer","How to calibrate with people"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Run both orders and count a win only when they agree",1,"Right. A win then cannot come from position alone."],["Show the better answer first every time",0,"No. That bakes the bias into the result."],["Average the scores from 1 to 10 over three runs and call it exact",0,"No. Averaging does not fix an unstable scale."]];
