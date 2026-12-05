/* Running example: grading the support bot's answers. Counts are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const CELLS=[[30,3],[2,15]]; /* rows: judge pass/fail, cols: human pass/fail */
const AGR=(CELLS[0][0]+CELLS[1][1])/50;
function buildWorld(){resetWorld();
/* step 0 */
W.ex=mk("g",{},svg);box(W.ex,40,90,240,100);txt(W.ex,56,118,"Expected answer",{fs:12,fill:MUTE,wt:600});txt(W.ex,56,152,"Refunds within 30 days.",{fs:13.5,wt:700});
W.an=mk("g",{},svg);box(W.an,320,90,240,100);txt(W.an,336,118,"Bot answer",{fs:12,fill:MUTE,wt:600});txt(W.an,336,148,"You have one month to",{fs:13.5,wt:700});txt(W.an,336,168,"ask for a refund.",{fs:13.5,wt:700});
W.sm=pill(svg,"word match: no match, fail",{fs:14,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.sm,{x:300,y:250});
W.sm2=txt(svg,300,300,"The answer is correct, but the words differ.",{fs:14,wt:700,a:"middle"});W.sm3=txt(svg,300,330,"Grading 200 answers by hand takes hours (see Human labeling).",{fs:13,fill:MUTE,a:"middle"});W.sm4=txt(svg,300,354,"We need a grader that understands meaning.",{fs:13,fill:MUTE,a:"middle"});
/* step 1 judge flow */
const IN=[["Question","message-square"],["Expected answer","list-checks"],["Bot answer","bot"]];
W.in=IN.map((r,i)=>{const g=pill(svg,r[0],{fs:14,icon:r[1],fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(g,{x:130,y:130+i*70});return g});
W.jg=pill(svg,"Judge LLM",{fs:17,icon:"scale",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.jg,{x:330,y:200});
W.ja=IN.map((r,i)=>arrow(svg,214+(i===1?30:0),130+i*70+(i===0?10:i===2?-10:0),262,190+i*10));
W.vd=mk("g",{},svg);box(W.vd,190,290,220,120,{fill:"#e6f1dc",stroke:GOOD});txt(W.vd,206,318,"verdict: pass",{fs:15,wt:700,fill:"#2c4a17"});txt(W.vd,206,346,"reason: one month matches",{fs:12.5});txt(W.vd,206,366,"the 30 day window",{fs:12.5});
W.jb=arrow(svg,330,224,330,286);
W.jn=txt(svg,300,450,"A judge is a second LLM that reads the case and grades it.",{fs:13.5,wt:700,a:"middle"});W.jn2=txt(svg,300,476,"It understands meaning, so one month matches 30 days.",{fs:13,fill:MUTE,a:"middle"});
/* step 2 rubric */
W.rb=panel(svg,30,90,540,330,"Judge instructions (example)","clipboard-list");
txt(W.rb,50,150,"Reply pass only if the answer",{fs:13.5,wt:700});
["states the same refund window as the expected answer","answers what the customer asked","adds no fact missing from the expected answer"].forEach((s,i)=>{ic(W.rb,"check",62,180+i*30,14,GOOD);txt(W.rb,82,185+i*30,s,{fs:13})});
mk("line",{x1:50,y1:282,x2:550,y2:282,stroke:"#d6ccbb","stroke-width":1.5},W.rb);
txt(W.rb,50,312,"Otherwise reply fail.",{fs:13.5,wt:700});txt(W.rb,50,344,"Answer as JSON with two keys:",{fs:13});txt(W.rb,50,370,"verdict (pass or fail) and reason (one sentence)",{fs:13,wt:600});
W.rn=txt(svg,300,460,"Clear criteria and a pass or fail answer are easier to judge",{fs:13,fill:MUTE,a:"middle"});W.rn2=txt(svg,300,482,"consistently than a score from 1 to 10.",{fs:13,fill:MUTE,a:"middle"});
/* step 3 modes */
W.m1=panel(svg,30,90,260,230,"Single answer","file-check");W.m2=panel(svg,310,90,260,230,"Pairwise","columns-2",{head:"#e4dcf7"});
["Judge reads one answer","and a rubric, then says","pass or fail, or gives","a score per criterion."].forEach((s,i)=>txt(W.m1,46,152+i*24,s,{fs:13.5}));
["Judge reads two answers","to the same question,","then says which one","is better."].forEach((s,i)=>txt(W.m2,326,152+i*24,s,{fs:13.5}));
txt(W.m1,46,276,"good for: a pass rate",{fs:12.5,fill:MUTE,wt:600});txt(W.m2,326,276,"good for: A against B",{fs:12.5,fill:MUTE,wt:600});
W.mn=txt(svg,300,370,"Both are covered in Pairwise comparison and rubric scoring.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 4 bias */
const BI=[["Position","arrow-up-down","Often prefers the first answer it reads","Swap the order and run twice"],["Length","ruler","Often prefers longer answers","Say length is not a criterion"],["Self-preference","user-round","May favour answers in its own style","Consider a different model as judge"]];
W.bi=BI.map((r,i)=>{const g=mk("g",{},svg),y=100+i*105;box(g,40,y,520,90,{flat:1});ic(g,r[1],72,y+45,24,"#2b2621");txt(g,104,y+34,r[0]+" bias",{fs:15,wt:700});txt(g,104,y+58,r[2],{fs:13});txt(g,104,y+78,"Fix: "+r[3],{fs:12.5,fill:GOOD,wt:600});return g});
W.bn=txt(svg,300,440,"A judge is a model, so it has biases. Test for them, do not assume.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 calibrate */
W.cl=panel(svg,40,90,300,250,"50 answers, judge vs people","table-2");
txt(W.cl,196,150,"people:",{fs:12,fill:MUTE,wt:600,a:"middle"});txt(W.cl,160,172,"pass",{fs:13,wt:600,a:"middle"});txt(W.cl,244,172,"fail",{fs:13,wt:600,a:"middle"});
txt(W.cl,58,214,"judge:",{fs:12,fill:MUTE,wt:600});txt(W.cl,58,240,"pass",{fs:13,wt:600});txt(W.cl,58,296,"fail",{fs:13,wt:600});
W.cc=[];CELLS.forEach((r,i)=>r.forEach((v,j)=>{const g=mk("g",{},svg),ok=i===j,x=120+j*84,y=190+i*56;box(g,x,y,76,48,{flat:1,rx:8,fill:ok?"#cfe5b4":"#f6c9c4",stroke:ok?GOOD:BAD});const t=txt(g,x+38,y+31,"0",{fs:20,wt:700,a:"middle"});W.cc.push({g,t,v})}));
W.ck=mk("g",{},svg);box(W.ck,360,90,200,250);txt(W.ck,376,124,"Agreement",{fs:12,fill:MUTE,wt:600});W.ag=txt(W.ck,376,168,"0%",{fs:34,wt:700,fill:GOOD});txt(W.ck,376,196,"(30 + 15) of 50",{fs:12,fill:MUTE});txt(W.ck,376,240,"Look at the 5 misses:",{fs:13,wt:700});txt(W.ck,376,264,"change the rubric",{fs:12.5});txt(W.ck,376,284,"where the judge errs,",{fs:12.5});txt(W.ck,376,304,"then measure again.",{fs:12.5});
W.cn=txt(svg,300,400,"Compare the judge with human labels before you trust it.",{fs:13.5,wt:700,a:"middle"});W.cn2=txt(svg,300,426,"Labels come from the process in Human labeling.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 recap */
W.rc=mk("g",{},svg);box(W.rc,40,100,520,250);const RC=[["scale","A judge LLM grades against a rubric"],["clipboard-list","Pass or fail, with a reason"],["arrow-up-down","Tested for position, length and self bias"],["users","Checked against human labels"]];RC.forEach((r,i)=>{ic(W.rc,r[0],76,150+i*52,22,"#2b2621");txt(W.rc,104,155+i*52,r[1],{fs:14.5,wt:600})});
W.fin=pill(svg,"200 answers graded in minutes, 90% agreement",{fs:14,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fin,{x:300,y:410});
hid(W.ex,W.an,W.sm,W.sm2,W.sm3,W.sm4,...W.in,W.jg,...W.ja,W.vd,W.jb,W.jn,W.jn2,W.rb,W.rn,W.rn2,W.m1,W.m2,W.mn,...W.bi,W.bn,W.cl,...W.cc.map(c=>c.g),W.ck,W.cn,W.cn2,W.rc,W.fin);
}
const STEPS=[
tl=>{inn(tl,W.ex,.3);inn(tl,W.an,1.2);inn(tl,W.sm,2.6,{x:300,y0:250});inn(tl,W.sm2,3.8);inn(tl,W.sm3,4.6);inn(tl,W.sm4,5.2)},
tl=>{out(tl,[W.ex,W.an,W.sm,W.sm2,W.sm3,W.sm4],0,.4);W.in.forEach((g,i)=>inn(tl,g,.6+i*.3,{x:130,y0:130+i*70}));inn(tl,W.jg,1.8,{x:330,y0:200});W.ja.forEach((a,i)=>tl.to(a,{autoAlpha:1,duration:.4},2.2+i*.15));tl.to(W.jb,{autoAlpha:1,duration:.4},3.2);tl.to(W.vd,{autoAlpha:1,duration:.5},3.6);inn(tl,W.jn,4.8);inn(tl,W.jn2,5.4)},
tl=>{out(tl,[...W.in,W.jg,...W.ja,W.jb,W.vd,W.jn,W.jn2],0,.4);tl.to(W.rb,{autoAlpha:1,duration:.5},.6);inn(tl,W.rn,3.4);inn(tl,W.rn2,3.8)},
tl=>{out(tl,[W.rb,W.rn,W.rn2],0,.4);inn(tl,W.m1,.6);inn(tl,W.m2,1.8);inn(tl,W.mn,3.4)},
tl=>{out(tl,[W.m1,W.m2,W.mn],0,.4);W.bi.forEach((g,i)=>inn(tl,g,.6+i*.9));inn(tl,W.bn,3.8)},
tl=>{out(tl,[...W.bi,W.bn],0,.4);tl.to(W.cl,{autoAlpha:1,duration:.5},.6);W.cc.forEach((c,i)=>{tl.to(c.g,{autoAlpha:1,duration:.3},1.0+i*.4);count(tl,c.t,0,c.v,1.0+i*.4,.6,v=>Math.round(v))});tl.to(W.ck,{autoAlpha:1,duration:.5},3.0);count(tl,W.ag,0,AGR*100,3.4,.8,v=>Math.round(v)+"%");inn(tl,W.cn,4.6);inn(tl,W.cn2,5.2)},
tl=>{out(tl,[W.cl,...W.cc.map(c=>c.g),W.ck,W.cn,W.cn2],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);inn(tl,W.fin,2.4,{x:300,y0:410})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we grade answers that are worded differently?",h:"Matching words misses correct answers",b:`<p>The expected answer says "Refunds within 30 days". The bot says "You have one month to ask for a refund." It is correct, but a word match calls it a fail.</p><p>People can grade it, but 200 answers take hours.</p>`,k:"We need a grader that understands meaning and is fast.",f:"Examples are made up."},
{t:"Judge",tag:"STEP 1",q:"Can a model do the grading?",h:"A second model grades the answer",b:`<p>Give a model the question, the expected answer and the bot's answer, and ask it to grade. This is an <b>LLM-as-judge</b>.</p><p>It reads meaning, so "one month" matches "30 days", and it returns a verdict with a reason.</p>`,k:"An LLM-as-judge grades answers by meaning, at machine speed.",f:"The reason line is an example of the judge's output."},
{t:"Rubric",tag:"STEP 2",q:"How do we make its grades consistent?",h:"Give the judge a clear rubric",b:`<p>A <b>rubric</b> is a list of criteria. Ours: same refund window, answers the question, adds nothing new.</p><p>Ask for a simple pass or fail plus a one-sentence reason, in JSON so a program can read it.</p>`,k:"Clear criteria and a simple scale give steadier grades.",f:"The rubric is an example. The reason helps you debug the judge."},
{t:"Two ways",tag:"STEP 3",q:"Does the judge always grade one answer at a time?",h:"One answer, or two side by side",b:`<p>A judge can grade a single answer against the rubric, which gives a pass rate.</p><p>Or it can read two answers and pick the better one, which compares versions directly.</p>`,k:"Single grading gives a rate. Pairwise gives a preference.",f:"Both are covered in Pairwise comparison and rubric scoring."},
{t:"Bias",tag:"STEP 4",q:"Is the judge always fair?",h:"Judges have biases",b:`<p>Studies find judge models can prefer the first answer they read, prefer longer answers and favour their own style.</p><p>Test for each: swap the order, say length does not matter and consider using a different model as judge.</p>`,k:"A judge is a model. Test its biases.",f:"Bias types follow the MT-Bench study. How strong each is depends on the judge model."},
{t:"Calibrate",tag:"STEP 5",q:"How do we know we can trust it?",h:"Check the judge against humans",b:`<p>Take 50 answers that people already labeled and let the judge grade them. They agree on 45 of 50, which is 90%.</p><p>Look at the 5 misses, fix the rubric where the judge went wrong and measure again.</p>`,k:"Trust a judge only as far as it agrees with people.",f:"The 50 answers and counts are examples. Agreement beyond chance is covered in Human labeling."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So how do we grade 200 answers?",h:"The judge grades them in minutes",b:`<p>The judge grades all 200 answers against our rubric, and "one month" now passes.</p><p>We spot-check its verdicts regularly, because the judge is a model that can drift.</p>`,k:"Rubric, judge, bias tests and a human check.",f:"Numbers are examples."}];
const LEARN=["Why word matching fails","What an LLM-as-judge is","How a rubric helps","Single versus pairwise grading","Which biases judges have","How to calibrate with humans"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Check the judge's grades against human labels before trusting its pass rate",1,"Right. Agreement with people tells you how far to trust it."],["A judge model is always right, so no check is needed",0,"No. Judges have biases and can be wrong."],["Use the same model as judge and as the bot, since it knows the answers best",0,"No. A model may favour its own style."]];
