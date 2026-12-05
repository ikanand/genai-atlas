const ic=(p,name,x,y,size,color)=>{const e=iconEl(name,size);e.setAttribute("x",x-size/2);e.setAttribute("y",y-size/2);e.setAttribute("color",color);p.appendChild(e);return e};
const G=[],KIDS=[];
const grp=()=>{const g=mk("g",{},svg);G.push(g);return g};
const kid=g=>{const k=mk("g",{},g);KIDS.push(k);return k};
const rowc=(p,x,y,w,h,s,o={})=>{const g=kid(p);mk("rect",{x,y,width:w,height:h,rx:8,fill:o.fill||"#fbf5ea",stroke:o.stroke||"#d6ccbb","stroke-width":1.4},g);txt(g,x+12,y+h/2+5,s,{fs:o.fs||13,wt:o.wt||600});if(o.icon)ic(g,o.icon,x+w-20,y+h/2,16,o.ic||TXT);return g};
const stage=(tl,i,kids=[],gap=.4)=>{out(tl,G.filter((_,j)=>j!==i),0,.35);tl.to(G[i],{autoAlpha:1,duration:.4},.35);kids.forEach((k,j)=>inn(tl,k,.9+j*gap))};
const tk=(p,x,y,s,o)=>{const k=kid(p);txt(k,x,y,s,o);return k};
const BADF="#f6d9d4",GOODF="#cfe5b4";
let K={};
const BASEF=[3,12,21,33,47],NEWF=[3,21,33,47,8,19,26,40],BROKE=[8,19,26,40];
function buildWorld(){resetWorld();G.length=0;KIDS.length=0;K={};
/* 0 */
let g=grp();panel(g,30,90,540,330,"A small prompt change","sliders-horizontal");
K.a=[rowc(g,46,140,508,40,"Complaint: bot is too wordy on returns",{fs:13}),rowc(g,46,192,508,40,"Fix: add \"Be brief\" to the prompt",{fs:13}),rowc(g,46,244,508,40,"The wordy case now looks fine.",{fill:GOODF,fs:13}),tk(g,46,326,"Weeks later users complain: the bot skips refund steps.",{fs:13,wt:700}),tk(g,46,352,"The change quietly broke cases that used to work.",{fs:13,wt:700}),tk(g,46,380,"How do we notice that before release?",{fs:12.5,fill:MUTE})];
/* 1 suite */
g=grp();panel(g,30,90,540,330,"Rerun the same 50 golden cases","grid-3x3");
K.cells=[];const cells=[];
for(let i=0;i<50;i++){const x=46+(i%10)*51,y=150+Math.floor(i/10)*40;const r=mk("rect",{x,y,width:44,height:32,rx:6,fill:BASEF.includes(i)?BADF:GOODF,stroke:BASEF.includes(i)?BAD:GOOD,"stroke-width":1.4},g);cells.push(r)}
K.cells=cells;
K.b=[];const t1=kid(g);txt(t1,46,376,"main branch: 45 of 50 pass = 90%",{fs:13,wt:700});K.b.push(t1);
const t2=kid(g);txt(t2,46,398,"with the change: 42 of 50 pass = 84%",{fs:13,wt:700,fill:BAD});txt(t2,554,398,"4 newly broken",{fs:12.5,wt:700,a:"end",fill:"#b4561c"});K.b.push(t2);
K.ring=BROKE.map(i=>{const x=46+(i%10)*51,y=150+Math.floor(i/10)*40;const k=kid(g);mk("rect",{x:x-2,y:y-2,width:48,height:36,rx:7,fill:"none",stroke:"#b4561c","stroke-width":3},k);return k});
/* 2 CI */
g=grp();panel(g,30,90,540,330,"Run it automatically in CI","workflow");
const SN=[["Change","git-branch"],["CI starts","play"],["Eval suite","gauge"],["Report","file-text"]];
K.ci=SN.map((s,i)=>{const k=kid(g),x=46+i*132;box(k,x,150,110,70,{flat:true});ic(k,s[1],x+55,176,20,TXT);txt(k,x+55,208,s[0],{fs:12.5,wt:700,a:"middle"});if(i<3)arrow(k,x+112,185,x+130,185,{sw:1.8});return k});
K.ci.push(...[rowc(g,46,252,508,38,"Every change: small smoke set, runs in minutes",{fs:12.5}),rowc(g,46,298,508,38,"Nightly or before release: the full set",{fs:12.5}),tk(g,46,372,"CI means continuous integration: checks that run by",{fs:12.5,fill:MUTE}),tk(g,46,390,"themselves on every change. Sizes here are examples.",{fs:12.5,fill:MUTE})]);
/* 3 thresholds */
g=grp();panel(g,30,90,540,330,"Thresholds","sliders-horizontal");
const X=p=>80+(p-70)*14.67;
mk("rect",{x:X(70),y:170,width:X(88)-X(70),height:22,rx:6,fill:BADF},g);mk("rect",{x:X(88),y:170,width:X(100)-X(88),height:22,rx:6,fill:GOODF},g);
[70,80,90,100].forEach(p=>txt(g,X(p),214,p+"%",{fs:11.5,fill:MUTE,a:"middle"}));
K.th=[];let kk=kid(g);mk("line",{x1:X(88),y1:156,x2:X(88),y2:200,stroke:EDGE,"stroke-width":3},kk);txt(kk,X(88),150,"gate 88%",{fs:12,wt:700,a:"middle"});K.th.push(kk);
kk=kid(g);mk("circle",{cx:X(90),cy:181,r:8,fill:"#e0b052",stroke:"#fff","stroke-width":3},kk);txt(kk,X(90)+14,238,"main 90%",{fs:12,wt:700,a:"middle"});K.th.push(kk);
kk=kid(g);mk("circle",{cx:X(84),cy:181,r:8,fill:BAD,stroke:"#fff","stroke-width":3},kk);txt(kk,X(84)-14,238,"change 84%",{fs:12,wt:700,a:"middle",fill:BAD});K.th.push(kk);
K.th.push(rowc(g,46,262,508,34,"Rule 1: pass rate at least 88%",{fs:13}),rowc(g,46,302,508,34,"Rule 2: safety cases must all pass",{fs:13}),tk(g,46,364,"Outputs vary from run to run, so the margin below main",{fs:12.5,fill:MUTE}),tk(g,46,382,"keeps noise from blocking good changes. Numbers are examples.",{fs:12.5,fill:MUTE}));
/* 4 block */
g=grp();panel(g,30,90,540,330,"The pull request","git-pull-request");
K.bl=[rowc(g,46,140,508,36,"unit tests: passed",{fill:GOODF,icon:"check",ic:GOOD,fs:13}),rowc(g,46,182,508,36,"eval suite: 84%, needs 88%",{fill:BADF,icon:"x",ic:BAD,fs:13}),tk(g,46,248,"Newly failing: refund steps, return window,",{fs:12.5,fill:MUTE}),tk(g,46,266,"exchange policy, gift cards",{fs:12.5,fill:MUTE})];
const bn=kid(g);mk("rect",{x:46,y:296,width:508,height:52,rx:10,fill:BADF,stroke:BAD,"stroke-width":2.2},bn);txt(bn,300,328,"Merge blocked until the check passes",{fs:15,wt:700,a:"middle",fill:BAD});K.bl.push(bn,tk(g,46,380,"The failing cases are listed, so the author can fix them.",{fs:12.5,fill:MUTE}));
/* 5 solved */
g=grp();panel(g,30,90,540,330,"Three runs of the eval suite (example)","gauge");
const RUNS=[["main",.90,"#c8bfae","90%"],["change",.84,BAD,"84%  blocked"],["fixed change",.92,GOOD,"92%  merged"]];K.rb=[];
K.r=RUNS.map((r,i)=>{const k=kid(g),y=150+i*58;txt(k,46,y+22,r[0],{fs:13.5,wt:700});mk("rect",{x:170,y:y+4,width:200,height:26,rx:6,fill:"#f3ebdd"},k);K.rb.push([mk("rect",{x:170,y:y+4,width:0,height:26,rx:6,fill:r[2]},k),r[1]*200]);txt(k,382,y+23,r[3],{fs:13.5,wt:700});return k});
const t6=kid(g);txt(t6,46,350,"The author fixed the four cases, CI passed, and the",{fs:12.5,wt:700});txt(t6,46,370,"release went out with the wordy case also fixed.",{fs:12.5,wt:700});K.r.push(t6);
hid(G,KIDS);
}
const STEPS=[
tl=>stage(tl,0,K.a),
tl=>{stage(tl,1,[]);inn(tl,K.b[0],1.0);tl.to(K.cells,{attr:{fill:(i)=>NEWF.includes(i)?BADF:GOODF,stroke:(i)=>NEWF.includes(i)?BAD:GOOD},duration:.5,stagger:.01},2.4);inn(tl,K.b[1],3.4);K.ring.forEach((r,i)=>inn(tl,r,3.6+i*.2))},
tl=>{stage(tl,2,K.ci,.35)},
tl=>{stage(tl,3,K.th,.4)},
tl=>{stage(tl,4,K.bl)},
tl=>{stage(tl,5,K.r);K.rb.forEach((b,i)=>tl.fromTo(b[0],{attr:{width:0}},{attr:{width:b[1]},duration:.7,ease:"power2.out"},1.2+i*.6))}
];
const N=[
{t:"Problem",tag:"THE PROBLEM",q:"A change fixed one thing. What did it break?",h:"Changes quietly break what used to work",b:`<p>To make a support bot less wordy, someone adds "Be brief" to the prompt. The wordy case looks fine.</p><p>Weeks later users report that refund steps are missing. Nobody tested the old cases again.</p>`,k:"Every prompt, model or retrieval change can cause a regression, which is something that used to work and now fails.",f:"Prompt and cases are made-up examples."},
{t:"Regression suite",tag:"STEP 1",q:"How do we check old behaviour after a change?",h:"Rerun the same golden cases every time",b:`<p>Keep a fixed set of golden cases, each with a way to score it. Run all of them on the old version and on the new one, and compare.</p><p>Here the pass rate falls from 45 of 50 to 42 of 50. One old failure got fixed, but four cases that passed now fail.</p>`,k:"A regression test compares scores before and after on the same cases.",f:"The 50 cases and results are an example. Building the cases is covered in Golden datasets."},
{t:"CI",tag:"STEP 2",q:"Who remembers to run it?",h:"CI runs the evals on every change",b:`<p>Continuous integration, or CI, is a server that runs checks automatically whenever someone proposes a change. Add the eval suite to it.</p><p>Evals call a model, so they cost money and time. Run a small set on each change and the full set nightly or before release.</p>`,k:"Automatic runs mean no change ships unchecked.",f:"The set sizes and schedule are examples. Pick them from your cost and release pace."},
{t:"Thresholds",tag:"STEP 3",q:"When is a score bad enough to stop?",h:"A threshold turns scores into a rule",b:`<p>Write down the rule before you see the result: a minimum pass rate, and cases that must always pass, such as safety checks.</p><p>Model outputs vary between runs, so keep a small margin below main to avoid blocking on noise.</p>`,k:"A gate is a number or rule agreed in advance.",f:"88% and the two rules are examples. If your judge or model is noisy, repeat runs and average."},
{t:"Gate",tag:"STEP 4",q:"What happens when the rule fails?",h:"The gate blocks the release",b:`<p>Make the eval suite a required check on the pull request. At 84% against a limit of 88%, the check fails and merging is blocked.</p><p>The report lists the four newly failing cases so the author knows what to fix.</p>`,k:"A required failing check stops the release, not just warns about it.",f:"Required checks are a setting of your code host or release pipeline."},
{t:"Solved",tag:"PROBLEM SOLVED",q:"So did the brief prompt ship broken?",h:"The broken change never reached users",b:`<p>CI blocked the change at 84%. The author adjusted the prompt, kept the wordy case fixed and brought the four cases back.</p><p>The new run scored 92%, passed the gate and shipped.</p>`,k:"Regression tests plus a gate catch breakage before users do.",f:"The 92% run is an example. Add each production failure you meet as a new golden case."}];
const LEARN=["What a regression is","Rerunning golden cases","Running evals in CI","Setting thresholds","Blocking a release","The whole flow"];
const LMAP=[0,1,2,3,4,5,6];
const MQ=[["CI blocks the merge and lists the failing cases for the author to fix",1,"Right. A required failing check stops the release."],["The change merges, because one case improved",0,"No. The gate looks at the overall rule, not one improved case."],["The gate threshold is lowered until it passes",0,"No. Thresholds are agreed in advance, not bent to fit a result."]];
