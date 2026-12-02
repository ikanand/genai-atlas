/* Running example: the ticket sorter (billing, bug, other). All scores and versions are examples.
   Eval set: 10 tickets. v1 6/10, v2 7/10, v3 8/10 by hand, v4 9/10 from an optimiser run. */
const EV=["billing","bug","other","billing","bug","billing","other","bug","billing","other"];
const CBL="#dbe7ff",CGR="#cfe5b4",CYE="#fde68a";
function buildWorld(){resetWorld();
/* step 0: fixing B breaks A */
const mkcard=(x,title,ra,rb)=>{const g=mk("g",{},svg);box(g,x,110,250,220);txt(g,x+16,140,title,{fs:15,wt:700});
txt(g,x+16,186,"Ticket A",{fs:13.5,wt:600});const pa=pill(g,ra?"right":"wrong",{fs:13,icon:ra?"check":"x",fill:ra?CGR:AMBER,stroke:ra?GOOD:BAD,tc:ra?"#2c4a17":BAD,ic:ra?GOOD:BAD,w:44});S(pa,{x:x+180,y:181});
txt(g,x+16,246,"Ticket B",{fs:13.5,wt:600});const pb=pill(g,rb?"right":"wrong",{fs:13,icon:rb?"check":"x",fill:rb?CGR:AMBER,stroke:rb?GOOD:BAD,tc:rb?"#2c4a17":BAD,ic:rb?GOOD:BAD,w:44});S(pb,{x:x+180,y:241});
return g};
W.c0a=mkcard(40,"Prompt v1",1,0);W.c0b=mkcard(310,"Prompt v1, edited",0,1);
W.ed=pill(svg,"edit to fix B",{fs:13,icon:"pen-line",fill:CYE,stroke:"#b4561c"});S(W.ed,{x:300,y:220});
W.n0=txt(svg,300,380,"Every edit fixes one ticket and may break another.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n0b=txt(svg,300,408,"Without a fixed set of tickets, we cannot see which way we moved.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 1: eval set grid */
W.eg=mk("g",{},svg);txt(W.eg,300,60,"Eval set: 10 tickets, each with the right label",{fs:14.5,wt:700,a:"middle"});
W.cells=EV.map((l,i)=>{const x=60+(i%5)*98,y=100+Math.floor(i/5)*92;const g=mk("g",{},svg);box(g,x,y,88,76,{flat:1});txt(g,x+10,y+22,"#"+(i+1),{fs:12,fill:MUTE,wt:600});txt(g,x+44,y+54,l,{fs:13.5,wt:700,a:"middle"});return g});
W.sc=pill(svg,"score = right labels out of 10",{fs:15,icon:"gauge",fill:CGR,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.sc,{x:300,y:330});
W.n1=txt(svg,300,384,"Same tickets every time, so scores can be compared.",{fs:13.5,fill:MUTE,a:"middle"});
W.n1b=txt(svg,300,408,"Real eval sets are larger. Ten keeps the picture simple.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 2: manual history */
W.hp=panel(svg,40,70,520,300,"Manual iteration, one change at a time","pen-line");
const HV=[["v1","first draft",6,"#b45309"],["v2","labels defined",7,"#1d4ed8"],["v3","two examples added",8,GOOD]];
W.hv=HV.map((r,i)=>{const y=130+i*76;const g=mk("g",{},W.hp);txt(g,60,y+14,r[0],{fs:18,wt:700});txt(g,60,y+40,r[1],{fs:12,fill:MUTE});mk("rect",{x:200,y:y,width:260,height:26,rx:6,fill:"#e8dfd2"},g);const f=mk("rect",{x:200,y:y,width:0,height:26,rx:6,fill:r[3]},g);const t=txt(g,540,y+19,"0/10",{fs:17,wt:700,a:"end"});return{f,t,v:r[2]}});
W.n2=txt(svg,300,414,"Each version is scored on the same 10 tickets.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n2b=txt(svg,300,440,"Keep a change only if the score goes up.",{fs:13.5,fill:MUTE,a:"middle"});
/* step 3: automatic */
W.ap=panel(svg,40,60,300,350,"Candidates and scores","list-ordered");
const CD=[["v3 + wording A",7],["v3 + wording B",9],["v3 + other examples",8],["v3 + shorter rules",6]];
W.cd=CD.map((r,i)=>{const y=130+i*66;const g=mk("g",{},W.ap);txt(g,56,y+4,r[0],{fs:13,wt:600});const p=pill(g,r[1]+"/10",{fs:13,fill:r[1]===9?CGR:PAPER,stroke:r[1]===9?GOOD:EDGE});S(p,{x:290,y:y});return g});
W.opt=pill(svg,"Optimiser",{fs:15,icon:"sparkles",fill:DARK,stroke:EDGE,tc:"#fffaf3",ic:"#fffaf3"});S(W.opt,{x:460,y:130});
W.oa=arrow(svg,460,156,460,200);
W.keep=pill(svg,"keep the best: 9/10",{fs:14,icon:"check",fill:CGR,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.keep,{x:460,y:230});
W.ob=arrow(svg,460,256,460,296);
W.v4=pill(svg,"v4",{fs:20,w:40,fill:CGR,stroke:GOOD});S(W.v4,{x:460,y:326});
W.n3=txt(svg,300,450,"An optimiser proposes prompt variants, scores each on the eval set,",{fs:13,fill:MUTE,a:"middle"});
W.n3b=txt(svg,300,472,"keeps the best and repeats. DSPy is a well-known example.",{fs:13,fill:MUTE,a:"middle"});
W.n3c=txt(svg,300,500,"Keep a few tickets out of the search to catch overfitting.",{fs:13,fill:MUTE,a:"middle",wt:600});
/* step 4: versions */
W.vp=panel(svg,40,70,520,300,"Prompt versions, stored like code","history");
const VR=[["v1","first draft","6/10",0],["v2","labels defined","7/10",0],["v3","two examples added","8/10",0],["v4","optimiser result","9/10",1]];
W.vr=VR.map((r,i)=>{const y=134+i*56;const g=mk("g",{},W.vp);mk("rect",{x:54,y:y-22,width:492,height:44,rx:8,fill:r[3]?"#e6f1dc":"#f4efe6","fill-opacity":.9,stroke:r[3]?GOOD:"#d8cfc0","stroke-width":r[3]?2:1},g);txt(g,70,y+6,r[0],{fs:16,wt:700});txt(g,120,y+5,r[1],{fs:13.5,wt:500});txt(g,420,y+6,r[2],{fs:15,wt:700,a:"end"});if(r[3]){const p=pill(g,"live",{fs:12,fill:CGR,stroke:GOOD,tc:"#2c4a17",w:26});S(p,{x:500,y:y})}return g});
W.n4=txt(svg,300,414,"Each version keeps its text, its score and what changed.",{fs:14,fill:MUTE,a:"middle",wt:600});
W.n4b=txt(svg,300,440,"If v4 misbehaves in use, go back to v3 in one step.",{fs:13.5,fill:MUTE,a:"middle"});
W.n4c=txt(svg,300,466,"Versioning prompts in production is covered in Prompt versioning.",{fs:12.5,fill:MUTE,a:"middle"});
/* step 5: recap dots */
W.h5=txt(svg,300,70,"Same 10 tickets, before and after",{fs:15,wt:700,a:"middle"});
const dots=(y,wrong)=>{const g=mk("g",{},svg);for(let i=0;i<10;i++){const bad=wrong.includes(i);mk("circle",{cx:80+i*49,cy:y,r:16,fill:bad?AMBER:CGR,stroke:bad?BAD:GOOD,"stroke-width":2.2},g);txt(g,80+i*49,y+5,bad?"x":"ok",{fs:12,wt:700,a:"middle",fill:bad?BAD:"#2c4a17"})}return g};
W.dl1=txt(svg,60,128,"v1: 6 of 10 right",{fs:14,wt:700});W.d1=dots(168,[2,4,6,9]);
W.dl2=txt(svg,60,238,"v4: 9 of 10 right",{fs:14,wt:700});W.d2=dots(278,[6]);
W.rcp=pill(svg,"ship v4, stored with its score",{fs:15,icon:"check",fill:CGR,stroke:GOOD,tc:"#2c4a17",ic:GOOD});S(W.rcp,{x:300,y:370});
W.n5=txt(svg,300,430,"The same test set shows every change, good or bad.",{fs:13.5,fill:MUTE,a:"middle"});
W.n5b=txt(svg,300,454,"Scores are examples. A real gain also needs held-out tickets.",{fs:12.5,fill:MUTE,a:"middle"});
hid(W.c0a,W.c0b,W.ed,W.n0,W.n0b,W.eg,...W.cells,W.sc,W.n1,W.n1b,W.hp,W.n2,W.n2b,W.ap,W.opt,W.oa,W.keep,W.ob,W.v4,W.n3,W.n3b,W.n3c,W.vp,W.n4,W.n4b,W.n4c,W.h5,W.dl1,W.d1,W.dl2,W.d2,W.rcp,W.n5,W.n5b);
}
const STEPS=[
tl=>{inn(tl,W.c0a,.3);inn(tl,W.ed,1.8,{x:300,y0:220});inn(tl,W.c0b,2.8);inn(tl,W.n0,4.6);inn(tl,W.n0b,5.3)},
tl=>{out(tl,[W.c0a,W.c0b,W.ed,W.n0,W.n0b],0,.4);inn(tl,W.eg,.5);W.cells.forEach((g,i)=>inn(tl,g,.8+i*.18));inn(tl,W.sc,3.2,{x:300,y0:330});inn(tl,W.n1,4.4);inn(tl,W.n1b,5.0)},
tl=>{out(tl,[W.eg,...W.cells,W.sc,W.n1,W.n1b],0,.4);tl.to(W.hp,{autoAlpha:1,duration:.5},.5);W.hv.forEach((r,i)=>{const at=1.2+i*1.3;tl.to(r.f,{attr:{width:26*r.v},duration:.8,ease:"power2.out"},at);count(tl,r.t,0,r.v,at,.8,v=>Math.round(v)+"/10")});inn(tl,W.n2,5.4);inn(tl,W.n2b,6.0)},
tl=>{out(tl,[W.hp,W.n2,W.n2b],0,.4);tl.to(W.ap,{autoAlpha:1,duration:.5},.5);W.cd.forEach((g,i)=>inn(tl,g,1.0+i*.5));inn(tl,W.opt,3.2,{x:460,y0:130});tl.to(W.oa,{autoAlpha:1,duration:.4},3.8);inn(tl,W.keep,4.2,{x:460,y0:230});tl.to(W.ob,{autoAlpha:1,duration:.4},4.9);inn(tl,W.v4,5.3,{x:460,y0:326});inn(tl,W.n3,6.0);inn(tl,W.n3b,6.4);inn(tl,W.n3c,7.0)},
tl=>{out(tl,[W.ap,...W.cd,W.opt,W.oa,W.keep,W.ob,W.v4,W.n3,W.n3b,W.n3c],0,.4);tl.to(W.vp,{autoAlpha:1,duration:.5},.5);W.vr.forEach((g,i)=>inn(tl,g,1.0+i*.6));inn(tl,W.n4,4.2);inn(tl,W.n4b,4.9);inn(tl,W.n4c,5.6)},
tl=>{out(tl,[W.vp,...W.vr,W.n4,W.n4b,W.n4c],0,.4);inn(tl,W.h5,.5);inn(tl,W.dl1,1.0);inn(tl,W.d1,1.3);inn(tl,W.dl2,2.8);inn(tl,W.d2,3.1);inn(tl,W.rcp,4.4,{x:300,y0:370});inn(tl,W.n5,5.2);inn(tl,W.n5b,5.8)}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"How do we know a prompt edit helped?",h:"Fixing one ticket breaks another",b:`<p>Our ticket sorter gets ticket A right and ticket B wrong. We edit the prompt to fix B.</p><p>Now B is right, but A is wrong. We looked at only two tickets, so we cannot tell if the prompt got better overall.</p>`,k:"Judging a prompt by a few examples is guessing."},
{t:"Eval set",tag:"STEP 1",q:"What do we need before we change anything?",h:"Build the eval set first",b:`<p>An <b>eval set</b> is a fixed list of inputs with the right answer for each. Ours has 10 tickets and their correct labels.</p><p>The <b>score</b> is how many the prompt gets right.</p>`,k:"A fixed test set and a score turn opinions into numbers.",f:"Ten tickets keep the picture simple. Real eval sets are larger, and building them is covered in Golden datasets."},
{t:"By hand",tag:"STEP 2",q:"How do we improve the prompt now?",h:"Change one thing, then score",b:`<p>Edit the prompt, run all 10 tickets and compare scores. Define the labels, and the score rises from 6 to 7. Add two examples, and it reaches 8.</p><p>Keep a change only if the score goes up.</p>`,k:"One change at a time shows what each change did.",f:"Scores and versions are examples."},
{t:"Optimiser",tag:"STEP 3",q:"What if hand edits stall?",h:"Let a program search for you",b:`<p>An <b>optimiser</b> tries many prompt variants, scores each on the eval set and keeps the best. A model often proposes the variants.</p><p>DSPy is a known library that does this for prompts and examples.</p>`,k:"Optimisers automate the loop, using the same eval set and score.",f:"The candidates are examples. A prompt tuned on the eval set can just memorise it, so hold some tickets out."},
{t:"Versions",tag:"STEP 4",q:"How do we keep track of all these prompts?",h:"Store every version with its score",b:`<p>Treat prompts like code. Each version has its text, its score and what changed.</p><p>If the live version misbehaves, you can go back to an earlier one.</p>`,k:"A prompt without a version and a score cannot be compared or rolled back.",f:"How teams version prompts in production is covered in Prompt versioning."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did our edits really help?",h:"Now we can see",b:`<p>On the same 10 tickets, v1 got 6 right and v4 gets 9. Every tweak, good or bad, shows up in the score.</p><p>We ship v4 and keep its score, so the next change has something to beat.</p>`,k:"Eval set first, one change at a time, score and store every version.",f:"Numbers are examples. Check the final prompt on tickets the search never saw."}];
const LEARN=["Why feel is not enough","What an eval set and score are","How manual iteration works","What an optimiser does","Why every version is stored"];
const LMAP=[0,1,2,3,4,5];
const MQ=[["Without a fixed set and score you cannot tell if a change helped",1,"Right. The eval set is the yardstick every change is measured with."],["Because the model refuses to answer without one",0,"No. The model runs fine. You just cannot judge the results."],["Because an eval set makes the prompt shorter",0,"No. It measures the prompt. It does not change it."]];
