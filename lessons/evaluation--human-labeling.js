/* Running example: two people label the support bot's answers pass or fail. Counts and numbers are examples. */
const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const L1=["P","P","P","P","P","P","P","F","F","F"],L2=["P","P","P","P","P","P","F","F","F","P"];
const AGREE=L1.filter((v,i)=>v===L2[i]).length/10;
const pA=L1.filter(v=>v==="P").length/10,pB=L2.filter(v=>v==="P").length/10,CH=pA*pB+(1-pA)*(1-pB),KAPPA=(AGREE-CH)/(1-CH);
function buildWorld(){resetWorld();
/* step 0 */
W.ans=mk("g",{},svg);box(W.ans,50,90,500,90);txt(W.ans,70,118,"Bot answer to: return after 40 days?",{fs:12,fill:MUTE,wt:600});txt(W.ans,70,152,"Please contact us and we will look into it.",{fs:16,wt:700});
W.p1=pill(svg,"Labeler 1",{fs:15,icon:"user-round",fill:"#dbe7ff"});S(W.p1,{x:160,y:250});W.p2=pill(svg,"Labeler 2",{fs:15,icon:"user-round",fill:"#dbe7ff"});S(W.p2,{x:440,y:250});
W.v1=pill(svg,"pass",{fs:16,icon:"check",fill:GREENBG,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.v1,{x:160,y:320});W.v2=pill(svg,"fail",{fs:16,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.v2,{x:440,y:320});
W.a0=arrow(svg,160,270,160,298);W.a0b=arrow(svg,440,270,440,298);
W.s0=txt(svg,300,400,"Same answer, different labels.",{fs:15,wt:700,a:"middle"});W.s0b=txt(svg,300,430,"Each person used their own idea of what pass means.",{fs:13,fill:MUTE,a:"middle"});
/* step 1 guidelines */
W.gd=panel(svg,40,90,520,340,"Labeling guide (example)","book-open");
txt(W.gd,60,150,"Pass",{fs:15,wt:700,fill:GOOD});txt(W.gd,60,174,"States the correct policy and answers the question.",{fs:13});
txt(W.gd,60,218,"Fail",{fs:15,wt:700,fill:BAD});txt(W.gd,60,242,"Wrong fact, a vague deflection like contact us,",{fs:13});txt(W.gd,60,262,"or anything the policy does not say.",{fs:13});
mk("line",{x1:60,y1:290,x2:540,y2:290,stroke:"#d6ccbb","stroke-width":1.5},W.gd);
txt(W.gd,60,318,"Worked example",{fs:12,fill:MUTE,wt:600});txt(W.gd,60,344,"Please contact us and we will look into it.",{fs:13});W.gdp=pill(W.gd,"fail",{fs:13,icon:"x",fill:"#fde9d6",stroke:BAD,tc:BAD,ic:BAD});S(W.gdp,{x:480,y:340});
txt(W.gd,60,384,"Write the rule, add 3 to 5 examples of each label.",{fs:13,fill:MUTE});
/* step 2 agreement */
W.tb=panel(svg,30,90,330,360,"Same 10 answers, two labelers","table-2");
txt(W.tb,50,150,"item",{fs:12,fill:MUTE,wt:600});txt(W.tb,130,150,"labeler 1",{fs:12,fill:MUTE,wt:600});txt(W.tb,230,150,"labeler 2",{fs:12,fill:MUTE,wt:600});
W.rw=L1.map((v,i)=>{const g=mk("g",{},svg),y=162+i*28,m=v===L2[i];mk("rect",{x:42,y,width:306,height:24,rx:5,fill:m?"#e6f1dc":"#f6c9c4"},g);txt(g,56,y+17,String(i+1),{fs:13,fill:MUTE,wt:600});txt(g,130,y+17,v==="P"?"pass":"fail",{fs:13,wt:600});txt(g,230,y+17,L2[i]==="P"?"pass":"fail",{fs:13,wt:600});ic(g,m?"check":"x",325,y+12,14,m?GOOD:BAD);return g});
W.st=mk("g",{},svg);box(W.st,380,90,190,360);
txt(W.st,396,124,"Agree",{fs:12,fill:MUTE,wt:600});W.ag=txt(W.st,396,158,"0%",{fs:28,wt:700,fill:GOOD});txt(W.st,396,178,"8 of 10 items",{fs:12,fill:MUTE});
txt(W.st,396,222,"Chance alone",{fs:12,fill:MUTE,wt:600});W.ch=txt(W.st,396,254,"0%",{fs:24,wt:700});txt(W.st,396,276,"if both guessed with",{fs:12,fill:MUTE});txt(W.st,396,292,"their usual pass share",{fs:12,fill:MUTE});
txt(W.st,396,336,"Cohen's kappa",{fs:12,fill:MUTE,wt:600});W.kp=txt(W.st,396,372,"0.00",{fs:28,wt:700,fill:"#b45309"});txt(W.st,396,396,"agreement beyond",{fs:12,fill:MUTE});txt(W.st,396,412,"chance, 1 is perfect",{fs:12,fill:MUTE});
/* step 3 fix */
W.fx=panel(svg,40,90,520,170,"Discuss items 7 and 10","messages-square");
txt(W.fx,60,150,"Both were a vague answer. One labeler passed it,",{fs:13});txt(W.fx,60,172,"the other failed it. The guide did not say which.",{fs:13});
txt(W.fx,60,214,"New rule: vague deflection with no policy fact is fail.",{fs:13.5,wt:700});
W.fb=mk("g",{},svg);box(W.fb,40,290,520,130);txt(W.fb,60,318,"Agreement on a fresh batch of 50 answers (example)",{fs:12,fill:MUTE,wt:600});
const FB=[["Before the rule",80,"#c8bfae"],["After the rule",92,GOOD]];W.fbb=FB.map((c,i)=>{const y=350+i*40;txt(W.fb,60,y+4,c[0],{fs:13,wt:700});mk("rect",{x:220,y:y-10,width:260,height:18,rx:6,fill:"#e8dfd2"},W.fb);const f=mk("rect",{x:220,y:y-10,width:0,height:18,rx:6,fill:c[2]},W.fb);const t=txt(W.fb,540,y+5,"0%",{fs:16,wt:700,a:"end"});return{f,t,v:c[1]}});
/* step 4 sampling */
W.sm1=pill(svg,"10,000 answers in the logs (example)",{fs:14,icon:"database",fill:"#dbe7ff"});S(W.sm1,{x:300,y:120});
W.sm2=pill(svg,"200 picked at random",{fs:14,icon:"shuffle",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sm2,{x:300,y:230});
W.sm3=pill(svg,"+ 50 flagged by users",{fs:14,icon:"flag",fill:AMBER,stroke:"#b4561c",tc:"#7a3410",ic:"#b4561c"});S(W.sm3,{x:300,y:320});
W.sa1=arrow(svg,300,145,300,205);W.sa2=arrow(svg,300,255,300,295);
W.sn=txt(svg,300,390,"The random 200 give a fair pass rate for all answers.",{fs:13.5,wt:700,a:"middle"});W.sn2=txt(svg,300,416,"The flagged 50 find problems faster; keep them out of the rate.",{fs:13,fill:MUTE,a:"middle"});
/* step 5 cost */
W.cs=mk("g",{},svg);box(W.cs,40,100,520,300);txt(W.cs,60,130,"Time to label (example)",{fs:12,fill:MUTE,wt:600});
const CR=[["Answers",200,"200"],["Labelers per answer",2,"2"],["Minutes each",1,"1"]];W.cr=CR.map((r,i)=>{const y=175+i*46;const g=mk("g",{},W.cs);txt(g,60,y,r[0],{fs:15,wt:700});txt(g,540,y,r[2],{fs:20,wt:700,a:"end"});return g});
mk("line",{x1:60,y1:300,x2:540,y2:300,stroke:EDGE,"stroke-width":1.5},W.cs);txt(W.cs,60,345,"Total",{fs:16,wt:700});W.cth=txt(W.cs,540,345,"0 hours",{fs:24,wt:700,a:"end",fill:"#b45309"});
W.cn=txt(svg,300,440,"Labels are slow and costly, so use them where they matter most:",{fs:13,fill:MUTE,a:"middle"});W.cn2=txt(svg,300,462,"to build the golden dataset and to check automatic graders.",{fs:13,fill:MUTE,a:"middle"});
/* step 6 recap */
W.rc=mk("g",{},svg);box(W.rc,40,100,520,300);const RC=[["book-open","A written guide with examples"],["users","Two labelers on the same items"],["percent","Agreement beyond chance (kappa)"],["shuffle","Random sample, plus flagged cases"]];RC.forEach((r,i)=>{ic(W.rc,r[0],76,150+i*62,22,"#2b2621");txt(W.rc,104,155+i*62,r[1],{fs:14.5,wt:600})});
W.fin=pill(svg,"Labels the team can trust",{fs:15,icon:"badge-check",fill:"#cfe5b4",stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.fin,{x:300,y:460});
hid(W.ans,W.p1,W.p2,W.v1,W.v2,W.a0,W.a0b,W.s0,W.s0b,W.gd,W.tb,...W.rw,W.st,W.fx,W.fb,W.sm1,W.sm2,W.sm3,W.sa1,W.sa2,W.sn,W.sn2,W.cs,W.cn,W.cn2,W.rc,W.fin);
}
const STEPS=[
tl=>{inn(tl,W.ans,.3);inn(tl,W.p1,1.2,{x:160,y0:250});inn(tl,W.p2,1.4,{x:440,y0:250});tl.to([W.a0,W.a0b],{autoAlpha:1,duration:.4},2.2);inn(tl,W.v1,2.6,{x:160,y0:320});inn(tl,W.v2,3.2,{x:440,y0:320});inn(tl,W.s0,4.4);inn(tl,W.s0b,5.0)},
tl=>{out(tl,[W.ans,W.p1,W.p2,W.v1,W.v2,W.a0,W.a0b,W.s0,W.s0b],0,.4);tl.to(W.gd,{autoAlpha:1,duration:.5},.6);tl.to(W.gdp,{autoAlpha:1,duration:.1},.6);},
tl=>{out(tl,[W.gd],0,.4);tl.to(W.tb,{autoAlpha:1,duration:.5},.5);W.rw.forEach((g,i)=>inn(tl,g,.9+i*.25,{d:.3}));tl.to(W.st,{autoAlpha:1,duration:.5},3.6);count(tl,W.ag,0,AGREE*100,3.8,.8,v=>Math.round(v)+"%");count(tl,W.ch,0,CH*100,4.8,.8,v=>Math.round(v)+"%");count(tl,W.kp,0,KAPPA,5.8,.8,v=>v.toFixed(2))},
tl=>{out(tl,[W.tb,...W.rw,W.st],0,.4);tl.to(W.fx,{autoAlpha:1,duration:.5},.6);tl.to(W.fb,{autoAlpha:1,duration:.5},2.4);W.fbb.forEach((b,i)=>{const at=2.9+i*1.0;tl.to(b.f,{attr:{width:260*b.v/100},duration:.8,ease:"power2.out"},at);count(tl,b.t,0,b.v,at,.8,v=>Math.round(v)+"%")})},
tl=>{out(tl,[W.fx,W.fb],0,.4);inn(tl,W.sm1,.6,{x:300,y0:120});tl.to(W.sa1,{autoAlpha:1,duration:.4},1.4);inn(tl,W.sm2,1.8,{x:300,y0:230});tl.to(W.sa2,{autoAlpha:1,duration:.4},2.8);inn(tl,W.sm3,3.2,{x:300,y0:320});inn(tl,W.sn,4.4);inn(tl,W.sn2,5.0)},
tl=>{out(tl,[W.sm1,W.sm2,W.sm3,W.sa1,W.sa2,W.sn,W.sn2],0,.4);tl.to(W.cs,{autoAlpha:1,duration:.5},.6);count(tl,W.cth,0,200*2*1/60,2.4,1.0,v=>v.toFixed(1)+" hours");inn(tl,W.cn,4.0);inn(tl,W.cn2,4.4)},
tl=>{out(tl,[W.cs,W.cn,W.cn2],0,.4);tl.to(W.rc,{autoAlpha:1,duration:.5},.6);inn(tl,W.fin,2.2,{x:300,y0:460})}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"Why do two people label the same answer differently?",h:"Labelers disagree",b:`<p>Two people label the bot's answer "Please contact us and we will look into it." One says pass, the other says fail.</p><p>If labels depend on who you ask, a pass rate built from them means little.</p>`,k:"A label is only useful if different people give the same one.",f:"Examples throughout are made up."},
{t:"Guidelines",tag:"STEP 1",q:"How do we get the same label from different people?",h:"Write a labeling guide",b:`<p>Write down what pass and fail mean for your task, with 3 to 5 worked examples of each.</p><p>Our rule: pass states the correct policy and answers the question; a vague "contact us" is fail.</p>`,k:"Put the definition of pass and fail in writing, with examples.",f:"The guide is an example."},
{t:"Agreement",tag:"STEP 2",q:"How do we check that the guide works?",h:"Measure agreement between labelers",b:`<p>Both people label the same 10 answers. They match on 8, so they <b>agree</b> 80% of the time.</p><p>But two people guessing would match often anyway. <b>Kappa</b> subtracts that: here 0.52, where 1 means perfect agreement and 0 means no better than chance.</p>`,k:"Agreement beyond chance (kappa) is the honest measure.",f:"Kappa here is Cohen's kappa for two labelers and two labels. It is computed from the 10 example rows shown, and 10 items is far too few for a real check."},
{t:"Fix",tag:"STEP 3",q:"What do we do about the disagreements?",h:"Discuss disagreements and fix the guide",b:`<p>Talk through the items where labelers differ. Both disputed answers were vague, and the guide did not say what to do with vague answers.</p><p>Add the rule, then label a fresh batch. Agreement rises from 80% to 92%.</p>`,k:"Disagreements show where the guide is unclear.",f:"The 92% is an example."},
{t:"Sampling",tag:"STEP 4",q:"We cannot label everything. Which answers do we label?",h:"Label a sample, not everything",b:`<p>Take 200 answers at random from the 10,000 in the logs. A random sample gives a fair picture of all answers.</p><p>Add answers that users flagged to find problems faster, but keep them out of the pass rate.</p>`,k:"Random for the rate, targeted for finding problems.",f:"Counts are examples."},
{t:"Cost",tag:"STEP 5",q:"What does this cost?",h:"Human labels are slow and costly",b:`<p>200 answers, 2 labelers each and 1 minute per label is 400 minutes, about 6.7 hours.</p><p>Spend that time where it matters: building the golden dataset and checking automatic graders.</p>`,k:"Use human labels sparingly and on purpose.",f:"One minute per label is an assumption. Long answers take longer. Automatic graders are covered in LLM-as-judge."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So do our labels now agree?",h:"Labels the team can trust",b:`<p>A written guide, two labelers on the same items, kappa to check agreement and a random sample to keep the work small.</p><p>The vague "contact us" answer now gets the same label from everyone: fail.</p>`,k:"Guide, agreement check, sample.",f:"Numbers are examples."}];
const LEARN=["Why labelers disagree","What a labeling guide holds","What agreement and kappa measure","How to fix an unclear guide","How to sample answers to label","What labeling costs"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["Because a pass rate built on inconsistent labels does not measure anything stable",1,"Right. Agreement tells you the labels are repeatable."],["Because more labelers always make the labels correct",0,"No. More labelers help only if they follow the same guide."],["Because kappa makes labeling cheaper",0,"No. Kappa measures agreement, not cost."]];
